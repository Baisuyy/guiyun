import { state, commit } from "../core/store.js";
import { openApp, back as routerBack } from "../core/router.js";
import { icon } from "../ui/icons.js";
import { toast } from "../ui/toast.js";
import { notify } from "../core/notify.js";
import { escapeHTML } from "../core/util.js";

const ARCHIVE_PASSWORD = "1218";

const FOLDERS = [
  { id: "Download", name: "Download", sub: "3 个项目 · 3.8 MB" },
  { id: "Documents", name: "Documents", sub: "5 个项目 · 1.2 MB" },
  { id: "Pictures", name: "Pictures", sub: "12 个项目 · 24.6 MB" },
  { id: "Recordings", name: "Recordings", sub: "2 个项目 · 3.1 MB" },
  { id: "Android", name: "Android", sub: "系统文件夹" }
];

const OTHER_FILES = [
  { name: "校园网认证说明.txt", size: "2.4 KB", date: "2025年11月20日 18:12" },
  { name: "IMG_20251114_2312.jpg", size: "1.4 MB", date: "2025年11月14日 23:12", photoId: "corridor" },
  { name: "宿舍安全承诺书.pdf", size: "186 KB", date: "2025年9月1日 09:20" }
];

const EXTRACTED = [
  {
    id: "readme",
    name: "readme.txt",
    size: "1.2 KB",
    date: "2015年12月18日 23:06",
    body: `如果你看到这个压缩包，说明我已经没能把它交出去。

里面是2015年体育馆加固工程的验收单原件扫描，还有一份学校删改前的情况说明。

柜子在3号楼四层最里面的杂物间。门锁2015年就坏了，一直没修，推开就行。

不要交给学校。不要一个人去。

——L.X.
2015.12.18 23:06`
  },
  {
    id: "notice",
    name: "情况说明_删改前.txt",
    size: "2.8 KB",
    date: "2015年12月19日 08:40",
    body: `关于我校学生林夏有关情况的说明
（删改前）

2015年12月18日23时06分，3号楼四层配电室发生故障，407寝室门锁损坏。
学生林夏于当晚离开寝室，前往四层杂物间取回个人物品。
12月19日06时20分，值班人员发现该生倒在杂物间内，已无生命体征。

经初步了解，该生近期曾多次向总务处反映体育馆加固工程材料问题。
现场发现一份《体育馆加固工程验收单》，签字日期早于验收会一天。

（以下为发布前删除内容）
建议暂不公开，等待内部处理。
四层将于2016年暑期封闭，相关物品由总务处统一清理。

万寿区实验中学办公室
2015年12月19日`
  },
  {
    id: "map",
    name: "四楼平面图.txt",
    size: "0.9 KB",
    date: "2015年12月18日 22:14",
    body: `3号楼 4层

401  402  403  404  405  406  407
                   |
楼梯 — 水房 — 配电室 — 杂物间（最里侧，无门牌）

备注：2016年改造后，杂物间门锁未更换。
锁舌已损坏，可徒手推开。值班室无钥匙。`
  },
  {
    id: "acceptance",
    name: "验收单_扫描件.jpg",
    size: "1.8 MB",
    date: "2015年12月17日 16:20",
    photoId: "acceptance"
  }
];

let hostEl = null;
let view = { type: "root" };
let password = "";
let attempts = 0;
let error = "";

function fileSizeLabel() {
  return "内部存储 · 已用 71.4 GB / 128 GB";
}

function archiveUnlocked() {
  return !!state.flags.archiveDecrypted;
}

function header(title, sub = false) {
  if (sub) {
    return `<div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">${escapeHTML(title)}</div>
      <button class="header-btn" data-act="more" aria-label="更多">${icon("more")}</button>
    </div>`;
  }
  return `<header class="app-header">
    <h1>文件管理</h1>
    <div class="spacer"></div>
    <button class="header-btn" data-act="search" aria-label="搜索">${icon("search")}</button>
    <button class="header-btn" data-act="more" aria-label="更多">${icon("more")}</button>
  </header>`;
}

