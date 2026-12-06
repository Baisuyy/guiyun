import { state, commit } from "./store.js";
import { appIconHTML, icon } from "../ui/icons.js";

// Android 风格的运行时权限。结果保存在 state.permissions：
// null = 尚未询问，true = 已允许，false = 已拒绝。

const META = {
  notify: {
    app: "messages",
    title: "允许「信息」发送通知？",
    desc: "包括新消息、来电和系统提醒。若不允许，切出应用后将不会收到任何通知。"
  },
  camera: {
    app: "camera",
    title: "允许「相机」使用摄像头？",
    desc: "用于拍摄照片。拒绝后仍可从系统相册选择图片，但无法实时取景。"
  },
  mic: {
    app: "recorder",
    title: "允许「录音机」使用麦克风？",
    desc: "用于录制音频。拒绝后录音机只能播放已有文件。"
  },
  photos: {
    app: "photos",
    title: "允许「文件管理」访问照片与文件？",
    desc: "用于读取本机下载的附件和解压后的资料。"
  }
};

let activeDialog = null;

export function hasPermission(name) {
  return state.permissions?.[name] === true;
}

export function isDenied(name) {
  return state.permissions?.[name] === false;
}

export function permissionLabel(name) {
  const value = state.permissions?.[name];
  if (value === true) return "已允许";
  if (value === false) return "已拒绝";
  return "未请求";
}

export function permissionMeta(name) {
  return META[name] || null;
}

export function askPermission(name, { force = false } = {}) {
  const meta = META[name];
  if (!meta) return Promise.resolve(false);

  const current = state.permissions?.[name];
  if (!force && current != null) return Promise.resolve(current);
  if (activeDialog) return activeDialog.promise;

  const root = document.getElementById("overlay-root") || document.body;
  const wrap = document.createElement("div");
  wrap.className = "perm-overlay";
  wrap.innerHTML = `<div class="perm-sheet" role="dialog" aria-modal="true" aria-label="${meta.title}">
    <div class="perm-appicon">${appIconHTML(meta.app)}</div>
    <h2>${meta.title}</h2>
    <p>${meta.desc}</p>
    <div class="perm-actions">
      <button class="perm-btn deny" data-perm="deny">不允许</button>
      <button class="perm-btn allow" data-perm="allow">允许</button>
    </div>
    <div class="perm-note">${icon("shield")}<span>系统权限 · 可随时在设置中修改</span></div>
  </div>`;
  root.appendChild(wrap);

  let resolveFn = null;
  const promise = new Promise((resolve) => {
    resolveFn = resolve;
  });

  const close = (allow) => {
    commit((s) => {
      if (!s.permissions) s.permissions = {};
      s.permissions[name] = allow;
    });
    wrap.classList.add("is-closing");
    setTimeout(() => wrap.remove(), 220);
    activeDialog = null;
    resolveFn(allow);
  };

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-perm]");
    if (!btn) return;
    close(btn.dataset.perm === "allow");
  });

  activeDialog = { name, promise };
  return promise;
}

export function ensurePermission(name) {
  return askPermission(name);
}

export function ensureNotificationPermission() {
  return askPermission("notify");
}

export function resetPermissions() {
  commit((s) => {
    s.permissions = { notify: null, camera: null, mic: null, photos: null };
  });
}
