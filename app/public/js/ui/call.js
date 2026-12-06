import { state, commit } from "../core/store.js";
import { icon } from "./icons.js";
import {
  startRingback,
  stopRingback,
  startIncomingRing,
  stopIncomingRing,
  playCallEnd
} from "../core/audio.js";

let active = null;

export function isCallActive() {
  return !!active;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function formatDuration(seconds) {
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

function addCallLog(contact, type, duration) {
  commit((s) => {
    s.callLogs.unshift({
      id: `call-${Date.now()}`,
      contactId: contact.id,
      name: contact.name,
      phone: contact.phone,
      type,
      at: s.t,
      duration
    });
    s.callLogs = s.callLogs.slice(0, 60);
  });
}

function callActionsHTML(inCall) {
  if (!inCall) {
    return `<div class="call-action">
        <button class="call-btn decline" data-act="decline">${icon("phoneDown")}</button>
        <span>拒绝</span>
      </div>
      <div class="call-action">
        <button class="call-btn answer" data-act="answer">${icon("phoneUp")}</button>
        <span>接听</span>
      </div>`;
  }
  return `<div class="call-action">
      <button class="call-btn small" data-act="mute">${icon("mic")}</button>
      <span>静音</span>
    </div>
    <div class="call-action">
      <button class="call-btn decline" data-act="hangup">${icon("phoneDown")}</button>
      <span>挂断</span>
    </div>
    <div class="call-action">
      <button class="call-btn small" data-act="speaker">${icon("volume")}</button>
      <span>免提</span>
    </div>`;
}

function buildOverlay(contact, direction) {
  const root = document.getElementById("overlay-root");
  const wrap = document.createElement("div");
  wrap.className = "call-wrap";
  const isIncoming = direction === "incoming";
  wrap.innerHTML = `<div class="call-overlay">
    <div class="call-top">
      <div class="call-avatar${isIncoming ? " ringing" : ""}" style="--c1:${contact.color?.[0] || "#486581"};--c2:${contact.color?.[1] || "#2b3e50"}">${contact.avatar || contact.name.slice(-1)}</div>
      <div class="call-name">${contact.name}</div>
      <div class="call-state">${isIncoming ? "来电" : "正在呼叫…"}</div>
    </div>
    <div class="call-subtitles"></div>
    <div class="call-actions">
      ${callActionsHTML(!isIncoming)}
    </div>
    <div class="call-hint">${isIncoming ? "中国移动 · 移动电话" : "中国移动 · 移动电话"}</div>
  </div>`;
  root.appendChild(wrap);
  return {
    wrap,
    stateEl: wrap.querySelector(".call-state"),
    subsEl: wrap.querySelector(".call-subtitles")
  };
}

function setStateText(text) {
  if (active?.ui) active.ui.stateEl.textContent = text;
}

function addSubtitle(text) {
  if (!active?.ui) return;
  const div = document.createElement("div");
  div.className = "call-subtitle";
  div.textContent = text;
  active.ui.subsEl.appendChild(div);
  active.ui.subsEl.scrollTop = active.ui.subsEl.scrollHeight;
}

function schedule(fn, ms) {
  if (!active) return;
  const id = setTimeout(() => {
    active.timers = active.timers.filter((t) => t !== id);
    fn();
  }, ms);
  active.timers.push(id);
}

function startTimer() {
  if (!active) return;
  active.connectedAt = Date.now();
  active.interval = setInterval(() => {
    if (!active) return;
    const elapsed = Math.floor((Date.now() - active.connectedAt) / 1000);
    setStateText(`通话中 ${formatDuration(elapsed)}`);
  }, 500);
}

function cleanup() {
  if (!active) return;
  const { ui, interval, timers, contact, direction, answered, connectedAt, endedLogged } = active;
  timers.forEach((t) => clearTimeout(t));
  if (interval) clearInterval(interval);
  stopRingback();
  stopIncomingRing();
  playCallEnd();
  ui.wrap.remove();
  document.body.classList.remove("call-mode");

  const duration = connectedAt ? Math.max(0, Math.floor((Date.now() - connectedAt) / 1000)) : 0;
  if (!endedLogged) {
    if (direction === "incoming") {
      addCallLog(contact, answered ? "incoming" : "missed", duration);
    } else {
      addCallLog(contact, "outgoing", duration);
    }
  }

  const finished = active;
  active = null;
  if (
    finished.direction === "incoming" &&
    !finished.answered &&
    typeof finished.onDecline === "function"
  ) {
    try {
      finished.onDecline({ reason: finished.reason || "missed" });
    } catch (err) {
      console.error(err);
    }
  }
  if (typeof finished.onEnd === "function") {
    finished.onEnd({
      direction,
      answered,
      duration,
      contact,
      reason: finished.reason || "ended"
    });
  }
}

function finish(reason = "ended") {
  if (!active) return;
  active.reason = reason;
  cleanup();
}

function playLines(lines) {
  (lines || []).forEach(({ at, text }) => {
    schedule(() => {
      addSubtitle(text);
      if (/你身后是谁|通话中断/.test(text)) {
        const wrap = active?.ui?.wrap;
        const screen = document.getElementById("screen");
        screen?.classList.add("screen-glitch");
        wrap?.classList.add("is-glitched");
        setTimeout(() => {
          screen?.classList.remove("screen-glitch");
          wrap?.classList.remove("is-glitched");
        }, 1100);
      }
    }, at || 0);
  });
}

export function startOutgoingCall(contact, script = {}) {
  if (active) return false;

  active = {
    contact,
    direction: "outgoing",
    script,
    answered: true,
    timers: [],
    interval: null,
    connectedAt: null,
    endedLogged: false,
    onEnd: null
  };

  active.ui = buildOverlay(contact, "outgoing");
  document.body.classList.add("call-mode");
  startRingback();

  active.ui.wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === "hangup") {
      finish("hangup");
    } else if (act === "mute") {
      btn.classList.toggle("on");
    } else if (act === "speaker") {
      btn.classList.toggle("on");
    }
  });

  const wait = script.connectAfter ?? 3000;
  schedule(() => {
    if (!active) return;
    stopRingback();

    if (script.busy) {
      setStateText(script.busyText || "您拨打的用户正在通话中。");
      schedule(() => finish("busy"), 2600);
      return;
    }

    if (script.lines && script.lines.length) {
      if (script.missed) {
        setStateText("已接通");
      } else {
        startTimer();
      }
      playLines(script.lines);
      const endAt =
        script.endAfter ??
        Math.max(...script.lines.map((l) => l.at || 0)) + 2600;
      schedule(() => finish("ended"), endAt);
    } else {
      setStateText("无人接听");
      schedule(() => finish("missed"), 2400);
    }
  }, wait);

  return true;
}

