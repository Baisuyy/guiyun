import {
  state,
  subscribe,
  commit,
  pushMessage,
  mailUnreadCount,
  msgUnreadCount,
  clearNotifications,
  resetAll
} from "./core/store.js";
import {
  registerApps,
  initRouter,
  openApp,
  closeApp,
  currentAppId
} from "./core/router.js";
import { startClock, onMinute, jumpTo } from "./core/clock.js";
import {
  notify,
  setNotificationOpenHandler,
  bindNotificationList,
  bindNotificationGestures,
  bindHeadsUp,
  notificationCardHTML,
  hideHeadsUp
} from "./core/notify.js";
import { requestPermission } from "./core/permissions.js";
import { startExploration } from "./ui/explore.js";
import { startMidnightStory, resumeStoryOnBoot } from "./core/messageRunner.js";
import { startIncomingCall } from "./ui/call.js";
import { initAudio } from "./core/audio.js";
import { icon, appIconHTML, APP_META, HOME_GRID, DOCK } from "./ui/icons.js";
import { formatClock, formatDateCN } from "./core/util.js";
import { toast } from "./ui/toast.js";
import { URLS } from "./data/site.js";
import { META } from "./data/story.js";

import { mailApp } from "./apps/mail.js";
import { messagesApp } from "./apps/messages.js";
import { phoneApp } from "./apps/phone.js";
import { browserApp } from "./apps/browser.js";
import { photosApp } from "./apps/photos.js";
import { cameraApp } from "./apps/camera.js";
import { filesApp } from "./apps/files.js";
import { notesApp } from "./apps/notes.js";
import { recorderApp } from "./apps/recorder.js";
import { settingsApp } from "./apps/settings.js";
import { weatherApp } from "./apps/weather.js";

const $ = (id) => document.getElementById(id);

let locked = true;
let shadeOpen = false;
let renderQueued = false;
let touchStartY = null;
let keyboardBase = window.innerHeight;
let keyboardFallbackTimer = null;

function isMobileViewport() {
  return navigator.maxTouchPoints > 0 && window.innerWidth <= 900;
}

const TILES = [
  { key: "wifi", icon: "wifi", label: "WLAN" },
  { key: "bluetooth", icon: "bluetooth", label: "蓝牙" },
  { key: "data", icon: "data", label: "移动数据" },
  { key: "airplane", icon: "airplane", label: "飞行模式" }
];

function signalBars(count, className) {
  return `<span class="${className}" aria-hidden="true">${[1, 2, 3, 4]
    .map((i) => `<i class="${i <= count ? "on" : ""}"></i>`)
    .join("")}</span>`;
}

function currentSignal() {
  if (state.settings.airplane) return 0;
  return Math.max(0, Math.min(4, state.signal));
}

function renderStatus() {
  $("sb-time").textContent = formatClock(state.t);

  const signal = currentSignal();
  const showData = state.settings.data && !state.settings.airplane;
  const showWifi = state.settings.wifi && !state.flags.netDown && !state.settings.airplane;
  const battery = Math.max(0, Math.min(100, state.battery));

  const parts = [];
  parts.push(signalBars(signal, "sb-signal"));
  if (showData) parts.push('<span class="sb-5g">5G</span>');
  if (showWifi) parts.push(`<span class="sb-wifi">${icon("wifi")}</span>`);
  parts.push(
    `<span class="sb-battery"><span class="battery-shell"><span class="battery-fill${
      battery <= 20 ? " low" : ""
    }" style="width:${battery}%"></span></span><span>${battery}%</span></span>`
  );
  $("sb-icons").innerHTML = parts.join("");
}

function renderLock() {
  if (!locked) return;
  $("lock-clock").textContent = formatClock(state.t);
  $("lock-date").textContent = formatDateCN(state.t);
  $("lock-weather").textContent = `万寿区 · ${META.weather.temp}° ${META.weather.text}`;

  const signal = currentSignal();
  $("lock-signal").innerHTML = [1, 2, 3, 4]
    .map((i) => `<i style="opacity:${i <= signal ? 1 : 0.24}"></i>`)
    .join("");

  const recent = state.notifications.slice(0, 4);
  $("lock-notifications").innerHTML = recent
    .map((n) => notificationCardHTML(n, "lock"))
    .join("");
}

function badgeHTML(id) {
  let count = 0;
  if (id === "mail") count = mailUnreadCount();
  else if (id === "messages") count = msgUnreadCount();
  if (!count) return "";
  return `<span class="app-badge">${count > 99 ? "99+" : count}</span>`;
}

function appItemHTML(id, dock = false) {
  const meta = APP_META[id];
  if (!meta) return "";
  return `<button class="app-item" data-app="${id}" aria-label="${meta.name}">
    ${appIconHTML(id)}
    ${badgeHTML(id)}
    ${dock ? "" : `<span class="app-label">${meta.name}</span>`}
  </button>`;
}

