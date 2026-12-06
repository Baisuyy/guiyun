import { state, commit } from "../core/store.js";
import { RECORDINGS } from "../data/story.js";
import { icon } from "../ui/icons.js";
import { toast } from "../ui/toast.js";
import { startStatic, stopStatic, playKnock } from "../core/audio.js";
import { isGranted, requestPermission } from "../core/permissions.js";

let hostEl = null;
let currentId = null;
let playing = false;
let progress = 0;
let ticker = null;
let lastActive = -1;
let knocked = new Set();

function available() {
  return RECORDINGS.filter(
    (r) =>
      !r.lockedUntil ||
      (r.lockedUntil === "mail" && state.flags.readEmail) ||
      (r.lockedUntil === "chapter2" && state.flags.chapter2)
  );
}

function durationLabel(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function waveformHeights(count = 64) {
  return Array.from({ length: count }, (_, i) => {
    const v = Math.abs(Math.sin(i * 1.73) * 0.55 + Math.sin(i * 0.43) * 0.28);
    return Math.round(18 + v * 68 + ((i * 7) % 11));
  });
}

function renderList() {
  const recs = available();
  hostEl.innerHTML = `<div class="app rec-app">
    <header class="app-header">
      <h1>录音机</h1>
      <div class="spacer"></div>
      <button class="header-btn" data-act="record" aria-label="录音">${icon("mic")}</button>
    </header>
    <div class="app-body">
      <div class="rec-list">
        ${
          recs
            .map(
              (r) => `<button class="rec-row" data-rec="${r.id}">
                <span class="rec-wave-thumb">${waveformHeights(9)
                  .slice(0, 9)
                  .map((h) => `<i style="height:${Math.max(4, h * 0.42)}%"></i>`)
                  .join("")}</span>
                <span class="rec-main">
                  <span class="rec-title">${r.title}</span>
                  <span class="rec-meta">${r.date} · ${durationLabel(r.duration)} · ${r.source}</span>
                </span>
                <span class="rec-lock">${r.lockedUntil ? icon("lock") : ""}</span>
              </button>`
            )
            .join("") || '<div class="empty-state">没有录音文件。</div>'
        }
      </div>
    </div>
  </div>`;
  currentId = null;
}

function findRecording(id) {
  return RECORDINGS.find((r) => r.id === id);
}

function openPlayer(id) {
  const rec = findRecording(id);
  if (!rec) return;
  if (rec.lockedUntil === "mail" && !state.flags.readEmail) {
    toast("文件不可用");
    return;
  }
  if (rec.lockedUntil === "chapter2" && !state.flags.chapter2) {
    toast("文件不可用");
    return;
  }

  currentId = id;
  playing = false;
  progress = 0;
  lastActive = -1;
  knocked = new Set();

  hostEl.innerHTML = `<div class="app rec-app">
    <div class="rec-player">
      <div class="sub-header">
        <button class="header-btn back" data-act="back">${icon("back")}</button>
        <div class="sub-title">${rec.title}<span class="sub-subtitle">${rec.date}</span></div>
        <button class="header-btn" data-act="more" aria-label="更多">${icon("more")}</button>
      </div>
      <div class="rec-player-body">
        <div class="rec-big-wave" id="rec-wave">
          ${waveformHeights()
            .map((h) => `<i style="height:${h}%"></i>`)
            .join("")}
        </div>
        <div class="rec-time-row"><span id="rec-current">0:00</span><span>${durationLabel(
          rec.duration
        )}</span></div>
        <div class="rec-controls">
          <button class="rec-skip" data-act="back10" aria-label="后退十秒" style="font-size:11px;">−10s</button>
          <button class="rec-play" data-act="toggle" id="rec-toggle">${icon("play")}</button>
          <button class="rec-skip" data-act="forward10" aria-label="前进十秒" style="font-size:11px;">+10s</button>
        </div>
        <div class="transcript">
          <div class="transcript-label"><span>转写文本</span><span>自动生成</span></div>
          <div id="rec-transcript">
            ${rec.transcript
              .map(
                (line, i) => `<div class="transcript-line" data-line="${i}">
                  <span class="transcript-time">${durationLabel(line.at)}</span>
                  <span>${line.who ? `<span class="transcript-who">${line.who}：</span>` : ""}${line.text}</span>
                </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="rec-source">${
          rec.note || "本机录音文件。"
        }<br>转写由系统自动生成，可能存在误差。</div>
      </div>
    </div>
  </div>`;

  updatePlayback();
}

function stopTicker() {
  if (ticker) {
    clearInterval(ticker);
    ticker = null;
  }
  playing = false;
  stopStatic();
}

function updatePlayback() {
  const rec = findRecording(currentId);
  if (!rec || !hostEl) return;

  const wave = hostEl.querySelector("#rec-wave");
  const bars = wave?.querySelectorAll("i") || [];
  const ratio = progress / rec.duration;
  bars.forEach((bar, i) => {
    bar.classList.toggle("played", i / bars.length <= ratio);
  });

  const currentEl = hostEl.querySelector("#rec-current");
  if (currentEl) currentEl.textContent = durationLabel(Math.floor(progress));

  const toggle = hostEl.querySelector("#rec-toggle");
  if (toggle) toggle.innerHTML = icon(playing ? "pause" : "play");

  let active = -1;
  rec.transcript.forEach((line, i) => {
    if (progress >= line.at) active = i;
  });

  if (active !== lastActive) {
    lastActive = active;
    hostEl.querySelectorAll(".transcript-line").forEach((line, i) => {
      line.classList.toggle("active", i === active);
    });
    const activeEl = hostEl.querySelector(`[data-line="${active}"]`);
    activeEl?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

function toggle() {
  const rec = findRecording(currentId);
  if (!rec) return;

  if (playing) {
    stopTicker();
    updatePlayback();
    return;
  }

  if (progress >= rec.duration) progress = 0;
  playing = true;
  updatePlayback();
  if (currentId === "rec2015") {
    startStatic();
    if (!state.flags.rec2015Played) {
      commit((s) => {
        s.flags.rec2015Played = true;
      });
    }
  }

  ticker = setInterval(() => {
    if (!playing) return;
    progress = Math.min(rec.duration, progress + 0.2);

    if (currentId === "rec2015") {
      if (progress >= 21 && !knocked.has(21)) {
        knocked.add(21);
        playKnock();
      }
      if (progress >= 33 && !knocked.has(33)) {
        knocked.add(33);
        playKnock();
      }
    }

    updatePlayback();

    if (progress >= rec.duration) {
      stopTicker();
      updatePlayback();
    }
  }, 200);
}

function skip(seconds) {
  const rec = findRecording(currentId);
  if (!rec) return;
  progress = Math.max(0, Math.min(rec.duration, progress + seconds));
  updatePlayback();
}

function onAct(act) {
  if (act === "back") {
    stopTicker();
    renderList();
    return;
  }
  if (act === "toggle") return toggle();
  if (act === "back10") return skip(-10);
  if (act === "forward10") return skip(10);
  if (act === "more") {
    toast("文件信息：只读，无法导出");
    return;
  }
  if (act === "record") {
    if (!isGranted("microphone")) {
      requestPermission("microphone").then((ok) => {
        if (ok) toast("麦克风已开启 · 请按住红色按钮录音", 1800);
      });
      return;
    }
    toast("存储空间不足，无法开始录音");
  }
}

export const recorderApp = {
  id: "recorder",
  name: "录音机",
  theme: "dark",
  mount(host, params = {}) {
    hostEl = host;
    renderList();

    const onClick = (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        onAct(act.dataset.act);
        return;
      }
      const row = e.target.closest("[data-rec]");
      if (row) openPlayer(row.dataset.rec);
    };
    host.addEventListener("click", onClick);

    if (params.recordingId) {
      setTimeout(() => openPlayer(params.recordingId), 100);
    }

    return () => {
      stopTicker();
      host.removeEventListener("click", onClick);
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.recordingId) openPlayer(params.recordingId);
  }
};
