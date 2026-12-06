import { state, subscribe, commit } from "../core/store.js";
import { PHOTOS } from "../data/story.js";
import { icon } from "../ui/icons.js";
import { toast } from "../ui/toast.js";
import { requestPermission } from "../core/permissions.js";

let hostEl = null;
let unsub = null;
let viewer = null;
let lastSignature = "";

const ORDER = ["dorm", "campus", "corridor", "seal", "diary", "acceptance", "shot"];

function isUnlocked(photo) {
  if (!photo.lockedUntil) return true;
  if (photo.lockedUntil === "mail") return !!state.flags.readEmail;
  if (photo.lockedUntil === "msg") return !!state.photosUnlocked.dorm;
  if (photo.lockedUntil === "chapter2") return !!state.flags.chapter2;
  if (photo.lockedUntil === "hiddenSite") return !!state.flags.hiddenSite;
  if (photo.lockedUntil === "archive") return !!state.flags.archiveDecrypted;
  return true;
}

function allPhotos() {
  const list = PHOTOS.slice();
  if (state.cameraShot?.src) {
    list.push({
      id: "shot",
      src: state.cameraShot.src,
      title: state.cameraShot.name || "IMG_20251122",
      date: state.cameraShot.date || "",
      location: "相机",
      album: "相机",
      note: "你刚才拍的。身后好像有个人。"
    });
  }
  return list;
}

function unlockedPhotos() {
  return allPhotos().filter(isUnlocked).sort(
    (a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)
  );
}

function signature() {
  return unlockedPhotos()
    .map((p) => `${p.id}:${state.photosSeen[p.id] ? 1 : 0}`)
    .join("|");
}

function gridHTML() {
  const photos = unlockedPhotos();
  const thumbnails = photos
    .map((p) => {
      const isNew = !state.photosSeen[p.id] && (p.id === "seal" || p.id === "dorm");
      return `<button class="photo-thumb" data-photo-id="${p.id}" aria-label="${p.title}">
        <img src="${p.src}" alt="" loading="lazy">
        ${isNew ? '<span class="thumb-new"></span>' : ""}
      </button>`;
    })
    .join("");

  return `<div class="app photos-app">
    <header class="app-header">
      <h1>相册</h1>
      <div class="spacer"></div>
      <button class="header-btn" data-act="search" aria-label="搜索">${icon("search")}</button>
    </header>
    <div class="photo-toolbar">
      <span>全部照片</span>
      <span>${photos.length} 张</span>
    </div>
    <div class="app-body">
      ${
        photos.length
          ? `<div class="photo-grid">${thumbnails}</div>`
          : '<div class="photo-empty">相册里还没有照片。</div>'
      }
    </div>
  </div>`;
}

function render() {
  if (!hostEl) return;
  hostEl.innerHTML = gridHTML();
  lastSignature = signature();
}

function closeViewer() {
  if (viewer) {
    viewer.remove();
    viewer = null;
  }
}

function openViewer(photoId) {
  const photo = allPhotos().find((p) => p.id === photoId);
  if (!photo || !isUnlocked(photo)) return;

  closeViewer();
  commit((s) => {
    s.photosSeen[photoId] = true;
  });

  const root = document.getElementById("overlay-root");
  if (!root) return;

  const el = document.createElement("div");
  el.className = "photo-viewer";
  if (["seal", "dorm", "diary", "acceptance"].includes(photoId)) el.classList.add("archive-photo");
  el.innerHTML = `<div class="pv-top">
      <button class="pv-close" data-pv="close" aria-label="关闭">${icon("close")}</button>
      <div class="pv-title">${photo.title}</div>
      <button class="pv-more" data-pv="more" aria-label="更多">${icon("more")}</button>
    </div>
    <div class="pv-stage"><img src="${photo.src}" alt=""></div>
    <div class="pv-meta">
      <div class="pv-meta-title">${photo.title}</div>
      <div class="pv-meta-sub">${photo.date}${photo.location ? ` · ${photo.location}` : ""}<br>${photo.note || ""}</div>
      <div class="pv-actions">
        <button class="pv-action" data-pv="share">${icon("share")}分享</button>
        <button class="pv-action" data-pv="info">${icon("info")}信息</button>
        <button class="pv-action" data-pv="delete">${icon("trash")}删除</button>
      </div>
    </div>`;

  root.appendChild(el);
  viewer = el;

  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pv]");
    if (!btn) return;
    const act = btn.dataset.pv;
    if (act === "close") closeViewer();
    if (act === "share") toast("无法分享：没有可用的应用");
    if (act === "info") toast(`${photo.title}\n${photo.date}`);
    if (act === "delete") {
      toast("无法删除：文件处于只读状态");
    }
    if (act === "more") {
      toast(photo.location === "位置信息已清除" ? "该图片的位置信息已被清除" : photo.note || "暂无更多信息");
    }
  });
}

export const photosApp = {
  id: "photos",
  name: "相册",
  theme: "dark",
  mount(host, params = {}) {
    hostEl = host;
    render();
    if (state.permissions?.photos == null) {
      setTimeout(() => requestPermission("photos"), 320);
    }
    if (params.photoId) {
      setTimeout(() => openViewer(params.photoId), 80);
    }

    const onClick = (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        if (act.dataset.act === "search") toast("搜索照片");
        return;
      }
      const thumb = e.target.closest("[data-photo-id]");
      if (thumb) {
        openViewer(thumb.dataset.photoId);
      }
    };

    host.addEventListener("click", onClick);

    unsub = subscribe(() => {
      const sig = signature();
      if (sig !== lastSignature) {
        render();
      }
    });

    if (params.photoId) {
      setTimeout(() => openViewer(params.photoId), 120);
    }

    return () => {
      host.removeEventListener("click", onClick);
      if (unsub) unsub();
      unsub = null;
      closeViewer();
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.photoId) openViewer(params.photoId);
  }
};
