const GLYPHS = {
  phone: `<path d="M6.7 3.9c.4 0 .8.3 1 .7l1.3 3c.2.4.1.9-.2 1.2l-1 .9a12.2 12.2 0 0 0 5.6 5.6l.9-1c.3-.3.8-.4 1.2-.2l3 1.3c.4.2.7.6.7 1v2.3c0 .8-.7 1.4-1.5 1.3C9.9 19.2 4.8 14.1 4 6.7c-.1-.8.5-1.4 1.3-1.4z" fill="currentColor" stroke="none"/>`,
  messages: `<path d="M4.4 5.3h15.2v10.2h-8.1l-4.1 3.2v-3.2H4.4z" fill="currentColor" stroke="none"/><circle cx="8.6" cy="10.4" r="1" fill="#2f6fe4" stroke="none"/><circle cx="12" cy="10.4" r="1" fill="#2f6fe4" stroke="none"/><circle cx="15.4" cy="10.4" r="1" fill="#2f6fe4" stroke="none"/>`,
  mail: `<rect x="3.3" y="5.4" width="17.4" height="13.2" rx="2.2"/><path d="M3.9 7.1l8.1 5.8 8.1-5.8"/>`,
  browser: `<circle cx="12" cy="12" r="8.3"/><path d="M3.9 9.8h16.2M3.9 14.2h16.2"/><ellipse cx="12" cy="12" rx="3.5" ry="8.3"/>`,
  photos: `<rect x="3.4" y="4.8" width="17.2" height="14.4" rx="2.5"/><circle cx="8.1" cy="9.3" r="1.45"/><path d="M4.3 17.2l4.9-4.7 3.2 3 2.6-2.4 4.5 4.1"/>`,
  notes: `<path d="M6 3.8h9l4 4v12.4H6z"/><path d="M15 3.8v4h4M8.6 11.2h7M8.6 14.2h7M8.6 17.2h4.5"/>`,
  recorder: `<rect x="9.1" y="3.4" width="5.8" height="10.8" rx="2.9"/><path d="M6.5 11.3a5.5 5.5 0 0 0 11 0M12 16.8v3.4M8.8 20.2h6.4"/>`,
  settings: `<circle cx="12" cy="12" r="3.1"/><path d="M19.1 13.7l1.4 1-1.7 2.9-1.6-.7c-.6.5-1.3.9-2 1.1l-.3 1.7h-3.4l-.3-1.7c-.7-.2-1.4-.6-2-1.1l-1.6.7-1.7-2.9 1.4-1a7.8 7.8 0 0 1 0-2.4l-1.4-1 1.7-2.9 1.6.7c.6-.5 1.3-.9 2-1.1l.3-1.7h3.4l.3 1.7c.7.2 1.4.6 2 1.1l1.6-.7 1.7 2.9-1.4 1c.1.4.1.8.1 1.2s0 .8-.1 1.2z"/>`,
  weather: `<circle cx="8.8" cy="8.4" r="3.1"/><path d="M8.8 3.5v1.1M8.8 12.2v1.1M3.9 8.4h1.1M12.6 8.4h1.1M5.3 4.9l.8.8M11.5 11.1l.8.8M5.3 11.9l.8-.8M11.5 5.7l.8-.8"/><path d="M9.8 18.4h7.5a3 3 0 0 0 .2-6 4.1 4.1 0 0 0-7.8-.7 3.4 3.4 0 0 0 .1 6.7z"/>`,
  forum: `<path d="M12 3.6l4.3 5.1h-2.6l3.6 4.2h-3l2.7 3.4H7l2.7-3.4h-3l3.6-4.2H7.7z"/><path d="M12 16.3v4.1"/>`,
  camera: `<path d="M4 8.5h4l1.5-2h5L16 8.5h4v10H4z"/><circle cx="12" cy="13" r="3.2"/>`,
  files: `<path d="M3.4 7.1h6l1.7 1.9h9.5v9.5H3.4z"/><path d="M6.5 12.5h11M6.5 15.3h7"/>`,
  system: `<circle cx="12" cy="12" r="3.1"/><path d="M12 2.8v3M12 18.2v3M4.5 7.5l2.6 1.5M16.9 15l2.6 1.5M19.5 7.5l-2.6 1.5M7.1 15l-2.6 1.5"/>`
};