function renderHome() {
  $("home-date").textContent = formatDateCN(state.t);
  $("home-time").textContent = formatClock(state.t);
  $("home-temp").textContent = `${META.weather.temp}°`;
  $("home-weather").textContent = META.weather.text;

  $("home-grid").innerHTML = HOME_GRID.map((id) => appItemHTML(id)).join("");
  $("home-dock").innerHTML = DOCK.map((id) => appItemHTML(id, true)).join("");
}

function tileOn(key) {
  if (key === "wifi") return state.settings.wifi && !state.settings.airplane;
  if (key === "bluetooth") return state.settings.bluetooth;
  if (key === "data") return state.settings.data && !state.settings.airplane;
  if (key === "airplane") return state.settings.airplane;
  return false;
}

function renderShade() {
  $("shade-date").textContent = formatDateCN(state.t);
  $("shade-time").textContent = formatClock(state.t);

  $("quick-tiles").innerHTML = TILES.map(
    (t) =>
      `<button class="quick-tile${tileOn(t.key) ? " on" : ""}" data-tile="${t.key}">
        <span class="qt-icon">${icon(t.icon)}</span>
        <span class="qt-label">${t.label}</span>
      </button>`
  ).join("");

  const list = state.notifications;
  $("shade-notifications").innerHTML = list.length
    ? list.map((n) => notificationCardHTML(n, "shade")).join("")
    : '<div class="shade-empty">没有通知</div>';

  const network = state.settings.airplane
    ? "无服务"
    : state.flags.netDown
      ? "信号弱"
      : "5G";
  $("shade-footer-time").textContent = `中国移动 · ${network}`;
}

function renderAll() {
  renderStatus();
  renderHome();
  renderLock();
  if (shadeOpen) renderShade();
}

