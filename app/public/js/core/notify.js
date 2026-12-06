import { state, commit } from "./store.js";
import { notifIconHTML, appName } from "../ui/icons.js";
import { timeAgoLabel, escapeHTML, vibrate } from "./util.js";
import { playNotification } from "./audio.js";

let openHandler = null;
let headsUpTimer = null;
let hideTimer = null;

export function setNotificationOpenHandler(fn) {
  openHandler = fn;
}

export function notificationCardHTML(n, variant = "lock") {
  const cardClass = variant === "shade" ? "shade-notification" : "lock-notification";
  return `<button class="${cardClass}" data-notif-id="${n.id}">
    ${notifIconHTML(n.app)}
    <span class="notif-body">
      <span class="notif-top">
        <span class="notif-app">${escapeHTML(n.appName || appName(n.app))}</span>
        <span>${timeAgoLabel(n.t, state.t)}</span>
      </span>
      <span class="notif-title">${escapeHTML(n.title)}</span>
      <span class="notif-text">${escapeHTML(n.text)}</span>
    </span>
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

  if (!silent) {
    playNotification();
    if (state.settings.vibrate) vibrate(vibratePattern);
    if (document.body.dataset.scene !== "lock" && isShadeClosed()) {
      showHeadsUp(notif);
    }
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

  el.innerHTML = `<button class="heads-up" data-notif-id="${notif.id}">
    ${notifIconHTML(notif.app)}
    <span class="notif-body">
      <span class="notif-top">
        <span class="notif-app">${escapeHTML(notif.appName || appName(notif.app))}</span>
        <span>现在</span>
      </span>
      <span class="notif-title">${escapeHTML(notif.title)}</span>
      <span class="notif-text">${escapeHTML(notif.text)}</span>
    </span>
  </button>`;

  const card = el.firstElementChild;
  card.classList.remove("is-out");
  el.hidden = false;

  if (headsUpTimer) clearTimeout(headsUpTimer);
  if (hideTimer) clearTimeout(hideTimer);

  headsUpTimer = setTimeout(() => hideHeadsUp(), 4800);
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

export function openNotification(id) {
  const n = state.notifications.find((item) => item.id === id);
  if (!n) return;
  commit((s) => {
    const item = s.notifications.find((x) => x.id === id);
    if (item) item.read = true;
  });
  hideHeadsUp();
  if (typeof openHandler === "function") openHandler(n.target, n);
}

export function bindNotificationList(root) {
  if (!root || root.dataset.bound === "1") return;
  root.dataset.bound = "1";
  root.addEventListener("click", (e) => {
    const card = e.target.closest("[data-notif-id]");
    if (!card) return;
    openNotification(card.dataset.notifId);
  });
}

export function bindHeadsUp() {
  const el = document.getElementById("heads-up");
  if (!el || el.dataset.bound === "1") return;
  el.dataset.bound = "1";
  el.addEventListener("click", (e) => {
    const card = e.target.closest("[data-notif-id]");
    if (!card) return;
    openNotification(card.dataset.notifId);
  });
}
