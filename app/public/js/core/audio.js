import { state } from "./store.js";

let ctx = null;
let master = null;
let ringbackTimer = null;
let incomingTimer = null;
let staticNodes = null;

export function initAudio() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.3;
    master.connect(ctx.destination);
  } catch {
    ctx = null;
  }
}

function soundOn() {
  return !!ctx && !!state.settings.sound;
}

function tone(freq, duration = 0.12, gainValue = 0.14, type = "sine", when = 0, endFreq = null) {
  if (!soundOn()) return;
  const now = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function noiseBurst(duration = 0.2, gainValue = 0.05, lowpass = 900) {
  if (!soundOn()) return;
  const now = ctx.currentTime;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = lowpass;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainValue, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(now);
  src.stop(now + duration);
}

export function playNotification() {
  if (!soundOn()) return;
  tone(1046, 0.13, 0.1, "sine", 0);
  tone(1318, 0.2, 0.08, "sine", 0.14);
}

export function playSend() {
  if (!soundOn()) return;
  tone(720, 0.05, 0.05, "sine", 0);
  tone(960, 0.08, 0.04, "sine", 0.05);
}

export function playClick() {
  if (!soundOn()) return;
  tone(560, 0.03, 0.025, "sine", 0);
}

export function playKeyTone(digit) {
  if (!soundOn()) return;
  const map = {
    "1": [697, 1209],
    "2": [697, 1336],
    "3": [697, 1477],
    "4": [770, 1209],
    "5": [770, 1336],
    "6": [770, 1477],
    "7": [852, 1209],
    "8": [852, 1336],
    "9": [852, 1477],
    "0": [941, 1336],
    "*": [941, 1209],
    "#": [941, 1477]
  };
  const pair = map[digit];
  if (!pair) return;
  tone(pair[0], 0.075, 0.035, "sine", 0);
  tone(pair[1], 0.075, 0.03, "sine", 0);
}

export function startRingback() {
  if (!soundOn()) return;
  stopRingback();
  const ring = () => {
    tone(440, 0.8, 0.045, "sine", 0);
    tone(480, 0.8, 0.04, "sine", 0);
  };
  ring();
  ringbackTimer = setInterval(ring, 3600);
}

export function stopRingback() {
  if (ringbackTimer) {
    clearInterval(ringbackTimer);
    ringbackTimer = null;
  }
}

export function startIncomingRing() {
  if (!soundOn()) return;
  stopIncomingRing();
  let flip = false;
  const ring = () => {
    const base = flip ? 740 : 660;
    flip = !flip;
    tone(base, 0.32, 0.055, "sine", 0);
    tone(base * 1.25, 0.32, 0.04, "sine", 0.02);
  };
  ring();
  incomingTimer = setInterval(ring, 1600);
}

export function stopIncomingRing() {
  if (incomingTimer) {
    clearInterval(incomingTimer);
    incomingTimer = null;
  }
}

export function playCallEnd() {
  if (!soundOn()) return;
  tone(420, 0.16, 0.06, "sine", 0);
  tone(320, 0.24, 0.05, "sine", 0.18);
}

export function playKnock() {
  if (!soundOn()) return;
  tone(86, 0.16, 0.13, "sine", 0, 48);
  noiseBurst(0.12, 0.05, 500);
}

export function startStatic() {
  if (!soundOn() || staticNodes) return;
  const length = Math.floor(ctx.sampleRate * 2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.025 * white) / 1.025;
    data[i] = last * 2.4;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1100;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.4);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
  staticNodes = { src, gain };
}

export function stopStatic() {
  if (!staticNodes) return;
  const { src, gain } = staticNodes;
  try {
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    src.stop(ctx.currentTime + 0.3);
  } catch {
    /* ignore */
  }
  staticNodes = null;
}

export function stopAllAudio() {
  stopRingback();
  stopIncomingRing();
  stopStatic();
}
