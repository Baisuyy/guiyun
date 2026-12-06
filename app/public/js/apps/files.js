import { state, commit, subscribe } from "../core/store.js";
import { openApp } from "../core/router.js";
import { icon } from "../ui/icons.js";
import { escapeHTML } from "../core/util.js";
import { toast } from "../ui/toast.js";
import { ensurePermission, askPermission } from "../core/permissions.js";
import { ZIP_FILES, ZIP_PASSWORD, ZIP_TEXTS, PHOTOS } from "../data/story.js";

let hostEl = null;
let unsub = null;
let view = { type: "root" };

const FOLDERS = [
  { id: "photos", name: "图片", sub: "相机与下载的图片", icon: "image", color: "pink" },
  { id: "recorder", name: "录音", sub: "本机录音与附件", icon: "mic", color: "red" },
  { id: "docs", name: "文档", sub: "0 个文件", icon: "notes", color: "blue" },
  { id: "download", name: "下载", sub: "来自邮件与浏览器", icon: "folder", color: "orange" }
];

function permissionOK() {
  return state.permissions?.photos === true;
}

function header(title, back = false) {
  if (back) {
    return `<div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">${escapeHTML(title)}</div>
    </div>`;
  }
  return `<header class="app-header">
    <h1>${escapeHTML(title)}</h1>
    <div class="spacer"></div>
    <button class="header-btn" data-act="more" aria-label="更多">${icon("more")}</button>
  </header>`;
}

function storageBar() {
  return `<div class="files-storage">
    <div class="files-storage-top"><b>内部存储</b><span>71.4 GB / 128 GB</span></div>
    <div class="files-storage-bar"><i style="width:24%"></i><i style="width:18%"></i><i style="width:12%"></i></div>
    <div class="files-storage-foot"><span>应用</span><span>照片</span><span>系统</span><span>其他</span></div>
  </div>`;
}

function zipRow() {
  if (!state.flags.readEmail) {
    return `<div class="files-empty-row">下载文件夹是空的。</div>`;
  }
  const done = !!state.flags.zipUnlocked;
  return `<button class="file-row" data-file="zip">
    <span class="file-icon zip">${icon("zip")}</span>
    <span class="file-main">
      <span class="file-name">407_资料.zip</span>
      <span class="file-meta">ZIP · 18.6 MB · ${done ? "已解压" : "已加密"}</span>
    </span>
    <span class="file-state">${done ? "查看" : icon("lock")}</span>
  </button>`;
}

function renderRoot() {
  const denied = state.permissions?.photos === false;
  const rows = FOLDERS.map(
    (f) => `<button class="file-row" data-folder="${f.id}">
      <span class="file-icon folder ${f.color}">${icon(f.icon)}</span>
      <span class="file-main">
        <span class="file-name">${f.name}</span>
        <span class="file-meta">${f.sub}</span>
      </span>
      <span class="setting-chevron">${icon("chevronRight")}</span>
    </button>`
  ).join("");

  return `<div class="app files-app">
    ${header("文件管理")}
    <div class="app-body">
      ${
        denied
          ? `<div class="files-warning">
              未获得文件访问权限，部分内容不可见。
              <button data-act="askPhotos">重新授权</button>
            </div>`
          : ""
      }
      ${storageBar()}
      <div class="files-section-title">最近</div>
      <div class="files-group">${zipRow()}</div>
      <div class="files-section-title">分类</div>
      <div class="files-group">${rows}</div>
      <div class="files-note">此设备上的文件仅保存在本地。<br>解压后的资料不会被上传。</div>
    </div>
  </div>`;
}

