import { state, commit, resetAll, SLOT_COUNT, slotInfo, saveSlot, loadSlot, deleteSlot } from "../core/store.js";
import { ENDINGS } from "../data/endings.js";
import { showEnding } from "../ui/ending.js";
import { back as routerBack, openApp } from "../core/router.js";
import { askPermission, permissionLabel, permissionMeta, resetPermissions } from "../core/permissions.js";
import { startExplore } from "../ui/explore.js";
import { startMidnightStory } from "../core/messageRunner.js";
import { icon } from "../ui/icons.js";
import { formatDateFull, formatClock, escapeHTML } from "../core/util.js";
import { confirmDialog } from "../ui/dialog.js";
import { toast } from "../ui/toast.js";
import { playClick } from "../core/audio.js";
import { cloudFetchLogs, cloudDeviceId } from "../core/cloud.js";

let hostEl = null;
let view = "main";
let logItems = null;

const EVENT_LABEL = {
  "session-start": "启动",
  "app-open": "打开应用",
  "mail-open": "读邮件",
  "mail-choice": "邮件选择",
  "sms-send": "发送短信",
  unlock: "解锁线索",
  "save-slot": "存入存档",
  "load-slot": "读取存档",
  "delete-slot": "删除存档",
  "auto-save": "自动云端存档",
  "explore-start": "进入四层",
  "explore-choice": "四层选择",
  ending: "触发结局",
  error: "异常",
  "reset-all": "清除本机"
};

const realInfo = (() => {
  const ua = navigator.userAgent || "";
  const android = ua.match(/Android\s+([\d.]+)/i)?.[1] || "";
  let model =
    ua.match(/Android\s+[\d.]+;\s*([^;)]+?)(?:\s+Build\/|\))/i)?.[1]?.trim() || "";
  model = model.replace(/\s+wv$/i, "").trim();
  if (!model || /^K$/i.test(model) || model.length > 32) model = "Android 设备";
  const chrome = ua.match(/(?:Chrome|CriOS)\/([\d.]+)/i)?.[1] || "";
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return {
    ua,
    android,
    model,
    chrome,
    language: navigator.language || "zh-CN",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "未知",
    cores: navigator.hardwareConcurrency || null,
    memory: navigator.deviceMemory || null,
    online: navigator.onLine,
    netType: connection?.effectiveType ? connection.effectiveType.toUpperCase() : "",
    ip: "获取中…",
    battery: null,
    charging: null,
    geo: "unknown",
    coords: null,
    loaded: false
  };
})();

let realLoading = false;

function refreshRealInfo() {
  if (view === "about" || view === "network") render();
}

async function loadRealInfo() {
  if (realLoading) return;
  realLoading = true;

  if (navigator.getBattery) {
    try {
      const battery = await navigator.getBattery();
      realInfo.battery = Math.round(battery.level * 100);
      realInfo.charging = battery.charging;
    } catch {
      realInfo.battery = null;
    }
  }

  if (!realInfo.loaded) {
    const endpoints = [
      ["https://ifconfig.me/all.json", (d) => d.ip_addr],
      ["https://api.ipify.org?format=json", (d) => d.ip],
      ["https://api64.ipify.org?format=json", (d) => d.ip],
      ["https://ipapi.co/json/", (d) => d.ip],
      ["https://api.myip.com", (d) => d.ip]
    ];
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      realInfo.ip = await Promise.any(
        endpoints.map(async ([url, pick]) => {
          const res = await fetch(url, { cache: "no-store", signal: controller.signal });
          if (!res.ok) throw new Error("bad status");
          const data = await res.json();
          const ip = pick(data);
          if (!ip) throw new Error("no ip");
          return ip;
        })
      );
      realInfo.loaded = true;
    } catch {
      realInfo.ip = "获取失败，点此重试";
      realInfo.loaded = false;
    } finally {
      clearTimeout(timer);
    }
  }

  realLoading = false;
  refreshRealInfo();
}

function sw(action, on) {
  return `<button class="switch${on ? " on" : ""}" data-toggle="${action}" role="switch" aria-checked="${on}"><span></span></button>`;
}

