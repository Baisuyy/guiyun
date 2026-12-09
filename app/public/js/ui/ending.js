import { ENDINGS } from "../data/endings.js";
import { commit } from "../core/store.js";
import { cloudLog } from "../core/cloud.js";
import { el } from "../core/util.js";

let current = null;

export function showEnding(id) {
  const ending = ENDINGS[id];
  if (!ending) return null;

  cloudLog("ending", { id });

  commit((s) => {
    s.endings[id] = true;
    s.flags[`ending_${id}`] = true;
  });

  current?.remove();
  const overlay = el(`<div class="ending-overlay">
    <div class="ending-card tone-${ending.tone}">
      <div class="ending-no">${ending.no}</div>
      <h1 class="ending-title">${ending.title}</h1>
      <div class="ending-tag">${ending.tag}</div>
      <div class="ending-lines">${ending.lines.map((line) => `<p>${line}</p>`).join("")}</div>
      <button class="ending-btn" data-ending-close>${ending.close || "返回桌面"}</button>
      <div class="ending-foot">万寿中学 · 虚构作品 · 请勿模仿</div>
    </div>
  </div>`);

  const root = document.getElementById("overlay-root") || document.body;
  root.appendChild(overlay);
  current = overlay;

  overlay.addEventListener("click", (e) => {
    if (e.target.closest("[data-ending-close]")) {
      overlay.classList.add("ending-closing");
      setTimeout(() => {
        overlay.remove();
        if (current === overlay) current = null;
      }, 260);
    }
  });

  return overlay;
}

export function closeEnding() {
  current?.remove();
  current = null;
}