function rootView() {
  const rows = FOLDERS.map(
    (f) => `<button class="file-row" data-folder="${f.id}">
      <span class="file-icon folder">${icon("files")}</span>
      <span class="file-main">
        <span class="file-name">${escapeHTML(f.name)}</span>
        <span class="file-sub">${escapeHTML(f.sub)}</span>
      </span>
      <span class="file-chevron">${icon("chevronRight")}</span>
    </button>`
  ).join("");

  return `${header("文件管理")}
  <div class="files-storage">
    <span class="files-storage-icon">${icon("storage")}</span>
    <span class="files-storage-main">
      <b>${fileSizeLabel()}</b>
      <span>可用 56.6 GB</span>
    </span>
  </div>
  <div class="files-section-label">内部存储</div>
  <div class="files-list">${rows}</div>
  <div class="files-note">最近文件：407_资料.zip（下载目录）</div>`;
}

function folderView(folder) {
  if (folder !== "Download") {
    return `${header(folder, true)}
    <div class="files-path">内部存储 / ${escapeHTML(folder)}</div>
    <div class="files-empty">此文件夹为空。</div>`;
  }

  const extractedRows = archiveUnlocked()
    ? `<div class="files-section-label">已解压 · 407_资料</div>
       <div class="files-list">${EXTRACTED.map(
         (f) => `<button class="file-row" data-extracted="${f.id}">
           <span class="file-icon ${f.photoId ? "photo" : "text"}">${icon(
             f.photoId ? "image" : "notes"
           )}</span>
           <span class="file-main">
             <span class="file-name">${escapeHTML(f.name)}</span>
             <span class="file-sub">${escapeHTML(f.size)} · ${escapeHTML(f.date)}</span>
           </span>
           <span class="file-chevron">${icon("chevronRight")}</span>
         </button>`
       ).join("")}</div>`
    : "";

  return `${header("Download", true)}
  <div class="files-path">内部存储 / Download</div>
  <div class="files-list">
    <button class="file-row archive-row" data-archive="1">
      <span class="file-icon zip">${icon("lock")}</span>
      <span class="file-main">
        <span class="file-name">407_资料.zip</span>
        <span class="file-sub">2.4 MB · 2015年12月18日 23:06${archiveUnlocked() ? " · 已解压" : " · 加密"}</span>
      </span>
      <span class="file-chevron">${archiveUnlocked() ? icon("check") : icon("chevronRight")}</span>
    </button>
    ${OTHER_FILES.map(
      (f) => `<button class="file-row" data-file="${escapeHTML(f.name)}"${
        f.photoId ? ` data-photo="${f.photoId}"` : ""
      }>
        <span class="file-icon ${f.photoId ? "photo" : "text"}">${icon(
          f.photoId ? "image" : "notes"
        )}</span>
        <span class="file-main">
          <span class="file-name">${escapeHTML(f.name)}</span>
          <span class="file-sub">${escapeHTML(f.size)} · ${escapeHTML(f.date)}</span>
        </span>
        <span class="file-chevron">${icon("chevronRight")}</span>
      </button>`
    ).join("")}
  </div>
  ${extractedRows}
  <div class="files-note">${
    archiveUnlocked()
      ? "压缩包已解压。原始文件仍保留在 Download 目录。"
      : "此压缩包已加密。需要密码才能查看其中的文件。"
  }</div>`;
}

function passwordView() {
  return `${header("解压文件", true)}
  <div class="zip-sheet">
    <div class="zip-head">
      <span class="file-icon zip big">${icon("lock")}</span>
      <div>
        <div class="zip-name">407_资料.zip</div>
        <div class="zip-meta">2.4 MB · 加密压缩包</div>
      </div>
    </div>
    <label class="zip-label" for="zip-password">输入密码</label>
    <input class="zip-input" id="zip-password" type="password" inputmode="numeric" autocomplete="off" maxlength="8" value="${escapeHTML(
      password
    )}" placeholder="····">
    ${error ? `<div class="zip-error">${escapeHTML(error)}</div>` : ""}
    <div class="zip-hint-row">
      <button class="zip-hint-btn" data-act="hint">密码提示</button>
      <span class="zip-attempts">${
        attempts >= 3 ? "提示：十二月的那天晚上，四位数。" : ""
      }</span>
    </div>
    <div class="zip-actions">
      <button class="zip-btn plain" data-act="cancel">取消</button>
      <button class="zip-btn primary" data-act="unzip">解压</button>
    </div>
  </div>
  <div class="files-note">压缩包来自旧手机备份。解压后会保留原始文件。</div>`;
}