function row({
  act = "",
  iconName = "info",
  color = "gray",
  name,
  sub = "",
  value = "",
  toggle = "",
  on = false
}) {
  const inner = `<span class="setting-icon ${color}">${icon(iconName)}</span>
    <span class="setting-main"><span class="setting-name">${name}</span>${
      sub ? `<span class="setting-sub">${sub}</span>` : ""
    }</span>
    ${toggle ? sw(toggle, on) : value ? `<span class="setting-value">${value}</span>` : ""}
    ${!toggle && act ? `<span class="setting-chevron">${icon("chevronRight")}</span>` : ""}`;

  if (toggle) {
    return `<div class="setting-row">${inner}</div>`;
  }
  return `<button class="setting-row" data-act="${act}">${inner}</button>`;
}

function header(title, sub = false) {
  if (sub) {
    return `<div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">${title}</div>
    </div>`;
  }
  return `<header class="app-header">
    <h1>设置</h1>
    <div class="spacer"></div>
    <button class="header-btn" data-act="search" aria-label="搜索">${icon("search")}</button>
  </header>`;
}

function mainView() {
  return `${header("设置")}
  <div class="app-body">
    <div class="settings-search" data-act="search">${icon("search")}<span>搜索设置</span></div>

    <div class="settings-group-title">网络与连接</div>
    <div class="settings-group">
      ${row({
        act: "wifi",
        iconName: "wifi",
        color: "blue",
        name: "WLAN",
        value: state.settings.wifi ? "WSCampus-Student" : "已关闭"
      })}
      ${row({
        iconName: "bluetooth",
        color: "blue",
        name: "蓝牙",
        toggle: "bluetooth",
        on: state.settings.bluetooth
      })}
      ${row({
        act: "mobile",
        iconName: "data",
        color: "green",
        name: "移动网络",
        value: realInfo.netType ? `中国移动 · ${realInfo.netType}` : "中国移动 · 5G"
      })}
    </div>

    <div class="settings-group-title">声音与显示</div>
    <div class="settings-group">
      ${row({
        iconName: "volume",
        color: "orange",
        name: "声音",
        toggle: "sound",
        on: state.settings.sound
      })}
      ${row({
        iconName: "phone",
        color: "purple",
        name: "振动",
        toggle: "vibrate",
        on: state.settings.vibrate
      })}
      ${row({
        act: "brightness",
        iconName: "sun",
        color: "orange",
        name: "亮度",
        value: "自动"
      })}
      ${row({
        act: "dark",
        iconName: "moon",
        color: "purple",
        name: "深色模式",
        value: "已开启"
      })}
    </div>

    <div class="settings-group-title">电池与存储</div>
    <div class="settings-group">
      ${row({
        act: "battery",
        iconName: "battery",
        color: "green",
        name: "电池",
        value: `${state.battery}%`
      })}
      ${row({
        act: "storage",
        iconName: "storage",
        color: "gray",
        name: "存储",
        value: "已用 71.4 GB / 128 GB"
      })}
      ${row({
        act: "files",
        iconName: "folder",
        color: "orange",
        name: "文件管理",
        value: state.flags.zipUnlocked ? "407_资料 · 已解压" : "内部存储"
      })}
    </div>

    <div class="settings-group-title">数据与存档</div>
    <div class="settings-group">
      ${row({
        act: "saves",
        iconName: "cloud",
        color: "blue",
        name: "云端存档",
        value: "自动同步 · 3 个槽位"
      })}
    </div>

    <div class="settings-group-title">系统</div>
    <div class="settings-group">
      ${row({
        act: "language",
        iconName: "globe",
        color: "purple",
        name: "语言与输入法",
        value: "简体中文"
      })}
      ${row({
        act: "datetime",
        iconName: "clock",
        color: "blue",
        name: "日期与时间",
        value: `${formatDateFull(state.t)} ${formatClock(state.t)}`
      })}
      ${row({
        act: "backup",
        iconName: "cloud",
        color: "green",
        name: "备份与恢复",
        value: "已关闭"
      })}
      ${row({
        act: "network",
        iconName: "globe",
        color: "green",
        name: "网络信息",
        value: realInfo.ip
      })}
      ${row({
        act: "permissions",
        iconName: "shield",
        color: "blue",
        name: "应用权限",
        value: `${["notify", "camera", "mic", "photos"].filter(
          (n) => state.permissions?.[n] === true
        ).length} 项已允许`
      })}
      ${row({
        act: "about",
        iconName: "info",
        color: "gray",
        name: "关于手机",
        value: realInfo.model
      })}
      ${row({
        act: "dev",
        iconName: "system",
        color: "gray",
        name: "开发者选项",
        value: "调试"
      })}
    </div>

    <div class="settings-group">
      ${row({
        act: "reset",
        iconName: "refresh",
        color: "red",
        name: "恢复出厂设置",
        sub: "清除所有进度、存档与设置"
      })}
    </div>

    <div class="settings-note">本机数据仅保存在设备本地。<br>系统版本 WanOS 3.2 (Android ${escapeHTML(realInfo.android || "—")})</div>
  </div>`;
}