function renderZip() {
  if (!state.flags.readEmail) {
    return `<div class="app files-app">
      ${header("下载", true)}
      <div class="app-body"><div class="empty-state">文件不存在或已被删除。</div></div>
    </div>`;
  }

  if (!permissionOK()) {
    return `<div class="app files-app">
      ${header("407_资料.zip", true)}
      <div class="app-body">
        <div class="file-perm-card">
          <div class="file-perm-icon">${icon("shield")}</div>
          <h2>需要文件访问权限</h2>
          <p>系统未允许「文件管理」读取本机文件，因此无法解压这个压缩包。</p>
          <button class="file-primary-btn" data-act="askPhotos">允许访问</button>
        </div>
      </div>
    </div>`;
  }

  if (!state.flags.zipUnlocked) {
    return `<div class="app files-app">
      ${header("407_资料.zip", true)}
      <div class="app-body">
        <div class="file-lock-card">
          <div class="file-lock-icon">${icon("lock")}</div>
          <h2>此压缩包已加密</h2>
          <p class="file-lock-hint">密码提示：十二月的那个星期五</p>
          <input class="file-pass-input" id="zip-pass" inputmode="numeric" autocomplete="off" placeholder="输入密码">
          <button class="file-primary-btn" data-act="unlockZip">解压</button>
          <div class="file-lock-error" id="zip-error"></div>
          <div class="file-lock-foot">来源：旧校友 · 2015级</div>
        </div>
      </div>
    </div>`;
  }

  const rows = ZIP_FILES.map((f) => {
    const target =
      f.type === "photo" ? ` data-file="acceptance"` : f.type === "floorplan" ? ` data-file="floorplan"` : ` data-file="text" data-name="${escapeHTML(f.name)}"`;
    return `<button class="file-row"${target}>
      <span class="file-icon ${f.type}">${icon(
        f.type === "photo" ? "image" : f.type === "floorplan" ? "map" : "file"
      )}</span>
      <span class="file-main">
        <span class="file-name">${escapeHTML(f.name)}</span>
        <span class="file-meta">${escapeHTML(f.meta)} · ${escapeHTML(f.size)}</span>
      </span>
      <span class="setting-chevron">${icon("chevronRight")}</span>
    </button>`;
  }).join("");

  return `<div class="app files-app">
    ${header("407_资料", true)}
    <div class="app-body">
      <div class="files-unlocked-note">${icon("unlock")}<span>已解压到 内部存储 / Documents / 407_资料</span></div>
      <div class="files-group">${rows}</div>
      <div class="files-note">压缩包内文件的最后修改时间均为 2015年12月19日。</div>
    </div>
  </div>`;
}

function renderText(name) {
  const body = ZIP_TEXTS[name] || "（文件内容无法显示）";
  return `<div class="app files-app">
    ${header(name, true)}
    <div class="app-body">
      <div class="file-text-view">${escapeHTML(body)}</div>
    </div>
  </div>`;
}

function floorplanSVG() {
  return `<svg class="floorplan-svg" viewBox="0 0 340 230" role="img" aria-label="3号楼四层平面图">
    <rect x="26" y="34" width="288" height="42" rx="3" class="fp-room" />
    <rect x="26" y="154" width="288" height="42" rx="3" class="fp-room" />
    <rect x="26" y="80" width="288" height="70" rx="3" class="fp-corridor" />
    <g class="fp-labels">
      <text x="44" y="60">401</text><text x="94" y="60">402</text>
      <text x="144" y="60">403</text><text x="194" y="60">404</text>
      <text x="244" y="60">405</text><text x="286" y="60">406</text>
      <text x="44" y="180">407</text><text x="94" y="180">408</text>
      <text x="144" y="180">409</text><text x="194" y="180">410</text>
      <text x="244" y="180">411</text><text x="286" y="180">412</text>
    </g>
    <rect x="26" y="80" width="76" height="70" rx="3" class="fp-danger" />
    <text x="38" y="112" class="fp-danger-label">杂物间</text>
    <text x="38" y="126" class="fp-danger-sub">（原器材室）</text>
    <text x="130" y="120" class="fp-corridor-label">四层走廊</text>
    <path d="M314 86h18v28h-18" class="fp-stair" />
    <text x="299" y="132" class="fp-small">西侧安全出口</text>
    <text x="299" y="144" class="fp-small fp-red">停电后由外锁闭</text>
    <circle cx="312" cy="100" r="3.4" class="fp-dot" />
  </svg>`;
}