function scheduleRender() {
  if (renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(() => {
    renderQueued = false;
    renderAll();
  });
}

function unlock(then) {
  if (!locked) {
    if (typeof then === "function") then();
    return;
  }
  locked = false;
  initAudio();

  const lockScreen = $("lock-screen");
  const homeScreen = $("home-screen");
  homeScreen.hidden = false;
  lockScreen.classList.add("is-unlocking");

  setTimeout(() => {
    lockScreen.hidden = true;
    lockScreen.classList.remove("is-unlocking");
    if (!currentAppId()) document.body.dataset.scene = "home";
    renderAll();
    if (typeof then === "function") then();
    if (state.permissions.notifications == null) {
      setTimeout(() => requestPermission("notifications"), 520);
    }
  }, 330);
}

function openShade() {
  hideHeadsUp();
  shadeOpen = true;
  renderShade();
  $("shade").hidden = false;
}

function closeShade() {
  shadeOpen = false;
  $("shade").hidden = true;
}

function launchApp(id) {
  initAudio();
  hideHeadsUp();
  if (id === "forum") openApp("browser", { url: URLS.forumHome });
  else openApp(id);
}

function handleTarget(target) {
  if (!target) return;
  if (shadeOpen) closeShade();
  hideHeadsUp();

  const { app, ...params } = target;
  const go = () => {
    if (app) openApp(app, params);
  };
  if (locked) unlock(go);
  else go();
}

function toggleTile(key) {
  initAudio();

  if (key === "wifi") {
    if (!state.settings.wifi && state.flags.netDown) {
      toast("WLAN 无法连接");
      return;
    }
    commit((s) => {
      s.settings.wifi = !s.settings.wifi;
      if (s.settings.wifi) s.settings.airplane = false;
    });
  } else if (key === "bluetooth") {
    commit((s) => {
      s.settings.bluetooth = !s.settings.bluetooth;
    });
  } else if (key === "data") {
    commit((s) => {
      s.settings.data = !s.settings.data;
      if (s.settings.data) s.settings.airplane = false;
    });
  } else if (key === "airplane") {
    commit((s) => {
      s.settings.airplane = !s.settings.airplane;
      if (s.settings.airplane) {
        s.settings.wifi = false;
        s.settings.data = false;
      }
    });
  }

  renderAll();
}

function fireMail() {
  commit((s) => {
    s.fired.mail = true;
  });
  notify({
    id: "mail-oldstudent",
    app: "mail",
    appName: "邮件",
    title: "旧校友",
    text: "关于3号楼407，有件事想告诉你",
    target: { app: "mail", mailId: "oldstudent" },
    vibratePattern: [30, 60, 30]
  });
}

function fireMidnight() {
  commit((s) => {
    s.fired.midnight = true;
    s.flags.netDown = true;
    s.signal = 1;
    s.settings.wifi = false;
  });

  const screen = $("screen");
  screen.classList.add("flicker", "screen-glitch");
  setTimeout(() => screen.classList.remove("flicker"), 1200);
  setTimeout(() => screen.classList.remove("screen-glitch"), 1500);

  notify({
    id: "wifi-lost",
    app: "settings",
    appName: "系统",
    title: "WLAN 已断开",
    text: "「WSCampus-Student」连接已丢失",
    target: { app: "settings", view: "wifi" },
    vibratePattern: [40, 80, 40]
  });

  setTimeout(() => {
    if (!state.msg.started) startMidnightStory();
  }, 2200);
}

function fireChapterTwo() {
  commit((s) => {
    s.fired.chapter2 = true;
    s.flags.chapter2 = true;
  });
  const screen = $("screen");
  screen.classList.add("screen-glitch");
  setTimeout(() => screen.classList.remove("screen-glitch"), 900);
  notify({
    id: "mail-oldstudent2",
    app: "mail",
    appName: "邮件",
    title: "旧校友",
    text: "如果周一之前没人去拿，它会和其他东西一起被清走。",
    target: { app: "mail", mailId: "oldstudent2" },
    vibratePattern: [30, 60, 30]
  });
}

function glitchScreen(ms = 900) {
  const screen = $("screen");
  if (!screen) return;
  screen.classList.add("screen-glitch");
  setTimeout(() => screen.classList.remove("screen-glitch"), ms);
}

function ghostMessage(text, delay = 0) {
  setTimeout(() => {
    pushMessage(
      "ghost",
      { id: `ghost-${Date.now()}`, from: "them", text, at: state.t },
      { unread: true }
    );
    notify({
      id: `ghost-msg-${Date.now()}`,
      app: "messages",
      appName: "信息",
      title: "未知号码",
      text,
      target: { app: "messages", threadId: "ghost" },
      vibratePattern: [40, 80, 40]
    });
  }, delay);
}

function fireAnonymousMail() {
  commit((s) => {
    s.flags.hiddenSite = true;
    s.flags.anonMailAt = s.t;
    s.flags.anonMailFired = true;
  });
  notify({
    id: "mail-anon",
    app: "mail",
    appName: "邮件",
    title: "（无发件人）",
    text: "（无主题）",
    target: { app: "mail", mailId: "anon" },
    vibratePattern: [60, 120, 60]
  });
}

function fireGhostCall() {
  if (state.flags.ghostCall) return;
  commit((s) => {
    s.flags.ghostCall = true;
  });
  setTimeout(() => {
    startIncomingCall(
      {
        id: "ghost",
        name: "未知号码",
        phone: "",
        avatar: "?",
        color: ["#2a2c33", "#14161a"]
      },
      {
        lines: [
          { at: 0, text: "（电流声）" },
          { at: 2200, text: "你打开了那个页面。" },
          { at: 5200, text: "四号床。别睡。" },
          { at: 8000, text: "（通话中断）" }
        ],
        endAfter: 9400
      },
      {}
    );
  }, 2400);
}

function handleArgEvent(event) {
  const detail = event.detail || {};
  const type = detail.type;

  if (type === "hidden-site") {
    if (!state.flags.hiddenSite) {
      fireAnonymousMail();
      glitchScreen(1100);
      ghostMessage("别回头。", 3200);
    } else if (!state.flags.anonMailFired) {
      fireAnonymousMail();
    }
    return;
  }

  if (type === "creepy-404") {
    glitchScreen(1200);
    fireGhostCall();
    return;
  }

  if (type === "old-blog") {
    if (!state.flags.oldBlog) {
      commit((s) => {
        s.flags.oldBlog = true;
      });
      toast("已记录到备忘录 · 最后一条博客");
      ghostMessage("你把我的博客看完了。", 1600);
    }
    return;
  }

  if (type === "company-site") {
    commit((s) => {
      s.flags.companySite = true;
    });
    return;
  }

  if (type === "room407-record") {
    if (!state.flags.room407Record) {
      commit((s) => {
        s.flags.room407Record = true;
      });
      notify({
        id: "room407-visit",
        app: "browser",
        appName: "浏览器",
        title: "访问记录",
        text: "您的访问已被记录。",
        target: { app: "browser", url: URLS.oldRoom407 },
        vibratePattern: [30, 60, 30]
      });
      toast("已记录到备忘录 · 四号床");
    }
    return;
  }

  if (type === "engineering-mode") {
    glitchScreen(700);
  }
}

function initArgEvents() {
  window.addEventListener("arg-event", handleArgEvent);

  window.addEventListener("online", () => {
    if (!state.flags.offline) return;
    commit((s) => {
      s.flags.offline = false;
    });
    toast("网络已恢复");
  });

  window.addEventListener("offline", () => {
    commit((s) => {
      s.flags.offline = true;
    });
    toast("网络已断开");
  });
}

function checkEvents() {
  if (state.t >= 22 * 60 && !state.fired.mail) fireMail();
  if (state.t >= 1440 && !state.fired.midnight) fireMidnight();
  if (state.demo.finished && !state.fired.chapter2) {
    const endedAt = state.demo.callEndedAt ?? state.t;
    if (state.t >= endedAt + 2) fireChapterTwo();
  }
}

function syncKeyboard() {
  const vv = window.visualViewport;
  if (!vv) return;

  const active = document.activeElement;
  const editing = !!active && /^(INPUT|TEXTAREA)$/.test(active.tagName);
  if (!editing) keyboardBase = window.innerHeight;

  const layoutReduced = window.innerHeight < keyboardBase - 80;
  const overlap = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
  const kb = editing && !layoutReduced ? Math.round(overlap) : 0;

  document.documentElement.style.setProperty("--kb-height", `${kb}px`);
  document.body.classList.toggle("keyboard-open", kb > 0);

  clearTimeout(keyboardFallbackTimer);
  if (kb > 0) {
    document.body.classList.remove("keyboard-fallback");
    setTimeout(() => active.scrollIntoView({ block: "nearest" }), 80);
  } else if (editing && !layoutReduced && isMobileViewport()) {
    keyboardFallbackTimer = setTimeout(() => {
      const view = window.visualViewport;
      const current =
        view ? Math.max(0, window.innerHeight - view.height - view.offsetTop) : 0;
      if (current < 80 && document.activeElement === active) {
        document.body.classList.add("keyboard-fallback");
        active.scrollIntoView({ block: "nearest" });
      }
    }, 520);
  } else {
    document.body.classList.remove("keyboard-fallback");
  }
}

function bindKeyboard() {
  window.visualViewport?.addEventListener("resize", syncKeyboard);
  window.visualViewport?.addEventListener("scroll", syncKeyboard);
  window.addEventListener("resize", syncKeyboard);
  document.addEventListener("focusin", () => setTimeout(syncKeyboard, 260));
  document.addEventListener("focusout", () => setTimeout(syncKeyboard, 260));
}

function bindUI() {
  $("lock-hint").addEventListener("click", () => unlock());

  $("lock-screen").addEventListener(
    "touchstart",
    (e) => {
      if (e.target.closest("[data-notif-id]")) {
        touchStartY = null;
        return;
      }
      touchStartY = e.touches[0] ? e.touches[0].clientY : null;
    },
    { passive: true }
  );
  $("lock-screen").addEventListener(
    "touchend",
    (e) => {
      const endY = e.changedTouches[0] ? e.changedTouches[0].clientY : 0;
      if (touchStartY != null && touchStartY - endY > 46) unlock();
      touchStartY = null;
    },
    { passive: true }
  );

  $("home-screen").addEventListener("click", (e) => {
    const item = e.target.closest("[data-app]");
    if (item) launchApp(item.dataset.app);
  });

  $("statusbar").addEventListener("click", () => {
    if (shadeOpen) closeShade();
    else openShade();
  });

  $("shade-close").addEventListener("click", closeShade);
  $("shade-scrim").addEventListener("click", closeShade);

  $("quick-tiles").addEventListener("click", (e) => {
    const tile = e.target.closest("[data-tile]");
    if (tile) toggleTile(tile.dataset.tile);
  });

  $("clear-notifications").addEventListener("click", () => {
    clearNotifications();
    toast("通知已清除");
  });

  $("gesture-home").addEventListener("click", () => {
    hideHeadsUp();
    if (shadeOpen) {
      closeShade();
      return;
    }
    if (currentAppId()) {
      closeApp();
      return;
    }
    if (locked) unlock();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (shadeOpen) closeShade();
    else if (currentAppId()) closeApp();
  });

  document.addEventListener("pointerdown", () => initAudio(), { passive: true });
}

function boot() {
  registerApps([
    mailApp,
    messagesApp,
    phoneApp,
    browserApp,
    photosApp,
    cameraApp,
    filesApp,
    notesApp,
    recorderApp,
    settingsApp,
    weatherApp
  ]);

  initRouter();
  setNotificationOpenHandler(handleTarget);
  bindHeadsUp();
  bindNotificationList($("lock-notifications"));
  bindNotificationList($("shade-notifications"));
  bindNotificationGestures($("lock-notifications"));
  bindNotificationGestures($("shade-notifications"));
  bindUI();
  bindKeyboard();
  initArgEvents();

  document.body.dataset.scene = "lock";
  $("lock-screen").hidden = false;
  $("home-screen").hidden = true;

  subscribe(scheduleRender);
  renderAll();

  checkEvents();
  resumeStoryOnBoot();

  onMinute(checkEvents);
  startClock();

  window.__arg = {
    state,
    jumpTo,
    openApp,
    startMidnightStory,
    notify,
    unlock,
    startExploration,
    requestPermission,
    reset: resetAll
  };
}

boot();
