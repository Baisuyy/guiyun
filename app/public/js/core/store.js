import {
  META,
  START_T,
  MAILS,
  THREADS,
  NOTES,
  INITIAL_CALL_LOGS
} from "../data/story.js";

const SAVE_KEY = "wszx_phone_save_v1";
const SAVE_VERSION = 1;

function freshState() {
  const mailRead = {};
  MAILS.forEach((m) => {
    if (m.readDefault) mailRead[m.id] = true;
  });

  const threads = {};
  THREADS.forEach((th) => {
    threads[th.id] = {
      items: th.initial.map((msg, i) => ({ ...msg, id: `init-${th.id}-${i}` })),
      unread: 0
    };
  });

  return {
    v: SAVE_VERSION,
    t: START_T,
    flags: {},
    fired: {},
    mailRead,
    threadSeen: {},
    photosSeen: {},
    photosUnlocked: { campus: true, corridor: true },
    notifications: [],
    threads,
    notes: NOTES.map((n) => ({ ...n })),
    callLogs: INITIAL_CALL_LOGS.map((c, i) => ({ ...c, id: `log-${i}` })),
    browser: { history: [], index: -1, current: null },
    settings: {
      sound: true,
      vibrate: true,
      wifi: true,
      bluetooth: false,
      data: true,
      airplane: false
    },
    msg: {
      started: false,
      done: false,
      step: 0,
      choice: null,
      running: false,
      startedAt: null,
      endedAt: null
    },
    call: null,
    battery: META.batteryStart,
    signal: 4,
    demo: {
      callDeclined: false,
      callAnswered: false,
      callEndedAt: null,
      finished: false
    }
  };
}

function loadState() {
  const base = freshState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.v !== SAVE_VERSION) return base;
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      msg: { ...base.msg, ...(parsed.msg || {}) },
      browser: { ...base.browser, ...(parsed.browser || {}) },
      demo: { ...base.demo, ...(parsed.demo || {}) },
      threads: { ...base.threads, ...(parsed.threads || {}) },
      notes: Array.isArray(parsed.notes) ? parsed.notes : base.notes,
      callLogs: Array.isArray(parsed.callLogs) ? parsed.callLogs : base.callLogs
    };
  } catch {
    return base;
  }
}

export const state = loadState();

const listeners = new Set();
let saveTimer = null;

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function emit() {
  listeners.forEach((fn) => {
    try {
      fn(state);
    } catch (err) {
      console.error(err);
    }
  });
}

export function persist(immediate = false) {
  if (immediate) {
    saveRaw();
    return;
  }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveRaw, 500);
}

function saveRaw() {
  clearTimeout(saveTimer);
  saveTimer = null;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable */
  }
}

export function commit(mutator) {
  mutator(state);
  emit();
  persist();
}

export function setFlag(key, value = true) {
  commit((s) => {
    s.flags[key] = value;
  });
}

export function markMailRead(mailId) {
  commit((s) => {
    s.mailRead[mailId] = true;
    s.notifications = s.notifications.filter(
      (n) => !(n.target && n.target.app === "mail" && (n.target.mailId === mailId || n.target.id === mailId))
    );
  });
}

export function markThreadSeen(threadId) {
  commit((s) => {
    s.threadSeen[threadId] = true;
    if (s.threads[threadId]) s.threads[threadId].unread = 0;
    s.notifications = s.notifications.filter(
      (n) => !(n.target && n.target.app === "messages" && n.target.threadId === threadId)
    );
  });
}

export function pushMessage(threadId, message, { unread = false } = {}) {
  commit((s) => {
    if (!s.threads[threadId]) s.threads[threadId] = { items: [], unread: 0 };
    s.threads[threadId].items.push(message);
    if (unread) s.threads[threadId].unread += 1;
  });
}

function mailTime(m) {
  return m.timeFlag ? (state.flags[m.timeFlag] ?? Infinity) : m.time;
}

export function visibleMails(now = state.t) {
  return MAILS.filter(
    (m) => mailTime(m) <= now && (!m.requiresFlag || state.flags[m.requiresFlag])
  )
    .map((m) => ({ ...m, time: mailTime(m) }))
    .sort((a, b) => b.time - a.time);
}

export function mailUnreadCount(now = state.t) {
  return visibleMails(now).filter((m) => !state.mailRead[m.id]).length;
}

export function msgUnreadCount() {
  return Object.values(state.threads).reduce((sum, t) => sum + (t.unread || 0), 0);
}

export function unreadNotificationCount() {
  return state.notifications.filter((n) => !n.read).length;
}

export function markAllNotificationsRead() {
  commit((s) => {
    s.notifications.forEach((n) => {
      n.read = true;
    });
  });
}

export function clearNotifications() {
  commit((s) => {
    s.notifications = [];
  });
}

export function addNotification(notif) {
  commit((s) => {
    s.notifications.unshift(notif);
    if (s.notifications.length > 30) s.notifications.length = 30;
  });
}

export function resetAll() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* ignore */
  }
  location.reload();
}

export function saveNow() {
  persist(true);
}

window.addEventListener("pagehide", saveNow);
window.addEventListener("beforeunload", saveNow);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveNow();
});