export function startIncomingCall(contact, script, callbacks = {}) {
  if (active) return false;

  active = {
    contact,
    direction: "incoming",
    script,
    answered: false,
    timers: [],
    interval: null,
    connectedAt: null,
    endedLogged: false,
    onEnd: callbacks.onEnd || null,
    onAnswer: callbacks.onAnswer || null,
    onDecline: callbacks.onDecline || null
  };

  active.ui = buildOverlay(contact, "incoming");
  document.body.classList.add("call-mode");
  startIncomingRing();
  if (state.settings.vibrate && navigator.vibrate) {
    try {
      navigator.vibrate([320, 240, 320, 240, 320]);
    } catch {
      /* ignore */
    }
  }

  const answer = () => {
    if (!active || active.answered) return;
    active.answered = true;
    stopIncomingRing();

    const wrap = active.ui.wrap;
    wrap.classList.add("in-call");
    wrap.querySelector(".call-avatar")?.classList.remove("ringing");
    const actions = wrap.querySelector(".call-actions");
    if (actions) actions.innerHTML = callActionsHTML(true);
    const hint = wrap.querySelector(".call-hint");
    if (hint) hint.textContent = "中国移动 · 通话中";
    const subs = wrap.querySelector(".call-subtitles");
    if (subs && !wrap.querySelector(".call-live")) {
      const live = document.createElement("div");
      live.className = "call-live";
      live.textContent = "实时字幕";
      subs.before(live);
    }

    startTimer();
    playLines(script.lines || []);
    if (typeof active.onAnswer === "function") active.onAnswer();
    const endAt =
      script.endAfter ??
      Math.max(...(script.lines || []).map((l) => l.at || 0)) + 2600;
    schedule(() => finish("ended"), endAt);
  };

  const decline = (reason = "declined") => {
    if (!active) return;
    stopIncomingRing();
    finish(reason);
  };

  active.ui.wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === "answer") answer();
    else if (act === "decline") decline("declined");
    else if (act === "hangup") finish("hangup");
    else if (act === "mute" || act === "speaker") btn.classList.toggle("on");
  });

  active.onDecline = callbacks.onDecline || null;

  schedule(() => {
    if (active && !active.answered) decline("missed");
  }, 26000);

  return true;
}

export function hangUp() {
  if (active) finish("hangup");
}