function wifiView() {
  const networks = [
    { name: "WSCampus-Student", sub: "已连接 · 信号强", active: true, secured: true },
    { name: "CMCC-EDU", sub: "信号弱", secured: true },
    { name: "教师办公网", sub: "信号中", secured: true },
    { name: "WSCampus-Guest", sub: "开放网络", secured: false }
  ];
  return `${header("WLAN", true)}
  <div class="app-body">
    <div class="settings-group" style="margin-top:14px;">
      <div class="setting-row">
        <span class="setting-icon blue">${icon("wifi")}</span>
        <span class="setting-main"><span class="setting-name">WLAN</span></span>
        ${sw("wifi", state.settings.wifi)}
      </div>
    </div>
    ${
      state.settings.wifi
        ? `<div class="settings-group-title">可用网络</div>
          <div class="settings-group">
            ${networks
              .map(
                (n) => `<div class="setting-row">
                  <span class="setting-icon blue">${icon("wifi")}</span>
                  <span class="setting-main">
                    <span class="setting-name">${n.name}${n.active ? '<span style="font-size:10px;color:#2f6fed;margin-left:6px;">已连接</span>' : ""}</span>
                    <span class="setting-sub">${n.sub}</span>
                  </span>
                  ${n.secured ? `<span class="setting-chevron">${icon("lock")}</span>` : ""}
                </div>`
              )
              .join("")}
          </div>
          <div class="settings-note">已连接的网络无法访问互联网时，系统会通过通知提醒。</div>`
        : `<div class="empty-state" style="color:#9aa0a9;">WLAN 已关闭</div>`
    }
  </div>`;
}

function storageView() {
  return `${header("存储", true)}
  <div class="app-body" style="padding:16px 16px 30px;">
    <div style="background:#fff;border-radius:18px;padding:18px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;color:#6f757e;">
        <span>已使用 71.4 GB</span><span>共 128 GB</span>
      </div>
      <div style="height:12px;border-radius:99px;background:#e9ebef;overflow:hidden;margin-top:10px;display:flex;">
        <span style="width:24%;background:#5b8def;"></span>
        <span style="width:18%;background:#f0a24c;"></span>
        <span style="width:12%;background:#8a6fd6;"></span>
        <span style="width:4%;background:#55a877;"></span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px 18px;margin-top:16px;font-size:11px;color:#8b9099;">
        <span><b style="display:inline-block;width:7px;height:7px;background:#5b8def;border-radius:2px;margin-right:5px;"></b>应用 30.7 GB</span>
        <span><b style="display:inline-block;width:7px;height:7px;background:#f0a24c;border-radius:2px;margin-right:5px;"></b>照片 23.1 GB</span>
        <span><b style="display:inline-block;width:7px;height:7px;background:#8a6fd6;border-radius:2px;margin-right:5px;"></b>系统 15.4 GB</span>
        <span><b style="display:inline-block;width:7px;height:7px;background:#55a877;border-radius:2px;margin-right:5px;"></b>其他 2.2 GB</span>
      </div>
    </div>
    <div class="settings-note" style="text-align:left;padding:18px 4px 0;line-height:1.9;">
      照片与录音文件占用较多空间。<br>
      最近一次清理：2025年11月16日。
    </div>
  </div>`;
}

