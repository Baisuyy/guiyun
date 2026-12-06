import { state, commit, resetAll } from "../core/store.js";
import { back as routerBack } from "../core/router.js";
import { META } from "../data/story.js";
import { icon } from "../ui/icons.js";
import { formatDateFull, formatClock, escapeHTML } from "../core/util.js";
import { confirmDialog } from "../ui/dialog.js";
import { toast } from "../ui/toast.js";
import { playClick } from "../core/audio.js";

let hostEl = null;
let view = "main";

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
        value: "中国移动 · 5G"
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
        act: "about",
        iconName: "info",
        color: "gray",
        name: "关于手机",
        value: META.device.model
      })}
    </div>

    <div class="settings-group">
      ${row({
        act: "reset",
        iconName: "refresh",
        color: "red",
        name: "恢复出厂设置",
        sub: "清除本机所有数据"
      })}
    </div>

    <div class="settings-note">本机数据仅保存在设备本地。<br>系统版本 ${META.device.os} (${META.device.android})</div>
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
  return `${header("关于手机", true)}
  <div class="app-body">
    <div class="about-hero">
      <div class="about-icon">${icon("phone")}</div>
      <h2>${META.device.model}</h2>
      <p>WanOS ${META.device.os.replace("WanOS ", "")}</p>
    </div>
    <div class="settings-group">
      ${row({ act: "update", iconName: "refresh", color: "blue", name: "系统更新", value: "已是最新" })}
      ${row({ act: "device", iconName: "info", color: "gray", name: "设备名称", value: "周予安的手机" })}
      ${row({ act: "device", iconName: "storage", color: "gray", name: "运行内存", value: META.device.ram })}
      ${row({ act: "device", iconName: "storage", color: "gray", name: "存储空间", value: META.device.storage })}
    </div>
    <div class="settings-group">
      ${row({ act: "device", iconName: "shield", color: "green", name: "Android 版本", value: META.device.android })}
      ${row({ act: "device", iconName: "settings", color: "gray", name: "系统版本", value: "3.2.0.20251121" })}
      ${row({ act: "device", iconName: "info", color: "gray", name: "内核版本", value: "5.10.198-wan" })}
      ${row({ act: "device", iconName: "info", color: "gray", name: "序列号", value: "W7A2-2511-0407" })}
    </div>
    <div class="about-legal">
      本设备已启用安全启动。<br>
      型号 ${META.device.model}　制造商：万寿电子<br>
      © 2025 WanOS. 保留所有权利。
    </div>
  </div>`;
}

function render() {
  if (!hostEl) return;
  let body = "";
  if (view === "wifi") body = wifiView();
  else if (view === "storage") body = storageView();
  else if (view === "about") body = aboutView();
  else body = mainView();

  hostEl.innerHTML = `<div class="app settings-app">${body}</div>`;
}

function onAct(act) {
  if (act === "back") {
    view = "main";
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
    return;
  }
  if (act === "reset") {
    confirmDialog({
      title: "恢复出厂设置",
      message:
        "此操作将清除本机上的所有数据，包括邮件、短信、照片、录音和备忘录。此操作无法撤销。",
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
