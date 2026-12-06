import { state, emit, persist } from "./store.js";
import { META, START_T } from "../data/story.js";

const listeners = new Set();
let timer = null;
let last = 0;
let acc = 0;
let msPerMinute = 6000;

export function onMinute(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emitMinute() {
  listeners.forEach((fn) => {
    try {
      fn(state.t);
    } catch (err) {
      console.error(err);
    }
  });
}

function tick() {
  const now = performance.now();
  const dt = now - last;
  last = now;
  if (document.hidden) return;

  acc += dt;
  let advanced = 0;
  while (acc >= msPerMinute) {
    acc -= msPerMinute;
    advanced += 1;
  }
  if (!advanced) return;

  state.t += advanced;
  const elapsed = Math.max(0, state.t - START_T);
  state.battery = Math.max(18, META.batteryStart - Math.floor(elapsed / 30));
  emit();
  persist();
  emitMinute();
}

export function startClock() {
  if (timer) return;
  last = performance.now();
  acc = 0;
  timer = setInterval(tick, 1000);
  document.addEventListener("visibilitychange", () => {
    last = performance.now();
    acc = 0;
  });
}

export function jumpTo(target) {
  if (!Number.isFinite(target) || target <= state.t) return false;
  state.t = Math.round(target);
  const elapsed = Math.max(0, state.t - START_T);
  state.battery = Math.max(18, META.batteryStart - Math.floor(elapsed / 30));
  emit();
  persist();
  emitMinute();
  return true;
}

export function advanceMinutes(minutes) {
  return jumpTo(state.t + minutes);
}

export function setClockSpeed(ms) {
  msPerMinute = Math.max(1000, ms);
}

export function currentMsPerMinute() {
  return msPerMinute;
}
