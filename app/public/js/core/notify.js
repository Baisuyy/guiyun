import { state, commit } from "./store.js";
import { notifIconHTML, appName, icon } from "../ui/icons.js";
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
    <span class="notif-close" data-notif-close="${n.id}" role="button" aria-label="关闭通知">${icon("close")}</span>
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

  const allowed = state.permissions?.notify !== false;

  if (allowed) {
    if (!silent) {
      playNotification();
      if (state.settings.vibrate) vibrate(vibratePattern);
    }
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

export function dismissNotification(id) {
  commit((s) => {
    s.notifications = s.notifications.filter((n) => n.id !== id);
  });
  const el = document.getElementById("heads-up");
  const card = el?.querySelector(`[data-notif-id="${id}"]`);
  if (card) hideHeadsUp();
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
    <span class="notif-close" data-notif-close="${notif.id}" role="button" aria-label="关闭通知">${icon("close")}</span>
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

function bindSwipe(root, onDismiss) {
  let startY = null;
  let card = null;

  root.addEventListener(
    "touchstart",
    (e) => {
      const el = e.target.closest("[data-notif-id]");
      if (!el || e.target.closest("[data-notif-close]")) return;
      startY = e.touches[0] ? e.touches[0].clientY : null;
      card = el;
    },
    { passive: true }
  );

  root.addEventListener(
    "touchmove",
    (e) => {
      if (startY == null || !card) return;
      const dy = (e.touches[0] ? e.touches[0].clientY : startY) - startY;
      if (dy < 0) {
        card.style.transform = `translateY(${dy}px)`;
        card.style.opacity = String(Math.max(0.2, 1 + dy / 160));
      }
    },
    { passive: true }
  );

  const finish = (e) => {
    if (startY == null || !card) return;
    const dy = (e.changedTouches?.[0]?.clientY ?? startY) - startY;
    const target = card;
    startY = null;
    card = null;
    if (dy < -64) {
      target.style.transition = "transform .2s ease, opacity .2s ease";
      target.style.transform = "translateY(-120%)";
      target.style.opacity = "0";
      setTimeout(() => onDismiss(target.dataset.notifId), 170);
    } else {
      target.style.transition = "transform .18s ease, opacity .18s ease";
      target.style.transform = "";
      target.style.opacity = "";
      setTimeout(() => {
        target.style.transition = "";
      }, 200);
    }
  };

  root.addEventListener("touchend", finish, { passive: true });
  root.addEventListener("touchcancel", finish, { passive: true });
}

export function bindNotificationList(root) {
  if (!root || root.dataset.bound === "1") return;
  root.dataset.bound = "1";
  root.addEventListener("click", (e) => {
    const close = e.target.closest("[data-notif-close]");
    if (close) {
      e.stopPropagation();
      dismissNotification(close.dataset.notifClose);
      return;
    }
    const card = e.target.closest("[data-notif-id]");
    if (!card) return;
    openNotification(card.dataset.notifId);
  });
  bindSwipe(root, dismissNotification);
}

export function bindHeadsUp() {
  const el = document.getElementById("heads-up");
  if (!el || el.dataset.bound === "1") return;
  el.dataset.bound = "1";
  el.addEventListener("click", (e) => {
    const close = e.target.closest("[data-notif-close]");
    if (close) {
      e.stopPropagation();
      dismissNotification(close.dataset.notifClose);
      return;
    }
    const card = e.target.closest("[data-notif-id]");
    if (!card) return;
    openNotification(card.dataset.notifId);
  });
  bindSwipe(el, dismissNotification);
}
