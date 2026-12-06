import { state, commit } from "../core/store.js";
import { closeApp, openApp } from "../core/router.js";
import { icon } from "../ui/icons.js";
import { toast } from "../ui/toast.js";
import { formatClock, formatDateFull } from "../core/util.js";
import { isGranted, requestPermission } from "../core/permissions.js";

let hostEl = null;
let stream = null;
let shot = null;
let busy = false;

function stopStream() {
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
}

function shotName() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `IMG_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(
    d.getHours()
  )}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function paintGhost(canvas, w, h) {
  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.filter = "blur(1.2px)";
  ctx.fillStyle = "#050607";
  const cx = w * 0.71;
  const base = h * 0.94;
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.43, w * 0.045, h * 0.035, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.075, base);
  ctx.quadraticCurveTo(cx - w * 0.09, h * 0.5, cx, h * 0.47);
  ctx.quadraticCurveTo(cx + w * 0.09, h * 0.5, cx + w * 0.075, base);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#000";
  for (let i = 0; i < 900; i += 1) {
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
  }
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = `${Math.round(w * 0.026)}px monospace`;
  ctx.textAlign = "right";
  ctx.fillText(`${formatDateFull(state.t)} ${formatClock(state.t)}`, w - 14, h - 16);
  ctx.restore();
}

function captureVideo(video) {
  const w = video.videoWidth || 720;
  const h = video.videoHeight || 1280;
  const scale = Math.min(1, 900 / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = (image.data[i] + image.data[i + 1] + image.data[i + 2]) / 3;
    image.data[i] = v * 0.86;
    image.data[i + 1] = v * 0.9;
    image.data[i + 2] = v * 0.98;
  }
  ctx.putImageData(image, 0, 0);
  paintGhost(canvas, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.78);
}

function imageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 900 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < data.data.length; i += 4) {
          const v = (data.data[i] + data.data[i + 1] + data.data[i + 2]) / 3;
          data.data[i] = v * 0.86;
          data.data[i + 1] = v * 0.9;
          data.data[i + 2] = v * 0.98;
        }
        ctx.putImageData(data, 0, 0);
        paintGhost(canvas, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function render() {
  if (!hostEl) return;
  const showShot = shot || state.cameraShot;

  hostEl.innerHTML = `<div class="camera-app">
    <div class="cam-top">
      <button class="cam-icon-btn" data-cam="close">${icon("close")}</button>
      <span class="cam-mode">${showShot ? "照片" : "拍摄"}</span>
      <button class="cam-icon-btn" data-cam="flash">${icon("flashlight")}</button>
    </div>
    <div class="cam-stage" id="cam-stage">
      ${
        showShot
          ? `<img class="cam-shot" src="${(showShot.src || showShot).replace(/"/g, "&quot;")}" alt="">`
          : `<video id="cam-video" playsinline muted></video>
             <div class="cam-grid"></div>
             <div class="cam-hint" id="cam-hint">轻触快门</div>`
      }
      <div class="cam-scan"></div>
    </div>
    <div class="cam-bottom">
      ${
        showShot
          ? `<button class="cam-text-btn" data-cam="retake">重拍</button>
             <button class="cam-text-btn" data-cam="save">${state.cameraShot ? "查看相册" : "保存"}</button>`
          : `<span class="cam-thumb-slot"></span>
             <button class="cam-shutter" data-cam="shoot" aria-label="拍摄"><span></span></button>
             <button class="cam-text-btn" data-cam="pick">相册</button>`
      }
    </div>
    <input id="cam-file" type="file" accept="image/*" capture="environment" hidden>
  </div>`;
}

function setHint(text) {
  const hint = hostEl?.querySelector("#cam-hint");
  if (hint) {
    hint.textContent = text;
    hint.classList.add("warn");
  }
}

async function startStream() {
  if (state.cameraShot || shot) return;
  const video = hostEl.querySelector("#cam-video");
  if (!video) return;
  if (!isGranted("camera")) {
    const ok = await requestPermission("camera");
    if (!ok) {
      setHint("未获得相机权限 · 可调用系统相机");
      return;
    }
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    setHint("相机不可用 · 可调用系统相机");
    return;
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });
    video.srcObject = stream;
    await video.play().catch(() => {});
    hostEl.querySelector("#cam-stage")?.classList.add("live");
  } catch (err) {
    commit((s) => {
      s.flags.cameraDenied = true;
    });
    setHint(err?.name === "NotAllowedError" ? "未获得相机权限" : "相机不可用");
  }
}

async function takePhoto() {
  if (busy) return;
  busy = true;
  const video = hostEl.querySelector("#cam-video");
  if (stream && video) {
    shot = captureVideo(video);
  } else {
    hostEl.querySelector("#cam-file")?.click();
    busy = false;
    return;
  }
  stopStream();
  busy = false;
  render();
  setTimeout(() => {
    toast("检测到 1 张人脸", 1800);
    hostEl?.querySelector(".camera-app")?.classList.add("cam-scared");
  }, 700);
}

function onAction(action) {
  if (action === "close") {
    closeApp();
    return;
  }
  if (action === "shoot") {
    takePhoto();
    return;
  }
  if (action === "pick") {
    hostEl.querySelector("#cam-file")?.click();
    return;
  }
  if (action === "retake") {
    shot = null;
    commit((s) => {
      s.cameraShot = null;
    });
    render();
    startStream();
    return;
  }
  if (action === "save") {
    if (state.cameraShot) {
      openApp("photos", { photoId: "shot" });
      return;
    }
    if (!shot) return;
    const saved = {
      src: shot,
      at: state.t,
      name: shotName(),
      date: `${formatDateFull(state.t)} ${formatClock(state.t)}`
    };
    commit((s) => {
      s.cameraShot = saved;
      s.flags.cameraShotTaken = true;
    });
    shot = null;
    toast("已保存到相册");
    render();
    return;
  }
}

export const cameraApp = {
  id: "camera",
  name: "相机",
  theme: "dark",
  mount(host) {
    hostEl = host;
    shot = null;
    render();

    const onClick = (e) => {
      const btn = e.target.closest("[data-cam]");
      if (!btn) return;
      onAction(btn.dataset.cam);
    };
    host.addEventListener("click", onClick);

    const onFile = async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        shot = await imageFromFile(file);
        render();
        setTimeout(() => {
          toast("检测到 1 张人脸", 1800);
          hostEl?.querySelector(".camera-app")?.classList.add("cam-scared");
        }, 700);
      } catch {
        toast("照片读取失败");
      }
    };
    host.addEventListener("change", onFile);
    startStream();

    return () => {
      stopStream();
      host.removeEventListener("click", onClick);
      host.removeEventListener("change", onFile);
    };
  }
};