const SYSTEM = {
  back: `<path d="M15 5l-7 7 7 7"/>`,
  chevronRight: `<path d="M9 5l7 7-7 7"/>`,
  chevronDown: `<path d="M6 9l6 6 6-6"/>`,
  close: `<path d="M6 6l12 12M18 6L6 18"/>`,
  search: `<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`,
  more: `<circle cx="12" cy="5.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor" stroke="none"/>`,
  moreH: `<circle cx="5.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor" stroke="none"/>`,
  plus: `<path d="M12 5v14M5 12h14"/>`,
  send: `<path d="M4 11.6L20 4l-5.1 16-2.9-6.4L4 11.6z" fill="currentColor" stroke="none"/>`,
  image: `<rect x="3.5" y="4.8" width="17" height="14.4" rx="2.2"/><circle cx="8.2" cy="9.4" r="1.4"/><path d="M4.5 17l4.7-4.5 3.2 3 2.5-2.4 4.4 4"/>`,
  mic: `<rect x="9.1" y="3.4" width="5.8" height="10.8" rx="2.9"/><path d="M6.5 11.3a5.5 5.5 0 0 0 11 0M12 16.8v3.4M8.8 20.2h6.4"/>`,
  play: `<path d="M8 5.2l11 6.8-11 6.8z" fill="currentColor" stroke="none"/>`,
  pause: `<rect x="6.8" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.6" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>`,
  phoneDown: `<path d="M6.7 3.9c.4 0 .8.3 1 .7l1.3 3c.2.4.1.9-.2 1.2l-1 .9a12.2 12.2 0 0 0 5.6 5.6l.9-1c.3-.3.8-.4 1.2-.2l3 1.3c.4.2.7.6.7 1v2.3c0 .8-.7 1.4-1.5 1.3C9.9 19.2 4.8 14.1 4 6.7c-.1-.8.5-1.4 1.3-1.4z" fill="currentColor" stroke="none" transform="rotate(135 12 12)"/>`,
  phoneUp: `<path d="M6.7 3.9c.4 0 .8.3 1 .7l1.3 3c.2.4.1.9-.2 1.2l-1 .9a12.2 12.2 0 0 0 5.6 5.6l.9-1c.3-.3.8-.4 1.2-.2l3 1.3c.4.2.7.6.7 1v2.3c0 .8-.7 1.4-1.5 1.3C9.9 19.2 4.8 14.1 4 6.7c-.1-.8.5-1.4 1.3-1.4z" fill="currentColor" stroke="none"/>`,
  lock: `<rect x="5.5" y="10" width="13" height="10" rx="2.2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>`,
  wifi: `<path d="M3.8 9.2a12.6 12.6 0 0 1 16.4 0M6.6 12.5a8.4 8.4 0 0 1 10.8 0M9.4 15.7a4.1 4.1 0 0 1 5.2 0"/><circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/>`,
  bluetooth: `<path d="M8.2 7.3l7.4 9.4-3.7 3V4.3l3.7 3-7.4 9.4"/>`,
  data: `<path d="M4.5 9.5l7.5 7.5 7.5-7.5M4.5 14.5l7.5 7.5 7.5-7.5" transform="translate(0 -3)"/>`,
  flashlight: `<path d="M8.4 3.5h7.2v4l-1.5 2.2v10.8h-4.2V9.7L8.4 7.5z"/><path d="M10.3 10.5h3.4"/>`,
  sun: `<circle cx="12" cy="12" r="3.6"/><path d="M12 3v1.8M12 19.2V21M3 12h1.8M19.2 12H21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M5.6 18.4l1.3-1.3M17.1 6.9l1.3-1.3"/>`,
  home: `<path d="M4 10.5L12 4l8 6.5V20H4z"/><path d="M9.5 20v-5.5h5V20"/>`,
  refresh: `<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5V9h-4.5"/>`,
  tab: `<rect x="4.5" y="4.5" width="15" height="15" rx="2.5"/><path d="M8.5 4.5v4h6v-4"/>`,
  trash: `<path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 12.5h9L17.5 7M10 10.5v5M14 10.5v5"/>`,
  share: `<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="M8.8 10.8l6.4-4M8.8 13.2l6.4 4"/>`,
  info: `<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>`,
  camera: `<path d="M4 8.5h4l1.5-2h5L16 8.5h4v10H4z"/><circle cx="12" cy="13" r="3.2"/>`,
  volume: `<path d="M5 9.5h3l4-3.5v12l-4-3.5H5z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`,
  arrowUp: `<path d="M12 19V5M6 11l6-6 6 6"/>`,
  check: `<path d="M5 12.5l4.5 4.5L19 7"/>`,
  battery: `<rect x="3" y="7.2" width="16.4" height="9.6" rx="2"/><path d="M21.2 10v4"/><rect x="5" y="9.2" width="10.4" height="5.6" rx="1" fill="currentColor" stroke="none"/>`,
  storage: `<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M7.5 10h9M7.5 14h5.5"/><circle cx="16.5" cy="14" r="0.8" fill="currentColor" stroke="none"/>`,
  clock: `<circle cx="12" cy="12" r="8.4"/><path d="M12 7.2v5.2l3.3 1.9"/>`,
  cloud: `<path d="M7.6 18.2h8.8a3.5 3.5 0 0 0 .2-7 5 5 0 0 0-9.6-.9 3.6 3.6 0 0 0 .6 7.9z"/><path d="M12 10.8v4M10.2 12.8L12 11l1.8 1.8"/>`,
  shield: `<path d="M12 3l7 2.8v6.1c0 4.4-3 7.3-7 9.1-4-1.8-7-4.7-7-9.1V5.8z"/><path d="M9 12l2 2 4-4"/>`,
  folder: `<path d="M3.4 6.8h6l1.8 2h9.4v10.2H3.4z"/>`,
  file: `<path d="M6 3.8h8.2L18 7.7v12.5H6z"/><path d="M14.2 3.8v3.9H18"/>`,
  zip: `<path d="M6 3.8h12v16.4H6z"/><path d="M10 3.8h4v2.6h-4zM10 6.4h4v2.2h-4zM10 8.6h4v2.2h-4z"/><path d="M11 10.8h2v2.8h-2z"/>`,
  map: `<path d="M3.5 6.5l5-2 7 2 5-2v13l-5 2-7-2-5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/>`,
  unlock: `<rect x="5.5" y="10" width="13" height="10" rx="2.2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 6.8-1.2"/>`,
  globe: `<circle cx="12" cy="12" r="8.4"/><path d="M3.8 9.8h16.4M3.8 14.2h16.4"/><ellipse cx="12" cy="12" rx="3.5" ry="8.4"/>`,
  moon: `<path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.5 8.5 0 1 0 10.6 10.6z"/>`,
  airplane: `<path d="M12 3.2c.6 0 1 .5 1 1.1v4.1l7 4.1v2l-7-2v4.2l2.4 1.8v1.7L12 19.6l-3.4.6v-1.7L11 16.7v-4.2l-7 2v-2l7-4.1V4.3c0-.6.4-1.1 1-1.1z"/>`
};