function textView(fileId) {
  const file = EXTRACTED.find((f) => f.id === fileId);
  if (!file) {
    view = { type: "folder", folder: "Download" };
    return folderView("Download");
  }
  return `${header(file.name, true)}
  <div class="doc-viewer">
    <div class="doc-meta">${escapeHTML(file.size)} · ${escapeHTML(file.date)} · 只读</div>
    <pre class="doc-text">${escapeHTML(file.body)}</pre>
  </div>
  <div class="files-note">此文件已解压到 Download 目录。</div>`;
}

function render() {
  if (!hostEl) return;
  let body = "";
  if (view.type === "folder") body = folderView(view.folder);
  else if (view.type === "password") body = passwordView();
  else if (view.type === "text") body = textView(view.fileId);
  else body = rootView();

  hostEl.innerHTML = `<div class="app files-app">${body}</div>`;
  if (view.type === "password") {
    const input = hostEl.querySelector("#zip-password");
    input?.focus();
  }
}

function openArchive() {
  if (archiveUnlocked()) {
    toast("压缩包已解压");
    return;
  }
  password = "";
  error = "";
  attempts = 0;
  view = { type: "password" };
  render();
}

function tryUnzip() {
  if (password.trim() === ARCHIVE_PASSWORD) {
    commit((s) => {
      s.flags.archiveDecrypted = true;
      s.flags.archiveDecryptedAt = s.t;
    });
    attempts = 0;
    error = "";
    view = { type: "folder", folder: "Download" };
    render();
    notify({
      id: "file-archive",
      app: "files",
      appName: "文件管理",
      title: "解压完成",
      text: "407_资料.zip · 4 个文件",
      target: { app: "files", folder: "Download" },
      vibratePattern: [26, 46, 26]
    });
    toast("解压完成");
    return;
  }

  attempts += 1;
  error = attempts >= 3 ? "密码错误。提示：十二月的那天晚上，四位数。" : "密码错误";
  if (attempts >= 3) {
    password = "";
  }
  render();
}

function onAct(act) {
  if (act === "back") {
    if (view.type === "root") {
      routerBack();
      return;
    }
    if (view.type === "folder") {
      view = { type: "root" };
      render();
      return;
    }
    if (view.type === "text") {
      view = { type: "folder", folder: "Download" };
      render();
      return;
    }
    view = { type: "folder", folder: "Download" };
    render();
    return;
  }
  if (act === "hint") {
    toast(
      state.flags.oldBlog
        ? "最后一条博客停在 2015-12-18 23:58。"
        : "想想她离开的那天。",
      2600
    );
    return;
  }
  if (act === "cancel") {
    view = { type: "folder", folder: "Download" };
    render();
    return;
  }
  if (act === "unzip") {
    tryUnzip();
    return;
  }
  if (act === "search") {
    toast("搜索文件");
    return;
  }
  if (act === "more") {
    toast("文件管理 · 内部存储");
  }
}

export const filesApp = {
  id: "files",
  name: "文件管理",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    password = "";
    attempts = 0;
    error = "";
    view = params.folder
      ? { type: "folder", folder: params.folder }
      : { type: "root" };
    render();

    const onClick = (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        onAct(act.dataset.act);
        return;
      }
      const folder = e.target.closest("[data-folder]");
      if (folder) {
        view = { type: "folder", folder: folder.dataset.folder };
        render();
        return;
      }
      if (e.target.closest("[data-archive]")) {
        openArchive();
        return;
      }
      const extracted = e.target.closest("[data-extracted]");
      if (extracted) {
        const id = extracted.dataset.extracted;
        const file = EXTRACTED.find((f) => f.id === id);
        if (file?.photoId) {
          openApp("photos", { photoId: file.photoId });
          return;
        }
        view = { type: "text", fileId: id };
        render();
        return;
      }
      const photo = e.target.closest("[data-photo]");
      if (photo) {
        openApp("photos", { photoId: photo.dataset.photo });
        return;
      }
      const file = e.target.closest("[data-file]");
      if (file) toast("此文件无需解压");
    };

    const onInput = (e) => {
      if (e.target.id === "zip-password") {
        password = e.target.value;
      }
    };

    const onKey = (e) => {
      if (e.target.id === "zip-password" && e.key === "Enter") {
        e.preventDefault();
        tryUnzip();
      }
    };

    host.addEventListener("click", onClick);
    host.addEventListener("input", onInput);
    host.addEventListener("keydown", onKey);

    return () => {
      host.removeEventListener("click", onClick);
      host.removeEventListener("input", onInput);
      host.removeEventListener("keydown", onKey);
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.folder) {
      view = { type: "folder", folder: params.folder };
      render();
    }
  }
};
