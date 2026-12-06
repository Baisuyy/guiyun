export function confirmDialog({
  title,
  message,
  confirmText = "确定",
  cancelText = "取消",
  danger = false
} = {}) {
  return new Promise((resolve) => {
    const root = document.getElementById("overlay-root");
    if (!root) {
      resolve(false);
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "dialog-scrim";
    wrap.innerHTML = `<div class="dialog">
      <h3>${title}</h3>
      <p>${message}</p>
      <div class="dialog-actions">
        <button class="dialog-btn plain" data-dialog="cancel">${cancelText}</button>
        <button class="dialog-btn ${danger ? "danger" : ""}" data-dialog="ok">${confirmText}</button>
      </div>
    </div>`;

    const close = (value) => {
      wrap.remove();
      resolve(value);
    };

    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) {
        close(false);
        return;
      }
      const btn = e.target.closest("[data-dialog]");
      if (!btn) return;
      close(btn.dataset.dialog === "ok");
    });

    root.appendChild(wrap);
  });
}