export const APP_META = {
  phone: {
    id: "phone",
    name: "电话",
    colors: ["#3ecf75", "#159447"],
    glyph: "phone"
  },
  messages: {
    id: "messages",
    name: "信息",
    colors: ["#58a6ff", "#2c6fe0"],
    glyph: "messages"
  },
  browser: {
    id: "browser",
    name: "浏览器",
    colors: ["#49a5e6", "#1b64c4"],
    glyph: "browser"
  },
  mail: {
    id: "mail",
    name: "邮件",
    colors: ["#6279e8", "#3144b5"],
    glyph: "mail"
  },
  photos: {
    id: "photos",
    name: "相册",
    colors: ["#ef7c95", "#b23f7d"],
    glyph: "photos"
  },
  camera: {
    id: "camera",
    name: "相机",
    colors: ["#64707f", "#303a46"],
    glyph: "camera"
  },
  notes: {
    id: "notes",
    name: "备忘录",
    colors: ["#f2c14e", "#d19a1c"],
    glyph: "notes"
  },
  recorder: {
    id: "recorder",
    name: "录音机",
    colors: ["#dd6358", "#9d302c"],
    glyph: "recorder"
  },
  files: {
    id: "files",
    name: "文件管理",
    colors: ["#f0b64a", "#c48919"],
    glyph: "files"
  },
  weather: {
    id: "weather",
    name: "天气",
    colors: ["#5ea9e8", "#2b6cb4"],
    glyph: "weather"
  },
  forum: {
    id: "forum",
    name: "万寿树下",
    colors: ["#7c8f62", "#394a30"],
    glyph: "forum",
    shortcut: true
  },
  settings: {
    id: "settings",
    name: "设置",
    colors: ["#9aa3ae", "#5b6470"],
    glyph: "settings"
  },
  system: {
    id: "system",
    name: "系统",
    colors: ["#7d8797", "#49525f"],
    glyph: "system"
  }
};

export const HOME_GRID = ["photos", "camera", "notes", "files", "recorder", "weather", "forum", "settings"];
export const DOCK = ["phone", "messages", "browser", "mail"];

export function icon(name, cls = "") {
  const inner = SYSTEM[name] || GLYPHS[name];
  if (!inner) return "";
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export function glyph(name) {
  const inner = GLYPHS[name] || GLYPHS.system;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export function appIconHTML(id, extraClass = "") {
  const meta = APP_META[id];
  if (!meta) return "";
  return `<span class="app-icon ${extraClass}" style="--icon-a:${meta.colors[0]};--icon-b:${meta.colors[1]}">${glyph(
    meta.glyph
  )}${
    meta.shortcut
      ? `<span class="shortcut-badge">${icon("browser")}</span>`
      : ""
  }</span>`;
}

export function notifIconHTML(id) {
  const meta = APP_META[id] || APP_META.system;
  return `<span class="notif-icon" style="background:linear-gradient(150deg,${meta.colors[0]},${meta.colors[1]})">${glyph(
    meta.glyph
  )}</span>`;
}

export function appName(id) {
  return (APP_META[id] || APP_META.system).name;
}