function renderFloorplan() {
  return `<div class="app files-app">
    ${header("四层平面图.svg", true)}
    <div class="app-body">
      <div class="floorplan-wrap">${floorplanSVG()}</div>
      <div class="files-note" style="text-align:left;padding:14px 18px;">
        图纸标注：四层西侧安全出口，2015年12月18日 23:10 由外锁闭。<br>
        杂物间（原器材室）位于走廊最西端，无窗，单扇铁门。
      </div>
    </div>
  </div>`;
}

function render() {
  if (!hostEl) return;
  let body = "";
  if (view.type === "zip") body = renderZip();
  else if (view.type === "text") body = renderText(view.name);
  else if (view.type === "floorplan") body = renderFloorplan();
  else body = renderRoot();
  hostEl.innerHTML = body;
}

function openZip() {
  view = { type: "zip" };
  render();
  if (!state.flags.zipUnlocked) {
    setTimeout(() => hostEl?.querySelector("#zip-pass")?.focus(), 120);
  }
}

function unlockZip() {
  const input = hostEl?.querySelector("#zip-pass");
  const value = (input?.value || "").trim().replace(/\s/g, "");
  const ok = value === ZIP_PASSWORD || value === "20151218" || value === "2015.12.18" || value === "2015-12-18";
  if (!ok) {
    const err = hostEl?.querySelector("#zip-error");
    if (err) err.textContent = "密码错误。提示：十二月的那个星期五。";
    input?.classList.add("shake");
    setTimeout(() => input?.classList.remove("shake"), 420);
    return;
  }
  commit((s) => {
    s.flags.zipUnlocked = true;
    s.flags.zipUnlockedAt = s.t;
  });
  toast("已解压 4 个文件");
  render();
}

function onAct(act) {
  if (act === "back") {
    view = { type: "root" };
    render();
    return;
  }
  if (act === "unlockZip") {
    unlockZip();
    return;
  }
  if (act === "askPhotos") {
    askPermission("photos", { force: true }).then((ok) => {
      render();
      toast(ok ? "已允许文件访问" : "权限被拒绝");
    });
    return;
  }
  if (act === "more") {
    toast("文件管理 · 内部存储");
  }
}

function onRow(el) {
  const folder = el.dataset.folder;
  if (folder) {
    if (folder === "photos") openApp("photos");
    else if (folder === "recorder") openApp("recorder");
    else if (folder === "download") openZip();
    else toast("文件夹是空的");
    return;
  }

  const file = el.dataset.file;
  if (!file) return;

  if (file === "zip") {
    openZip();
    return;
  }
  if (!permissionOK()) {
    toast("需要文件访问权限");
    return;
  }
  if (file === "acceptance") {
    commit((s) => {
      s.flags.evidenceRead = true;
      s.photosUnlocked.acceptance = true;
    });
    const photo = PHOTOS.find((p) => p.id === "acceptance");
    openApp("photos", { photoId: photo ? "acceptance" : undefined });
    return;
  }
  if (file === "floorplan") {
    commit((s) => {
      s.flags.floorplanRead = true;
      s.flags.evidenceRead = true;
    });
    view = { type: "floorplan" };
    render();
    return;
  }
  if (file === "text") {
    const name = el.dataset.name || "";
    if (name.includes("删改前")) {
      commit((s) => {
        s.flags.evidenceRead = true;
      });
    }
    view = { type: "text", name };
    render();
  }
}

export const filesApp = {
  id: "files",
  name: "文件管理",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    view = { type: "root" };
    render();

    if (state.permissions?.photos == null) {
      setTimeout(() => {
        ensurePermission("photos").then(() => render());
      }, 280);
    }

    const onClick = (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        onAct(act.dataset.act);
        return;
      }
      const row = e.target.closest("[data-file],[data-folder]");
      if (row) onRow(row);
    };
    host.addEventListener("click", onClick);

    unsub = subscribe(() => {
      if (view.type === "root" || view.type === "zip") render();
    });

    if (params.fileId === "zip407") {
      setTimeout(() => {
        if (state.flags.readEmail) openZip();
        else toast("文件不存在");
      }, 100);
    }

    return () => {
      host.removeEventListener("click", onClick);
      if (unsub) unsub();
      unsub = null;
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.fileId === "zip407" && state.flags.readEmail) openZip();
  }
};
