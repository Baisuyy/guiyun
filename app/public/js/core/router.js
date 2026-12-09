import { cloudLog } from "./cloud.js";

const apps = new Map();
let current = null;
let unmount = null;
let closingTimer = null;

export function registerApp(app) {
  apps.set(app.id, app);
}

export function registerApps(list) {
  list.forEach(registerApp);
}

export function getApp(id) {
  return apps.get(id);
}

export function currentAppId() {
  return current;
}

export function setStatusTheme(theme) {
  document.body.dataset.sb = theme === "light" ? "light" : "dark";
}

function homeEl() {
  return document.getElementById("home-screen");
}

function appHost() {
  return document.getElementById("app-screen");
}

export function openApp(id, params = {}) {
  const app = apps.get(id);
  if (!app) return;

  cloudLog("app-open", {
    app: id,
    target: params.threadId || params.mailId || params.url || ""
  });

  if (current === id) {
    if (typeof app.navigate === "function") app.navigate(params);
    window.dispatchEvent(new CustomEvent("wszx:navigate", { detail: { id, params } }));
    return;
  }

  if (closingTimer) {
    clearTimeout(closingTimer);
    closingTimer = null;
  }

  if (current && typeof unmount === "function") {
    try {
      unmount();
    } catch (err) {
      console.error(err);
    }
  }
  unmount = null;
  current = id;

  const host = appHost();
  host.hidden = false;
  host.innerHTML = "";
  host.classList.remove("is-closing");
  host.style.animation = "none";
  void host.offsetWidth;
  host.style.animation = "";

  document.body.dataset.scene = "app";
  homeEl().classList.remove("is-returning");
  homeEl().classList.add("is-behind");
  setStatusTheme(app.theme || "light");

  try {
    const result = app.mount(host, params);
    if (typeof result === "function") unmount = result;
  } catch (err) {
    console.error(err);
    host.innerHTML = `<div class="app light"><div class="empty-state">应用暂时无法打开。</div></div>`;
  }

  if (!history.state || history.state.app !== id) {
    history.pushState({ app: id }, "", `#app-${id}`);
  }

  window.dispatchEvent(new CustomEvent("wszx:appopen", { detail: { id, params } }));
}

export function closeApp() {
  if (!current) return;
  const host = appHost();

  if (typeof unmount === "function") {
    try {
      unmount();
    } catch (err) {
      console.error(err);
    }
  }
  unmount = null;
  current = null;

  host.classList.add("is-closing");
  homeEl().classList.remove("is-behind");
  homeEl().classList.add("is-returning");

  document.body.dataset.scene = "home";
  setStatusTheme("dark");

  closingTimer = setTimeout(() => {
    host.hidden = true;
    host.innerHTML = "";
    host.classList.remove("is-closing");
    closingTimer = null;
  }, 210);

  setTimeout(() => homeEl().classList.remove("is-returning"), 380);
  window.dispatchEvent(new CustomEvent("wszx:appclose"));
}

export function back() {
  if (!current) return;
  if (history.state && history.state.app) {
    history.back();
  } else {
    closeApp();
  }
}

export function goHome() {
  if (current) {
    back();
    return true;
  }
  return false;
}

export function initRouter() {
  history.replaceState({ home: true }, "", location.pathname + location.search);
  window.addEventListener("popstate", () => {
    if (current) closeApp();
  });
}
