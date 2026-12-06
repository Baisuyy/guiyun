export const pad2 = (n) => String(n).padStart(2, "0");

export const BASE_DATE = new Date(2025, 10, 21);

export function dateFor(t) {
  const d = new Date(BASE_DATE.getTime());
  d.setDate(d.getDate() + Math.floor(t / 1440));
  return d;
}

export function formatClock(t) {
  const m = ((Math.floor(t) % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
}

export function formatDateCN(t) {
  const d = dateFor(t);
  const week = "日一二三四五六"[d.getDay()];
  return `${d.getMonth() + 1}月${d.getDate()}日 周${week}`;
}

export function formatDateFull(t) {
  const d = dateFor(t);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export function formatDateISO(t) {
  const d = dateFor(t);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function dayOffset(t) {
  return Math.floor(t / 1440);
}

export function dateKey(t) {
  return formatDateISO(t);
}

export function chatDateLabel(t, now = t) {
  const off = dayOffset(t) - dayOffset(now);
  if (off === 0) return "今天";
  if (off === -1) return "昨天";
  const d = dateFor(t);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

export function timeAgoLabel(t, now) {
  const diff = now - t;
  if (diff < 1) return "现在";
  if (diff < 3) return "刚刚";
  if (dayOffset(t) === dayOffset(now)) return formatClock(t);
  return `${dateFor(t).getMonth() + 1}月${dateFor(t).getDate()}日`;
}

export function escapeHTML(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function linkify(text) {
  const escaped = escapeHTML(text);
  return escaped.replace(
    /(https?:\/\/[^\s<]+)/g,
    (url) => `<a href="#" data-open-url="${url}">${url}</a>`
  );
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function vibrate(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch {
    /* ignore */
  }
}

export function el(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}
