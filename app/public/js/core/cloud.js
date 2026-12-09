/**
 * 云端存档与操作日志。
 * 所有请求都走同源 /api，静态本地打开时自动降级为本地存档。
 */
const DEVICE_KEY = "wszx_cloud_device_v1";
const LOG_DELAY = 900;

function makeDeviceId() {
  try {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  } catch {
    /* ignore */
  }
  return `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function cloudDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = makeDeviceId();
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return "unknown";
  }
}

export function cloudOnline() {
  return location.protocol === "http:" || location.protocol === "https:";
}

async function request(path, options = {}) {
  if (!cloudOnline()) throw new Error("offline");
  const res = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!res.ok) throw new Error(`http ${res.status}`);
  return res.json();
}

let queue = [];
let flushTimer = null;

export function cloudLog(event, detail = {}) {
  if (!event) return;
  queue.push({ event, detail, t: Date.now() });
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    flushLogs();
  }, LOG_DELAY);
}

export function flushLogs(keepalive = false) {
  if (!queue.length || !cloudOnline()) return;
  const items = queue.splice(0, 80);
  try {
    fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: cloudDeviceId(), items }),
      keepalive
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}

export async function cloudSaveSlot(slot, payload) {
  if (!cloudOnline()) return false;
  try {
    await request("/api/save", {
      method: "POST",
      body: JSON.stringify({
        deviceId: cloudDeviceId(),
        slot: String(slot),
        label: payload?.label || "",
        savedAt: payload?.savedAt || Date.now(),
        state: payload?.state || null
      })
    });
    return true;
  } catch {
    return false;
  }
}

export async function cloudDeleteSlot(slot) {
  if (!cloudOnline()) return false;
  try {
    await request("/api/save/delete", {
      method: "POST",
      body: JSON.stringify({ deviceId: cloudDeviceId(), slot: String(slot) })
    });
    return true;
  } catch {
    return false;
  }
}

export async function cloudFetchSlots() {
  if (!cloudOnline()) return [];
  try {
    const data = await request(`/api/saves?deviceId=${encodeURIComponent(cloudDeviceId())}`);
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

export async function cloudFetchSave(slot) {
  if (!cloudOnline()) return null;
  try {
    const data = await request(
      `/api/save?deviceId=${encodeURIComponent(cloudDeviceId())}&slot=${encodeURIComponent(slot)}`
    );
    return data.item || null;
  } catch {
    return null;
  }
}

export async function cloudFetchLogs(limit = 120) {
  if (!cloudOnline()) return [];
  try {
    const data = await request(
      `/api/logs?limit=${limit}&deviceId=${encodeURIComponent(cloudDeviceId())}`
    );
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

export function installErrorLogging() {
  window.addEventListener("error", (e) => {
    cloudLog("error", {
      message: String(e.message || "").slice(0, 200),
      source: String(e.filename || "").slice(0, 120),
      line: e.lineno || 0
    });
  });
  window.addEventListener("unhandledrejection", (e) => {
    cloudLog("error", {
      message: String(e.reason?.message || e.reason || "").slice(0, 200)
    });
  });
  window.addEventListener("pagehide", () => flushLogs(true));
}
