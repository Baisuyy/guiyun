import {
  META,
  START_T,
  MAILS,
  THREADS,
  NOTES,
  INITIAL_CALL_LOGS
} from "../data/story.js";
import { formatDateCN, formatClock } from "./util.js";
import {
  cloudLog,
  cloudSaveSlot,
  cloudDeleteSlot,
  cloudFetchSlots,
  cloudFetchSave
} from "./cloud.js";

const SAVE_KEY = "wszx_phone_save_v1";
const SLOT_PREFIX = "wszx_phone_slot_v1_";
export const SLOT_COUNT = 3;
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
    permissions: {
      notify: null,
      camera: null,
      mic: null,
      photos: null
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
    endings: {},
    cameraShot: null,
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
      permissions: { ...base.permissions, ...(parsed.permissions || {}) },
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
let cloudTimer = null;
let lastCloudAuto = 0;
let isResetting = false;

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
  if (isResetting) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable */
  }
  if (cloudTimer) return;
  const now = Date.now();
  if (now - lastCloudAuto < 60000) return;
  lastCloudAuto = now;
  cloudTimer = setTimeout(() => {
    cloudTimer = null;
    cloudSaveSlot("auto", { savedAt: Date.now(), label: slotLabel(state), state });
  }, 4000);
}

export function commit(mutator) {
  const beforeFlags = { ...state.flags };
  mutator(state);
  emit();
  persist();
  const unlocked = Object.keys(state.flags).filter(
    (key) => !beforeFlags[key] && state.flags[key]
  );
  if (unlocked.length) cloudLog("unlock", { keys: unlocked });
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

function slotKey(i) {
  return `${SLOT_PREFIX}${i}`;
}

function slotLabel(s) {
  const chapter = s.flags.chapter2
    ? "第二幕"
    : s.flags.hiddenSite
      ? "调查中"
      : s.flags.readEmail
        ? "第一夜"
        : "开场";
  return `${formatDateCN(s.t)} ${formatClock(s.t)} · ${chapter}`;
}

export function slotInfo(i) {
  try {
    const raw = localStorage.getItem(slotKey(i));
    if (!raw) return { index: i, exists: false };
    const data = JSON.parse(raw);
    return {
      index: i,
      exists: true,
      label: data.label || "",
      savedAt: data.savedAt || 0,
      t: data.state?.t ?? 0
    };
  } catch {
    return { index: i, exists: false };
  }
}

export function saveSlot(i) {
  const payload = { savedAt: Date.now(), label: slotLabel(state), state };
  try {
    localStorage.setItem(slotKey(i), JSON.stringify(payload));
  } catch {
    return null;
  }
  cloudSaveSlot(i, payload);
  cloudLog("save-slot", { slot: i, label: payload.label });
  return payload;
}

export function loadSlot(i) {
  try {
    const raw = localStorage.getItem(slotKey(i));
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data?.state || data.state.v !== SAVE_VERSION) return false;
    localStorage.setItem(SAVE_KEY, JSON.stringify(data.state));
    cloudLog("load-slot", { slot: i });
    location.reload();
    return true;
  } catch {
    return false;
  }
}

export function deleteSlot(i) {
  try {
    localStorage.removeItem(slotKey(i));
  } catch {
    /* ignore */
  }
  cloudDeleteSlot(i);
  cloudLog("delete-slot", { slot: i });
}

/** 启动时从云端拉取本地缺失的存档；没有本机主存档时恢复云端自动存档。 */
export async function restoreCloudSaves() {
  if (sessionStorage.getItem("wszx_cloud_restored") === "1") return;
  const remote = await cloudFetchSlots();
  if (!remote.length) return;

  let restored = false;
  try {
    if (!localStorage.getItem(SAVE_KEY)) {
      const auto = await cloudFetchSave("auto");
      if (auto?.state && auto.state.v === SAVE_VERSION) {
        localStorage.setItem(SAVE_KEY, JSON.stringify(auto.state));
        restored = true;
      }
    }
    for (let i = 0; i < SLOT_COUNT; i += 1) {
      if (localStorage.getItem(slotKey(i))) continue;
      const item = await cloudFetchSave(String(i));
      if (item?.state) {
        localStorage.setItem(
          slotKey(i),
          JSON.stringify({ savedAt: item.savedAt, label: item.label, state: item.state })
        );
        restored = true;
      }
    }
  } catch {
    return;
  }

  sessionStorage.setItem("wszx_cloud_restored", "1");
  if (restored) location.reload();
}

export function resetAll() {
  isResetting = true;
  clearTimeout(saveTimer);
  saveTimer = null;
  clearTimeout(cloudTimer);
  cloudTimer = null;
  cloudLog("reset-all", { t: state.t });
  try {
    localStorage.removeItem(SAVE_KEY);
    for (let i = 0; i < SLOT_COUNT; i += 1) localStorage.removeItem(slotKey(i));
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
