import {
  resolveWeb,
  normalizeUrl,
  URLS
} from "../data/site.js";
import { state, commit } from "../core/store.js";
import { jumpTo } from "../core/clock.js";
import { notify } from "../core/notify.js";
import { icon } from "../ui/icons.js";
import { toast } from "../ui/toast.js";
import { showEnding } from "../ui/ending.js";

let hostEl = null;
let history = [{ url: null, title: "新标签页" }];
let hIndex = 0;
let current = null;
let navToken = 0;
let loadingTimer = null;
let lightbox = null;

function displayUrl(url) {
  if (!url) return "";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function newTabHTML() {
  const shortcuts = [
    {
      label: "学校官网",
      cls: "blue",
      letter: "万",
      url: URLS.schoolHome
    },
    {
      label: "万寿树下",
      cls: "red",
      letter: "树",
      url: URLS.forumHome
    },
    {
      label: "成绩查询",
      cls: "",
      letter: "分",
      url: "https://www.wszx.edu.cn/service/score.html"
    },
    {
      label: "校历",
      cls: "",
      letter: "历",
      url: "https://www.wszx.edu.cn/service/calendar.html"
    }
  ];
  return `<div class="browser-newtab">
    <div class="newtab-search" data-act="focus-omnibox">${icon("search")}<span>搜索或输入网址</span></div>
    <div class="newtab-title">常用网站</div>
    <div class="newtab-grid">
      ${shortcuts
        .map(
          (s) => `<button class="newtab-site" data-web="${s.url}">
            <span class="nt-icon ${s.cls}">${s.letter}</span>
            <span>${s.label}</span>
          </button>`
        )
        .join("")}
    </div>
  </div>`;
}

function shellHTML() {
  return `<div class="app browser-app">
    <div class="browser-top">
      <div class="browser-omnibox">
        <span class="site-lock">${icon("lock")}</span>
        <input class="url-input" id="url-input" spellcheck="false" autocomplete="off" enterkeyhint="go" value="">
        <button class="omnibox-btn" data-act="menu" aria-label="菜单">${icon("more")}</button>
      </div>
      <div class="browser-menu" id="browser-menu" hidden>
        <button data-act="refresh">刷新</button>
        <button data-act="copy">复制链接</button>
        <button data-act="newtab">新建标签页</button>
        <button data-act="settings">设置</button>
      </div>
      <div class="browser-progress" id="browser-progress"></div>
    </div>
    <div class="browser-view" id="browser-view"></div>
    <div class="browser-bottom">
      <button class="browser-tool" data-act="back" aria-label="后退" disabled>${icon("back")}</button>
      <button class="browser-tool" data-act="forward" aria-label="前进" disabled>${icon("chevronRight")}</button>
      <button class="browser-tool" data-act="home" aria-label="主页">${icon("home")}</button>
      <button class="browser-tool" data-act="tabs" aria-label="标签页"><span class="tab-count">1</span></button>
      <button class="browser-tool" data-act="refresh" aria-label="刷新">${icon("refresh")}</button>
    </div>
  </div>`;
}

function updateChrome() {
  const input = hostEl?.querySelector("#url-input");
  if (input && document.activeElement !== input) {
    input.value = current?.url ? displayUrl(current.url) : "";
  }
  const backBtn = hostEl?.querySelector('[data-act="back"]');
  const forwardBtn = hostEl?.querySelector('[data-act="forward"]');
  if (backBtn) backBtn.disabled = hIndex <= 0;
  if (forwardBtn) forwardBtn.disabled = hIndex >= history.length - 1;
}

function isOffline() {
  return !!state.flags.netDown || !!state.flags.offline || navigator.onLine === false;
}

function fireArg(type, detail = {}) {
  window.dispatchEvent(new CustomEvent("arg-event", { detail: { type, ...detail } }));
}

function enhancePage(pageEl, url) {
  if (!pageEl) return;
  if (url === URLS.creepy404 || url.startsWith(URLS.creepy404 + "?")) {
    pageEl.classList.add("creepy-glitch");
    fireArg("creepy-404");
    setTimeout(() => {
      const text = pageEl.querySelector("#creepy-text");
      if (text) text.textContent = "这里没有四楼。";
      pageEl.classList.add("creepy-on");
    }, 1800);
  }
  if (url === URLS.blogLinxia || url.startsWith(URLS.blogLinxia)) {
    pageEl.classList.add("blog-soft");
    setTimeout(() => {
      const post = pageEl.querySelector(".sina-creepy");
      post?.classList.add("sina-active");
    }, 2200);
  }
  if (url === URLS.oldHome || url.startsWith(URLS.oldHome)) {
    pageEl.classList.add("archive-soft");
  }
  if (url === URLS.blogLinxia) fireArg("old-blog");
  if (url === URLS.companySite) fireArg("company-site");
  if (url === URLS.oldRoom407) fireArg("room407-record");
  if (url === URLS.oldDiag) fireArg("engineering-mode");
  if (
    url === URLS.oldHome ||
    url === URLS.old1218 ||
    url === URLS.creepy404 ||
    url.startsWith(URLS.creepy404 + "?")
  ) {
    fireArg("hidden-site", { url });
  }
}

function renderPage(page) {
  const view = hostEl?.querySelector("#browser-view");
  if (!view) return;
  view.innerHTML = page ? page.html : newTabHTML();
  view.scrollTop = 0;

  const pageEl = view.querySelector(".web-page");
  const url = page?.url || "";
  if (pageEl) {
    if (/\/archiver\/tid-2015121[78]\.html/.test(url) || /news\/2015-12-/.test(url)) {
      pageEl.classList.add("archive-soft");
    }
    if (/wandianzw\.com\/book\/40371\/(3|7)\.html/.test(url)) {
      pageEl.classList.add("glitch-soft");
      setTimeout(() => pageEl.classList.remove("glitch-soft"), 2400);
    }
    enhancePage(pageEl, url);
  }

  updateChrome();
}

function showProgress(on) {
  const el = hostEl?.querySelector("#browser-progress");
  if (!el) return;
  el.classList.toggle("run", !!on);
}

function setCurrentPage(page) {
  current = page;
  renderPage(page);
}

function navigate(rawUrl, { push = true, delay = 360 } = {}) {
  const url = normalizeUrl(rawUrl);
  if (!url) {
    toast("请输入有效的网址");
    return;
  }

  navToken += 1;
  const token = navToken;
  if (loadingTimer) clearTimeout(loadingTimer);
  showProgress(true);

  loadingTimer = setTimeout(() => {
    if (token !== navToken) return;
    const page = resolveWeb(url, { netDown: isOffline(), flags: state.flags });
    loadingTimer = null;

    if (push) {
      history = history.slice(0, hIndex + 1);
      history.push({ url, title: page.title });
      hIndex = history.length - 1;
    } else {
      history[hIndex] = { url, title: page.title };
    }

    current = page;
    renderPage(page);
    showProgress(false);

    if (url === URLS.forum407 && !state.flags.threadRead) {
      commit((s) => {
        s.flags.threadRead = true;
        s.flags.threadReadAt = s.t;
      });
      jumpTo(23 * 60 + 56);
    }
  }, delay);
}

function goNewTab(push = true) {
  navToken += 1;
  current = null;
  renderPage(null);
  if (push) {
    history = history.slice(0, hIndex + 1);
    history.push({ url: null, title: "新标签页" });
    hIndex = history.length - 1;
  }
  updateChrome();
}

function goBack() {
  if (hIndex <= 0) return;
  hIndex -= 1;
  const item = history[hIndex];
  current = item.url
    ? resolveWeb(item.url, { netDown: isOffline(), flags: state.flags })
    : null;
  renderPage(current);
}

function goForward() {
  if (hIndex >= history.length - 1) return;
  hIndex += 1;
  const item = history[hIndex];
  current = item.url
    ? resolveWeb(item.url, { netDown: isOffline(), flags: state.flags })
    : null;
  renderPage(current);
}

function toggleMenu(force) {
  const menu = hostEl?.querySelector("#browser-menu");
  if (!menu) return;
  const open = typeof force === "boolean" ? force : menu.hidden;
  menu.hidden = !open;
}

function openLightbox(shotEl) {
  closeLightbox();
  const root = document.getElementById("overlay-root");
  if (!root || !shotEl) return;
  const wrap = document.createElement("div");
  wrap.className = "web-lightbox";
  wrap.innerHTML = `<button class="web-lightbox-close" aria-label="关闭">${icon("close")}</button>
    ${shotEl.outerHTML}
    <div class="web-lightbox-caption">IMG_20151219_1012.jpg · 截图存档</div>`;
  root.appendChild(wrap);
  lightbox = wrap;
  wrap.addEventListener("click", (e) => {
    if (e.target === wrap || e.target.closest(".web-lightbox-close")) closeLightbox();
  });
}

function closeLightbox() {
  if (lightbox) {
    lightbox.remove();
    lightbox = null;
  }
}

const STAFF_CODE = "407121";

function authFail(flag, message, url) {
  commit((s) => {
    s.flags[flag] = message;
  });
  navigate(url, { push: false, delay: 80 });
}

function handleAuthSubmit(form) {
  const data = new FormData(form);
  const kind = form.dataset.webLogin;

  if (kind === "student") {
    const uid = String(data.get("uid") || "").trim();
    const pwd = String(data.get("pwd") || "").trim();
    if (uid === "2025030711" && pwd === "121807") {
      commit((s) => {
        s.flags.studentLoggedIn = true;
        s.flags.studentLoginAt = s.t;
        s.flags.portalError = "";
      });
      navigate(URLS.studentHome, { push: true, delay: 200 });
    } else {
      authFail("portalError", "学号或密码错误。初始密码为身份证号后 6 位。", URLS.portal);
    }
    return;
  }

  if (kind === "staff") {
    const uid = String(data.get("uid") || "").trim().toUpperCase();
    if (uid !== "QDH-004") {
      authFail("staffError", "工号不存在，请核对工号。", URLS.portalStaff);
      return;
    }
    authFail(
      "staffError",
      "该账号尚未设置密码。请点击“忘记密码”，通过安全问题重置。",
      URLS.portalStaff
    );
    return;
  }

  if (kind === "staffForgot") {
    const answer = String(data.get("answer") || "")
      .toUpperCase()
      .replace(/[\s\-_]/g, "");
    if (answer === "2015JG1218") {
      commit((s) => {
        s.flags.staffCodeSent = true;
        s.flags.staffCodeAt = s.t;
        s.flags.staffStage = "code";
        s.flags.staffForgotError = "";
      });
      notify({
        id: "mail-staffcode",
        app: "mail",
        appName: "邮件",
        title: "统一身份认证",
        text: "教工账号密码重置验证码已发送",
        target: { app: "mail", mailId: "staffcode" },
        vibratePattern: [30, 60, 30]
      });
      navigate(URLS.portalStaff, { push: true, delay: 200 });
    } else {
      authFail(
        "staffForgotError",
        "项目编号不正确。可在校园新闻《体育馆加固改造工程通过验收》中查到。",
        URLS.portalForgot
      );
    }
    return;
  }

  if (kind === "staffCode") {
    const code = String(data.get("code") || "").replace(/\D/g, "");
    if (code === STAFF_CODE) {
      commit((s) => {
        s.flags.staffStage = "reset";
        s.flags.staffCodeError = "";
      });
      navigate(URLS.portalStaff, { push: true, delay: 180 });
    } else {
      authFail("staffCodeError", "验证码错误。请打开邮件查看最新的 6 位验证码。", URLS.portalStaff);
    }
    return;
  }

  if (kind === "staffReset") {
    const pwd = String(data.get("pwd") || "");
    const pwd2 = String(data.get("pwd2") || "");
    if (pwd.length < 8 || !/[A-Za-z]/.test(pwd) || !/\d/.test(pwd)) {
      authFail("staffResetError", "密码至少 8 位，且需要同时包含字母和数字。", URLS.portalStaff);
      return;
    }
    if (pwd !== pwd2) {
      authFail("staffResetError", "两次输入的密码不一致。", URLS.portalStaff);
      return;
    }
    commit((s) => {
      s.flags.staffLoggedIn = true;
      s.flags.staffStage = "home";
      s.flags.staffPasswordSet = true;
      s.flags.staffError = "";
      s.flags.staffResetError = "";
    });
    navigate(URLS.staffHome, { push: true, delay: 200 });
    return;
  }

  if (kind === "archiveLogin") {
    const uid = String(data.get("uid") || "").trim().toLowerCase();
    const pwd = String(data.get("pwd") || "").trim();
    if (uid === "linxia15" && pwd === "4071218") {
      commit((s) => {
        s.flags.archiveStage = "code";
        s.flags.archiveAttempts = 0;
        s.flags.archiveError = "";
        s.flags.archiveLoginAt = s.t;
      });
      navigate(URLS.archive, { push: true, delay: 200 });
    } else {
      commit((s) => {
        s.flags.archiveAttempts = (s.flags.archiveAttempts || 0) + 1;
      });
      const attempts = state.flags.archiveAttempts || 0;
      authFail(
        "archiveError",
        attempts >= 3
          ? "账号或密码错误。访问记录已写入。账号是博客地址里的名字；密码与 407 和 12 月 18 日有关。"
          : "账号或密码错误。账号为姓名拼音 + 入学年份后两位。",
        URLS.archive
      );
    }
    return;
  }

  if (kind === "archiveCode") {
    const code = String(data.get("code") || "").replace(/\D/g, "");
    if (code === "2306") {
      commit((s) => {
        s.flags.archiveLoggedIn = true;
        s.flags.archiveStage = "home";
        s.flags.archiveCodeError = "";
        s.flags.archiveDraftRead = true;
        s.flags.evidenceRead = true;
        s.photosUnlocked.acceptance = true;
      });
      navigate(URLS.archive, { push: true, delay: 200 });
    } else {
      authFail("archiveCodeError", "验证码错误。提示：录音文件名里有时间。", URLS.archive);
    }
  }
}

function handleStaffAction(action) {
  if (action === "export") {
    commit((s) => {
      s.flags.archiveExported = true;
      s.flags.evidenceRead = true;
      s.photosUnlocked.acceptance = true;
    });
    toast("已导出 2015-JG-1218.zip 到文件管理");
    navigate(URLS.staffHome, { push: false, delay: 100 });
    return;
  }
  if (action === "publish") {
    if (!state.flags.archiveExported) {
      toast("请先导出工程档案");
      return;
    }
    showEnding("archive");
    return;
  }
  if (action === "delete") {
    showEnding("complicit");
  }
}

function handleSubmit(e) {
  const auth = e.target.closest("[data-web-login]");
  if (auth) {
    e.preventDefault();
    handleAuthSubmit(auth);
    return;
  }

  const form = e.target.closest("[data-web-search]");
  if (!form) return;
  e.preventDefault();
  const data = new FormData(form);
  const q = String(data.get("q") || "").trim();
  if (!q) return;
  const kind = form.dataset.webSearch;
  let url = "";
  if (kind === "official") {
    url = `https://www.wszx.edu.cn/search?q=${encodeURIComponent(q)}`;
  } else if (kind === "forum") {
    url = `https://bbs.wszx.edu.cn/search?q=${encodeURIComponent(q)}`;
  } else if (kind === "wanso") {
    url = `https://m.wanso.com/s?q=${encodeURIComponent(q)}`;
  }
  if (url) navigate(url);
}

function onAct(act) {
  if (act === "back") return goBack();
  if (act === "forward") return goForward();
  if (act === "home") return goNewTab(true);
  if (act === "tabs") {
    toast("当前有 1 个标签页");
    return;
  }
  if (act === "refresh") {
    if (current?.url) navigate(current.url, { push: false, delay: 300 });
    else goNewTab(false);
    return;
  }
  if (act === "menu") {
    toggleMenu();
    return;
  }
  if (act === "copy") {
    const url = current?.url || "";
    toggleMenu(false);
    if (!url) {
      toast("没有可复制的链接");
      return;
    }
    navigator.clipboard
      ?.writeText(url)
      .then(() => toast("链接已复制"))
      .catch(() => toast("复制失败"));
    return;
  }
  if (act === "newtab") {
    toggleMenu(false);
    goNewTab(true);
    return;
  }
  if (act === "settings") {
    toggleMenu(false);
    toast("浏览器设置暂不可用");
    return;
  }
  if (act === "focus-omnibox") {
    const input = hostEl?.querySelector("#url-input");
    if (input) {
      input.focus();
      input.select();
    }
  }
}

export const browserApp = {
  id: "browser",
  name: "浏览器",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    host.innerHTML = shellHTML();

    const urlInput = host.querySelector("#url-input");
    urlInput?.addEventListener("focus", () => {
      setTimeout(() => urlInput.select(), 20);
    });
    urlInput?.addEventListener("blur", () => {
      urlInput.value = current?.url ? displayUrl(current.url) : "";
    });
    urlInput?.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      const value = urlInput.value.trim();
      if (!value) return;
      urlInput.blur();
      if (/^https?:\/\//i.test(value) || value.includes(".")) {
        navigate(value);
      } else {
        navigate(`https://m.wanso.com/s?q=${encodeURIComponent(value)}`);
      }
    });

    const onClick = (e) => {
      if (
        !host.querySelector("#browser-menu")?.hidden &&
        !e.target.closest("#browser-menu") &&
        !e.target.closest('[data-act="menu"]')
      ) {
        toggleMenu(false);
      }

      const actEl = e.target.closest("[data-act]");
      if (actEl) {
        onAct(actEl.dataset.act);
        return;
      }

      const staffAction = e.target.closest("[data-staff-action]");
      if (staffAction) {
        e.preventDefault();
        handleStaffAction(staffAction.dataset.staffAction);
        return;
      }

      const shot = e.target.closest("[data-lightbox]");
      if (shot) {
        openLightbox(shot);
        return;
      }

      const link = e.target.closest("[data-web]");
      if (link) {
        e.preventDefault();
        navigate(link.dataset.web);
        return;
      }

      const openUrl = e.target.closest("[data-open-url]");
      if (openUrl) {
        e.preventDefault();
        navigate(openUrl.dataset.openUrl);
        return;
      }

      const reload = e.target.closest("[data-reload]");
      if (reload) {
        e.preventDefault();
        if (current?.url) navigate(current.url, { push: false });
      }
    };

    host.addEventListener("click", onClick);
    host.addEventListener("submit", handleSubmit);

    if (params.url) {
      navigate(params.url, { delay: 300 });
    } else if (current) {
      renderPage(current);
    } else {
      goNewTab(false);
    }

    return () => {
      navToken += 1;
      if (loadingTimer) clearTimeout(loadingTimer);
      loadingTimer = null;
      closeLightbox();
      host.removeEventListener("click", onClick);
      host.removeEventListener("submit", handleSubmit);
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.url) navigate(params.url, { delay: 200 });
  }
};