function aboutView() {
  const dpr = window.devicePixelRatio || 1;
  const resolution = `${Math.round(screen.width * dpr)} × ${Math.round(
    screen.height * dpr
  )} · ${dpr}x`;
  const cores = realInfo.cores ? `${realInfo.cores} 核` : "—";
  const memory = realInfo.memory ? `${realInfo.memory} GB` : "—";
  const battery =
    realInfo.battery == null
      ? "—"
      : `${realInfo.battery}%${realInfo.charging ? " · 充电中" : ""}`;

  return `${header("关于手机", true)}
  <div class="app-body">
    <div class="about-hero">
      <div class="about-icon">${icon("phone")}</div>
      <h2>${escapeHTML(realInfo.model)}</h2>
      <p>Android ${escapeHTML(realInfo.android || "—")}${
        realInfo.chrome ? ` · Chrome ${escapeHTML(realInfo.chrome)}` : ""
      }</p>
    </div>
    <div class="settings-group">
      ${row({ act: "update", iconName: "refresh", color: "blue", name: "系统更新", value: "已是最新" })}
      ${row({ act: "device", iconName: "info", color: "gray", name: "设备名称", value: escapeHTML(realInfo.model) })}
      ${row({
        act: "device",
        iconName: "storage",
        color: "gray",
        name: "屏幕分辨率",
        value: resolution
      })}
      ${row({ act: "device", iconName: "settings", color: "gray", name: "处理器", value: cores })}
      ${row({ act: "device", iconName: "storage", color: "gray", name: "运行内存", value: memory })}
    </div>
    <div class="settings-group">
      ${row({
        act: "device",
        iconName: "shield",
        color: "green",
        name: "Android 版本",
        value: escapeHTML(realInfo.android || "—")
      })}
      ${row({ act: "device", iconName: "settings", color: "gray", name: "系统版本", value: "WanOS 3.2" })}
      ${row({ act: "device", iconName: "globe", color: "purple", name: "语言", value: escapeHTML(realInfo.language) })}
      ${row({ act: "device", iconName: "clock", color: "blue", name: "时区", value: escapeHTML(realInfo.timezone) })}
      ${row({ act: "network", iconName: "globe", color: "green", name: "公网 IP", value: escapeHTML(realInfo.ip) })}
      ${row({ act: "device", iconName: "battery", color: "green", name: "系统电池", value: battery })}
    </div>
    <div class="about-legal">
      以上信息读取自当前设备。<br>
      ${realInfo.online ? "网络已连接" : "当前无网络连接"} · ${
        realInfo.netType || "网络类型未知"
      }<br>
      摄影素材来自 Pexels，遵循 Pexels License。<br>
      © 2025 WanOS. 保留所有权利。
    </div>
  </div>`;
}

