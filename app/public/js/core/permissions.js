import { state, commit } from "./store.js";
import { escapeHTML } from "./util.js";
import { toast } from "../ui/toast.js";

const PERMISSIONS = {
  notifications: {
    name: "通知",
    icon: "系统通知",
    title: "允许「万寿中学」向您发送通知吗？",
    body: "用于接收邮件、短信、来电和系统警报。拒绝后，你可能会错过一些消息。",
    allow: "允许",
    once: "",
    deny: "不允许"
  },
  camera: {
    name: "相机",
    icon: "相机",
    title: "允许「万寿中学」拍摄照片和录制视频吗？",
    body: "用于拍摄寝室、走廊和四楼现场。照片只保存在本机。",
    allow: "使用应用时允许",
    once: "仅此次允许",
    deny: "不允许"
  },
  microphone: {
    name: "麦克风",
    icon: "录音机",
    title: "允许「万寿中学」录制音频吗？",
    body: "用于录制环境声与语音备忘。录音文件只保存在本机。",
    allow: "使用应用时允许",
    once: "仅此次允许",
    deny: "不允许"
  },
  photos: {
    name: "照片和视频",
    icon: "相册",
    title: "允许「万寿中学」访问您的照片和视频吗？",
    body: "用于读取邮件附件、保存现场照片和查看相册。",
    allow: "允许访问全部",
    once: "仅选择照片",
    deny: "不允许"
  }
};

let chain = Promise.resolve();

export function permissionValue(name) {
  return state.permissions?.[name] || null;
}

export function isGranted(name) {
  return permissionValue(name) === "granted";
}

export function permissionLabel(name) {
  const value = permissionValue(name);
  if (value === "granted") return "已允许";
  if (value === "denied") return "已拒绝";
  return "未请求";
}

export function requestPermission(name, { force = false } = {}) {
  const meta = PERMISSIONS[name];
  if (!meta) return Promise.resolve(false);
  if (!force && isGranted(name)) return Promise.resolve(true);

  const run = () => showDialog(name, meta);
  chain = chain.then(run, run);
  return chain;
}

function showDialog(name, meta) {
  return new Promise((resolve) => {
    const root = document.getElementById("overlay-root") || document.body;
    const wrap = document.createElement("div");
    wrap.className = "perm-scrim";
    wrap.innerHTML = `<div class="perm-dialog" role="dialog" aria-modal="true" aria-label="${escapeHTML(
      meta.title
    )}">
      <div class="perm-app">
        <span class="perm-app-icon">万</span>
        <span class="perm-app-name">万寿中学</span>
      </div>
      <h2>${escapeHTML(meta.title)}</h2>
      <p>${escapeHTML(meta.body)}</p>
      <div class="perm-options">
        <button class="perm-option primary" data-perm="allow">
          <span>${escapeHTML(meta.allow)}</span>
          <small>允许后，应用可在需要时使用${escapeHTML(meta.name)}</small>
        </button>
        ${
          meta.once
            ? `<button class="perm-option" data-perm="once"><span>${escapeHTML(
                meta.once
              )}</span><small>仅本次打开应用时有效</small></button>`
            : ""
        }
        <button class="perm-option deny" data-perm="deny">${escapeHTML(meta.deny)}</button>
      </div>
      <div class="perm-foot">你可以随时在「设置 - 应用权限」中更改此权限。</div>
    </div>`;

    const close = (value) => {
      wrap.remove();
      if (value === "deny") {
        commit((s) => {
          s.permissions[name] = "denied";
        });
        toast(`未授予${meta.name}权限`);
        resolve(false);
        return;
      }
      commit((s) => {
        s.permissions[name] = "granted";
      });
      resolve(true);
    };

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-perm]");
      if (btn) {
        close(btn.dataset.perm);
      }
    });

    root.appendChild(wrap);
  });
}

export function resetPermissions() {
  commit((s) => {
    s.permissions = {
      notifications: null,
      camera: null,
      microphone: null,
      photos: null
    };
  });
}

export function permissionSummary() {
  return Object.keys(PERMISSIONS)
    .map((key) => ({ key, ...PERMISSIONS[key], value: permissionLabel(key) }))
    .filter((p) => p.name);
}
