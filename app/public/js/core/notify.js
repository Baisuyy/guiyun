import { state, commit } from "./store.js";
import { notifIconHTML, appName } from "../ui/icons.js";
import { timeAgoLabel, escapeHTML, vibrate } from "./util.js";
import { playNotification } from "./audio.js";
import { currentAppId } from "./router.js";

let openHandler = null;
let headsUpTimer = null;
let hideTimer = null;

export function setNotificationOpenHandler(fn) {
  openHandler = fn;
}

function notificationsAllowed() {
  return state.permissions?.notifications !== "denied";
}

function isTargetActive(target) {
  if (!target || target.app !== "messages" || !target.threadId) return false;
  return currentAppId() === "messages" && window.__wszxActiveThread === target.threadId;
}

function dismissMarkup(n) {
  return `<span class="notif-dismiss" data-notif-dismiss="${escapeHTML(n.id)}" role="button" aria-label="清除通知">×</span>`;
}

export function notificationCardHTML(n, variant = "lock") {
  const cardClass = variant === "shade" ? "shade-notification" : "lock-notification";
  return `<button class="${cardClass}" data-notif-id="${escapeHTML(n.id)}">
    ${notifIconHTML(n.app)}
    <span class="notif-body">
      <span class="notif-top">
        <span class="notif-app">${escapeHTML(n.appName || appName(n.app))}</span>
        <span>${timeAgoLabel(n.t, state.t)}</span>
      </span>
      <span class="notif-title">${escapeHTML(n.title)}</span>
      <span class="notif-text">${escapeHTML(n.text)}</span>
    </span>
    ${dismissMarkup(n)}
  </button>`;
}

export function notify({
  id,
  app = "system",
  appName: label = "",
  title,
  text,
  target = null,
  silent = false,
  vibratePattern = [22, 42, 22]
}) {
  if (isTargetActive(target)) return null;

  const notif = {
    id: id || `n-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    app,
    appName: label,
    title,
    text,
    target,
    t: state.t,
    read: false
  };

  commit((s) => {
    s.notifications = s.notifications.filter((n) => n.id !== notif.id);
    s.notifications.unshift(notif);
    if (s.notifications.length > 30) s.notifications.length = 30;
  });

  const allowed = notificationsAllowed();
  if (!silent && allowed) {
    playNotification();
    if (state.settings.vibrate) vibrate(vibratePattern);
    if (document.body.dataset.scene !== "lock" && isShadeClosed()) {
      showHeadsUp(notif);
    }
  } else if (!silent && !allowed) {
    if (state.settings.vibrate) vibrate([12, 30, 12]);
  }

  return notif;
}

function isShadeClosed() {
  const shade = document.getElementById("shade");
  return !shade || shade.hidden;
}

export function showHeadsUp(notif) {
  const el = document.getElementById("heads-up");
  if (!el) return;

  el.innerHTML = `<button class="heads-up" data-notif-id="${escapeHTML(notif.id)}">
    ${notifIconHTML(notif.app)}
    <span class="notif-body">
      <span class="notif-top">
        <span class="notif-app">${escapeHTML(notif.appName || appName(notif.app))}</span>
        <span>现在</span>
      </span>
      <span class="notif-title">${escapeHTML(notif.title)}</span>
      <span class="notif-text">${escapeHTML(notif.text)}</span>
    </span>
    ${dismissMarkup(notif)}
  </button>`;

  const card = el.firstElementChild;
  card.classList.remove("is-out");
  el.hidden = false;

  if (headsUpTimer) clearTimeout(headsUpTimer);
  if (hideTimer) clearTimeout(hideTimer);

  headsUpTimer = setTimeout(() => hideHeadsUp(), 5200);
}

export function hideHeadsUp() {
  const el = document.getElementById("heads-up");
  if (!el || el.hidden) return;
  const card = el.firstElementChild;
  if (card) card.classList.add("is-out");
  if (headsUpTimer) {
    clearTimeout(headsUpTimer);
    headsUpTimer = null;
  }
  hideTimer = setTimeout(() => {
    el.hidden = true;
    el.innerHTML = "";
  }, 240);
}

export function markNotificationRead(id) {
  commit((s) => {
    const n = s.notifications.find((item) => item.id === id);
    if (n) n.read = true;
  });
}

export function dismissNotification(id) {
  const buttons = document.querySelectorAll(
    `[data-notif-id="${String(id).replace(/"/g, '\\"')}"]`
  );
  buttons.forEach((card) => {
    card.classList.add("is-dismissing");
    setTimeout(() => card.remove(), 220);
  });
  const heads = document.getElementById("heads-up");
  if (heads?.querySelector(`[data-notif-id="${String(id).replace(/"/g, '\\"')}"]`)) {
    hideHeadsUp();
  }
  commit((s) => {
    s.notifications = s.notifications.filter((n) => n.id !== id);
  });
}

export function openNotification(id) {
  const n = state.notifications.find((item) => item.id === id);
  if (!n) return;
  markNotificationRead(id);
  hideHeadsUp();
  if (typeof openHandler === "function") openHandler(n.target, n);
}

export function bindNotificationList(root) {
  if (!root || root.dataset.bound === "1") return;
  root.dataset.bound = "1";
  root.addEventListener("click", (e) => {
    if (root.dataset.swipedAt && Date.now() - Number(root.dataset.swipedAt) < 360) {
      return;
    }
    const dismiss = e.target.closest("[data-notif-dismiss]");
    if (dismiss) {
      e.preventDefault();
      e.stopPropagation();
      dismissNotification(dismiss.dataset.notifDismiss);
      return;
    }
    const card = e.target.closest("[data-notif-id]");
    if (!card) return;
    openNotification(card.dataset.notifId);
  });
}

export function bindNotificationGestures(root) {
  if (!root || root.dataset.gestureBound === "1") return;
  root.dataset.gestureBound = "1";
  let startY = null;
  let card = null;

  root.addEventListener(
    "touchstart",
    (e) => {
      const target = e.target.closest("[data-notif-id]");
      if (!target) return;
      card = target;
      startY = e.touches[0] ? e.touches[0].clientY : null;
    },
    { passive: true }
  );

  root.addEventListener(
    "touchend",
    (e) => {
      const endY = e.changedTouches[0] ? e.changedTouches[0].clientY : 0;
      if (startY != null && card && startY - endY > 26) {
        root.dataset.swipedAt = String(Date.now());
        dismissNotification(card.dataset.notifId);
      }
      startY = null;
      card = null;
    },
    { passive: true }
  );
}

export function bindHeadsUp() {
  const el = document.getElementById("heads-up");
  if (!el || el.dataset.bound === "1") return;
  el.dataset.bound = "1";
  bindNotificationList(el);
  bindNotificationGestures(el);
}