function networkView() {
  const now = new Date();
  const time = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${String(
    now.getHours()
  ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(
    now.getSeconds()
  ).padStart(2, "0")}`;

  return `${header("网络信息", true)}
  <div class="app-body">
    <div class="settings-group" style="margin-top:14px;">
      ${row({
        act: "device",
        iconName: "globe",
        color: "green",
        name: "连接状态",
        value: realInfo.online ? "已连接" : "未连接"
      })}
      ${row({
        act: "device",
        iconName: "data",
        color: "blue",
        name: "网络类型",
        value: realInfo.netType || (realInfo.online ? "WLAN" : "—")
      })}
      ${row({
        act: "device",
        iconName: "battery",
        color: "gray",
        name: "运营商",
        value: "中国移动"
      })}
      ${row({
        act: "refreshIp",
        iconName: "shield",
        color: "purple",
        name: "公网 IP",
        sub: "点击重新获取",
        value: escapeHTML(realInfo.ip)
      })}
      ${row({
        act: "device",
        iconName: "clock",
        color: "orange",
        name: "设备时间",
        value: time
      })}
      ${row({
        act: "device",
        iconName: "clock",
        color: "blue",
        name: "时区",
        value: escapeHTML(realInfo.timezone)
      })}
    </div>
    <div class="settings-group-title">本机标识</div>
    <div class="settings-group">
      <div class="setting-row network-ua-row">
        <span class="setting-main">
          <span class="setting-name">User Agent</span>
          <span class="setting-sub network-ua">${escapeHTML(realInfo.ua)}</span>
        </span>
      </div>
    </div>
    <div class="settings-note">公网 IP 由网络服务实时获取，仅用于网络诊断。</div>
  </div>`;
}

function permissionsView() {
  const geoLabel =
    realInfo.geo === "granted"
      ? "已允许"
      : realInfo.geo === "denied"
        ? "已拒绝"
        : "未请求";
  const coords = realInfo.coords
    ? `<div class="settings-note">当前位置：${escapeHTML(realInfo.coords.lat)}, ${escapeHTML(
        realInfo.coords.lon
      )}　精度 ±${realInfo.coords.acc}m</div>`
    : "";

  const perms = ["notify", "camera", "mic", "photos"]
    .map((name) => {
      const meta = permissionMeta(name);
      if (!meta) return "";
      return row({
        act: `perm:${name}`,
        iconName: name === "notify" ? "messages" : name === "camera" ? "camera" : name === "mic" ? "mic" : "folder",
        color: name === "notify" ? "blue" : name === "camera" ? "gray" : name === "mic" ? "red" : "orange",
        name: meta.title.replace(/^允许|？$/g, "").replace(/^「|」.*$/g, ""),
        sub: meta.title,
        value: permissionLabel(name)
      });
    })
    .join("");

  return `${header("应用权限", true)}
  <div class="app-body">
    <div class="settings-group" style="margin-top:14px;">
      ${perms}
      ${row({
        act: "requestLocation",
        iconName: "globe",
        color: "green",
        name: "位置信息",
        value: geoLabel
      })}
    </div>
    ${coords}
    <div class="settings-note">点击可重新请求权限。拒绝通知后，切出应用将收不到消息提醒；拒绝相机或麦克风只会影响对应功能。</div>
  </div>`;
}

function requestLocation() {
  if (!navigator.geolocation) {
    toast("当前设备不支持定位");
    return;
  }
  toast("正在请求定位权限…", 1200);
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      realInfo.geo = "granted";
      realInfo.coords = {
        lat: pos.coords.latitude.toFixed(4),
        lon: pos.coords.longitude.toFixed(4),
        acc: Math.round(pos.coords.accuracy)
      };
      if (view === "permissions") render();
      toast("定位成功");
    },
    (err) => {
      realInfo.geo = err.code === 1 ? "denied" : "error";
      if (view === "permissions") render();
      toast(err.code === 1 ? "定位权限被拒绝" : "定位失败");
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

function savesView() {
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => slotInfo(i));
  return `${header("云端存档", true)}
  <div class="app-body">
    <div class="settings-group" style="margin-top:14px;">
      <div class="save-auto">
        <b>自动云端存档</b>
        <span>${formatDateFull(state.t)} ${formatClock(state.t)} · 操作后自动同步</span>
      </div>
      <div class="save-auto">
        <b>同步设备</b>
        <span>${escapeHTML(cloudDeviceId().slice(0, 18))}…</span>
      </div>
      ${slots
        .map(
          (s) => `<div class="save-slot">
            <div class="save-slot-main">
              <div class="save-slot-title">云端存档 ${s.index + 1}</div>
              <div class="save-slot-sub">${s.exists ? escapeHTML(s.label) : "空"}</div>
            </div>
            <div class="save-slot-actions">
              <button data-act="saveSlot${s.index}">上传</button>
              <button data-act="loadSlot${s.index}"${s.exists ? "" : " disabled"}>读取</button>
              <button data-act="delSlot${s.index}"${s.exists ? "" : " disabled"}>删除</button>
            </div>
          </div>`
        )
        .join("")}
    </div>
    <div class="settings-note">存档会同时写入本机与云端。清除本机数据不会删除云端记录，重新打开时可以从云端恢复。</div>
  </div>`;
}

function logTime(ms) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(
    d.getSeconds()
  ).padStart(2, "0")}`;
}

function logsView() {
  const items = logItems;
  return `${header("云端操作日志", true)}
  <div class="app-body">
    ${
      items === null
        ? '<div class="empty-state">正在读取云端日志…</div>'
        : items.length
          ? `<div class="settings-group" style="margin-top:14px;">
              ${items
                .slice()
                .reverse()
                .map((entry) => {
                  const label = EVENT_LABEL[entry.event] || entry.event;
                  const detail = entry.detail ? JSON.stringify(entry.detail) : "";
                  return `<div class="setting-row">
                    <span class="setting-main">
                      <span class="setting-name">${escapeHTML(label)}</span>
                      <span class="setting-sub">${escapeHTML(detail.slice(0, 140))}</span>
                    </span>
                    <span class="setting-value">${logTime(entry.at)}</span>
                  </div>`;
                })
                .join("")}
            </div>`
          : '<div class="empty-state">云端还没有记录。</div>'
    }
    <div class="settings-note">这里记录本机在云端服务器上的操作，用于调试与排查问题。</div>
  </div>`;
}

async function openCloudLogs() {
  logItems = null;
  view = "logs";
  render();
  logItems = await cloudFetchLogs(120);
  if (view === "logs") render();
}

function devView() {
  return `${header("开发者选项", true)}
  <div class="app-body">
    <div class="settings-group-title">剧情调试</div>
    <div class="settings-group">
      ${row({ act: "devChapter1", iconName: "clock", color: "blue", name: "跳到第一夜", value: "21:58" })}
      ${row({ act: "devChapter2", iconName: "clock", color: "purple", name: "跳到第二幕", value: "00:00" })}
      ${row({ act: "devStory", iconName: "messages", color: "blue", name: "触发午夜短信", value: "调试" })}
      ${row({ act: "devUnlock", iconName: "shield", color: "green", name: "解锁全部线索", value: "调试" })}
      ${row({ act: "devExplore", iconName: "home", color: "purple", name: "直接进入四层探索", value: "调试" })}
      ${row({ act: "devResetExplore", iconName: "refresh", color: "gray", name: "重置四层探索状态", value: "调试" })}
      ${row({ act: "devAbsence", iconName: "clock", color: "red", name: "预览久未回复结局", value: "缺席" })}
      ${row({ act: "devResetPerms", iconName: "shield", color: "gray", name: "重置权限状态", value: "调试" })}
      ${row({ act: "saves", iconName: "cloud", color: "blue", name: "云端存档", value: "3 个槽位" })}
      ${row({ act: "devLogs", iconName: "notes", color: "gray", name: "云端操作日志", value: "查看" })}
      ${row({ act: "devReset", iconName: "refresh", color: "red", name: "清除本机数据", sub: "进度、存档与设置" })}
    </div>
    <div class="settings-group-title">结局预览</div>
    <div class="settings-group">
      ${Object.values(ENDINGS)
        .map(
          (e) => `<button class="setting-row" data-act="devEnding:${e.id}">
            <span class="setting-main">
              <span class="setting-name">${e.no} · ${e.title}</span>
              <span class="setting-sub">${e.tag}</span>
            </span>
            <span class="setting-value">${state.endings?.[e.id] ? "已解锁" : "预览"}</span>
          </button>`
        )
        .join("")}
    </div>
    <div class="disclaimer">
      <b>免责声明</b>
      <p>本作为虚构的互动叙事作品。万寿区实验中学、万寿建工及所有人物、事件均为虚构，与任何真实学校、单位或个人无关。</p>
      <p>作品包含闪烁画面、突发音效与惊悚内容，建议在光线充足的环境下体验；有光敏性癫痫或心脏不适者请勿游玩。</p>
      <p>“读取真实设备信息”仅在本地展示，不会上传服务器；相机与定位权限由系统管理，拒绝授权不影响主要流程。</p>
      <p>云端存档与操作日志会发送到本作的服务器，仅用于保存进度和调试，不包含密码等敏感输入。</p>
      <p>请勿模仿作品中任何行为。素材仅用于非商业演示。</p>
    </div>
  </div>`;
}

function render() {
  if (!hostEl) return;
  let body = "";
  if (view === "wifi") body = wifiView();
  else if (view === "storage") body = storageView();
  else if (view === "about") body = aboutView();
  else if (view === "network") body = networkView();
  else if (view === "permissions") body = permissionsView();
  else if (view === "saves") body = savesView();
  else if (view === "logs") body = logsView();
  else if (view === "dev") body = devView();
  else body = mainView();

  hostEl.innerHTML = `<div class="app settings-app">${body}</div>`;
}

function onAct(act) {
  if (act === "back") {
    view = view === "logs" ? "dev" : "main";
    render();
    return;
  }
  if (act === "wifi") {
    view = "wifi";
    render();
    return;
  }
  if (act === "storage") {
    view = "storage";
    render();
    return;
  }
  if (act === "about") {
    view = "about";
    render();
    loadRealInfo();
    return;
  }
  if (act === "network") {
    view = "network";
    render();
    loadRealInfo();
    return;
  }
  if (act === "permissions") {
    view = "permissions";
    render();
    return;
  }
  if (act === "files") {
    openApp("files");
    return;
  }
  if (act.startsWith("perm:")) {
    askPermission(act.slice(5), { force: true }).then(() => {
      render();
    });
    return;
  }
  if (act === "requestLocation") {
    requestLocation();
    return;
  }
  if (act === "refreshIp") {
    realInfo.loaded = false;
    realInfo.ip = "获取中…";
    render();
    loadRealInfo();
    return;
  }
  if (act === "saves") {
    view = "saves";
    render();
    return;
  }
  if (act === "dev") {
    view = "dev";
    render();
    return;
  }
  if (act === "devLogs") {
    openCloudLogs();
    return;
  }

  const slotAct = act.match(/^(save|load|del)Slot(\d)$/);
  if (slotAct) {
    const index = Number(slotAct[2]);
    if (slotAct[1] === "save") {
      saveSlot(index);
      toast(`已上传云端存档 ${index + 1}`);
      render();
    } else if (slotAct[1] === "load") {
      if (!loadSlot(index)) toast("存档不可用");
    } else {
      deleteSlot(index);
      toast(`已删除存档 ${index + 1}`);
      render();
    }
    return;
  }

  if (act.startsWith("devEnding:")) {
    showEnding(act.slice("devEnding:".length));
    return;
  }
  if (act === "devChapter1") {
    commit((s) => {
      s.t = 21 * 60 + 58;
      s.flags = {};
      s.fired = {};
      s.demo = {
        callDeclined: false,
        callAnswered: false,
        callEndedAt: null,
        finished: false
      };
      s.msg = {
        started: false,
        done: false,
        step: 0,
        choice: null,
        running: false,
        startedAt: null,
        endedAt: null
      };
      s.call = null;
      s.signal = 4;
      s.settings.wifi = true;
    });
    view = "main";
    render();
    toast("已回到第一夜 21:58");
    return;
  }
  if (act === "devChapter2") {
    commit((s) => {
      s.t = 1440;
      s.demo.finished = true;
      s.demo.callEndedAt = 1438;
      s.flags.chapter2 = true;
      s.fired.chapter2 = true;
      s.flags.hiddenSite = true;
      s.flags.anonMailAt = 1440;
      s.flags.anonMailFired = true;
      delete s.flags.mail_choice_oldstudent2;
    });
    view = "main";
    render();
    toast("已跳到第二幕");
    return;
  }
  if (act === "devStory") {
    commit((s) => {
      s.flags.netDown = true;
      s.signal = 1;
      s.settings.wifi = false;
      s.fired.midnight = true;
      s.msg = {
        started: false,
        done: false,
        step: 0,
        choice: null,
        choiceAt: null,
        running: false,
        startedAt: null,
        endedAt: null
      };
      s.demo = {
        callDeclined: false,
        callAnswered: false,
        callEndedAt: null,
        finished: false,
        callOffered: false
      };
    });
    startMidnightStory();
    toast("已触发午夜短信");
    return;
  }
  if (act === "devUnlock") {
    commit((s) => {
      s.t = 1440;
      [
        "readEmail",
        "chapter2",
        "hiddenSite",
        "oldBlog",
        "companySite",
        "room407Record",
        "anonMailFired",
        "zipUnlocked",
        "evidenceRead",
        "floorplanRead"
      ].forEach((key) => {
        s.flags[key] = true;
      });
      s.fired.mail = true;
      s.fired.midnight = true;
      s.fired.chapter2 = true;
      s.demo.finished = true;
      s.photosUnlocked.dorm = true;
      s.photosUnlocked.acceptance = true;
      s.flags.anonMailAt = 1440;
      delete s.flags.mail_choice_oldstudent2;
    });
    view = "main";
    render();
    toast("线索已解锁");
    return;
  }
  if (act === "devExplore") {
    startExplore();
    return;
  }
  if (act === "devResetExplore") {
    commit((s) => {
      delete s.flags.exploreStarted;
      delete s.flags.exploreEnded;
      delete s.flags.exploreEvidence;
      delete s.flags.explorePhoto;
      delete s.flags.exploreEnding;
    });
    toast("四层探索状态已重置");
    return;
  }
  if (act === "devAbsence") {
    showEnding("absent");
    return;
  }
  if (act === "devResetPerms") {
    resetPermissions();
    render();
    toast("权限状态已重置");
    return;
  }
  if (act === "devReset") {
    confirmDialog({
      title: "清除本机",
      message: "将删除所有进度、存档与设置，且无法恢复。",
      confirmText: "清除",
      danger: true
    }).then((ok) => {
      if (ok) resetAll();
    });
    return;
  }

  if (act === "reset") {
    confirmDialog({
      title: "恢复出厂设置",
      message:
        "此操作将清除本机上的所有数据，包括邮件、短信、照片、录音、备忘录和全部存档。此操作无法撤销。",
      confirmText: "恢复出厂设置",
      danger: true
    }).then((ok) => {
      if (!ok) return;
      toast("正在清除数据…", 1400);
      setTimeout(() => resetAll(), 1200);
    });
    return;
  }
  if (act === "update") {
    toast("已是最新版本");
    return;
  }
  if (act === "search") {
    toast("搜索设置");
    return;
  }
  if (act === "mobile") {
    toast("中国移动 · 5G · 信号良好");
    return;
  }
  if (act === "brightness") {
    toast("亮度：自动");
    return;
  }
  if (act === "dark") {
    toast("深色模式已开启");
    return;
  }
  if (act === "battery") {
    toast(`剩余电量 ${state.battery}% · 省电模式未开启`);
    return;
  }
  if (act === "language") {
    toast("语言：简体中文");
    return;
  }
  if (act === "datetime") {
    toast(`${formatDateFull(state.t)} ${formatClock(state.t)} · 自动设置`);
    return;
  }
  if (act === "backup") {
    toast("备份已关闭");
    return;
  }
  if (act === "device") {
    toast("该信息由系统自动生成");
    return;
  }
}

function onToggle(kind) {
  playClick();
  if (kind === "sound") {
    commit((s) => {
      s.settings.sound = !s.settings.sound;
    });
  } else if (kind === "vibrate") {
    commit((s) => {
      s.settings.vibrate = !s.settings.vibrate;
    });
  } else if (kind === "bluetooth") {
    commit((s) => {
      s.settings.bluetooth = !s.settings.bluetooth;
    });
  } else if (kind === "wifi") {
    commit((s) => {
      s.settings.wifi = !s.settings.wifi;
    });
  }
  render();
}

export const settingsApp = {
  id: "settings",
  name: "设置",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    view = params.view || "main";
    render();
    loadRealInfo();

    const onClick = (e) => {
      const toggle = e.target.closest("[data-toggle]");
      if (toggle) {
        onToggle(toggle.dataset.toggle);
        return;
      }
      const act = e.target.closest("[data-act]");
      if (act) onAct(act.dataset.act);
    };
    host.addEventListener("click", onClick);

    return () => {
      host.removeEventListener("click", onClick);
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.view) {
      view = params.view;
      render();
    }
  }
};
