import { state, subscribe } from "../core/store.js";
import { back as routerBack, openApp } from "../core/router.js";
import { CONTACTS, CALL_SCRIPTS } from "../data/story.js";
import { URLS } from "../data/site.js";
import { startOutgoingCall, isCallActive } from "../ui/call.js";
import { icon } from "../ui/icons.js";
import { formatClock, escapeHTML } from "../core/util.js";
import { playKeyTone } from "../core/audio.js";
import { toast } from "../ui/toast.js";

let hostEl = null;
let tab = "dialer";
let dialNumber = "";
let contactId = null;
let unsub = null;
let lastLogLen = 0;

const KEYS = [
  ["1", ""],
  ["2", "ABC"],
  ["3", "DEF"],
  ["4", "GHI"],
  ["5", "JKL"],
  ["6", "MNO"],
  ["7", "PQRS"],
  ["8", "TUV"],
  ["9", "WXYZ"],
  ["*", ""],
  ["0", "+"],
  ["#", ""]
];

function shade(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 30);
  const g = Math.max(0, ((n >> 8) & 255) - 30);
  const b = Math.max(0, (n & 255) - 30);
  return `rgb(${r},${g},${b})`;
}

function contactById(id) {
  return CONTACTS.find((c) => c.id === id);
}

function matchContact(number) {
  const clean = number.replace(/\D/g, "");
  if (!clean) return null;
  return (
    CONTACTS.find((c) => c.phone.replace(/\D/g, "") === clean) || null
  );
}

function scriptFor(contact) {
  if (!contact) {
    return {
      connectAfter: 3000,
      busy: true,
      busyText: "您拨打的号码是空号，请查证后再拨。"
    };
  }
  if (contact.id === "chen") {
    if (state.msg.done) return CALL_SCRIPTS.chen.after;
    if (state.flags.netDown) return CALL_SCRIPTS.chen.busy;
    return CALL_SCRIPTS.chen.before;
  }
  return (
    CALL_SCRIPTS[contact.id] || {
      connectAfter: 3000,
      busy: true,
      busyText: "您拨打的用户暂时无法接通。"
    }
  );
}

function callContact(contact, fallbackName, fallbackNumber) {
  if (isCallActive()) {
    toast("当前正在通话中");
    return;
  }
  const c =
    contact || {
      id: "unknown",
      name: fallbackName || fallbackNumber || "未知号码",
      phone: fallbackNumber || "",
      avatar: "？",
      color: "#5b6472"
    };
  const color =
    typeof c.color === "string" ? [c.color, shade(c.color)] : c.color || ["#486581", "#2b3e50"];
  startOutgoingCall({ ...c, color }, scriptFor(contact));
}

function header() {
  return `<header class="app-header">
    <h1>电话</h1>
    <div class="spacer"></div>
    <button class="header-btn" data-act="settings" aria-label="通话设置">${icon("more")}</button>
  </header>`;
}

function tabs() {
  const items = [
    ["dialer", "键盘"],
    ["logs", "通话记录"],
    ["contacts", "联系人"]
  ];
  return `<div class="phone-tabs">${items
    .map(
      ([id, label]) =>
        `<button class="phone-tab${tab === id ? " active" : ""}" data-tab="${id}">${label}</button>`
    )
    .join("")}</div>`;
}

function dialerHTML() {
  const matched = matchContact(dialNumber);
  const display = dialNumber
    ? `<span>${escapeHTML(dialNumber)}</span>`
    : `<span class="placeholder">输入号码</span>`;
  return `<div class="dialer">
    <div class="dial-display">
      <div>${display}${matched ? `<div style="font-size:11px;letter-spacing:0;color:#8b9099;text-align:center;margin-top:4px;">${escapeHTML(matched.name)}</div>` : ""}</div>
    </div>
    <div class="dial-keypad">
      ${KEYS.map(
        ([digit, letters]) =>
          `<button class="key-btn" data-digit="${digit}">
            <span class="key-num">${digit}</span>
            <span class="key-letters">${letters}</span>
          </button>`
      ).join("")}
    </div>
    <div class="dial-actions">
      <span></span>
      <button class="call-fab" data-act="call" aria-label="拨打"${dialNumber ? "" : " disabled"}>${icon(
        "phoneUp"
      )}</button>
      <button class="dial-backspace" data-act="backspace" aria-label="删除">${icon("back")}</button>
    </div>
  </div>`;
}

function typeIcon(type) {
  if (type === "missed") return `<span class="log-type missed">${icon("phoneDown")}</span>`;
  if (type === "incoming") return `<span class="log-type">${icon("phoneUp")}</span>`;
  return `<span class="log-type outgoing">${icon("phoneUp")}</span>`;
}

function typeLabel(log) {
  if (log.type === "missed") return "未接来电";
  if (log.type === "incoming") return "呼入";
  return "呼出";
}

function durationLabel(sec) {
  if (!sec) return "";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? ` · ${m}分${String(s).padStart(2, "0")}秒` : ` · ${s}秒`;
}

function logsHTML() {
  const logs = state.callLogs.slice(0, 40);
  return `<div class="call-logs">
    ${logs
      .map((log) => {
        const contact = contactById(log.contactId);
        const name = log.name || contact?.name || "未知号码";
        const phone = log.phone || contact?.phone || "";
        const color = contact?.color || "#68727f";
        return `<div class="log-row" data-log-call="${log.id}">
          <span class="contact-avatar" style="--c1:${color};--c2:${shade(color)}">${escapeHTML(
          (contact?.avatar || name.slice(-1))
        )}</span>
          <span class="log-main">
            <span class="log-name">${escapeHTML(name)} ${typeIcon(log.type)}</span>
            <span class="log-meta">${typeLabel(log)} · ${formatClock(log.at)}${durationLabel(
          log.duration
        )}</span>
          </span>
          <button class="log-call-btn" data-call-log="${log.id}" aria-label="回拨">${icon("phone")}</button>
        </div>`;
      })
      .join("") || '<div class="empty-state">暂无通话记录。</div>'}
  </div>`;
}

function contactsHTML() {
  const contacts = CONTACTS.filter(
    (c) => !c.requiresFlag || state.flags[c.requiresFlag]
  );
  return `<div class="contacts">
    ${contacts.map((c) => {
      return `<div class="contact-row${c.ghost ? " ghost" : ""}" data-contact="${c.id}">
        <span class="contact-avatar" style="--c1:${c.color};--c2:${shade(c.color)}">${escapeHTML(
        c.avatar
      )}</span>
        <span class="contact-main">
          <span class="contact-name">${escapeHTML(c.name)}${c.ghost ? '<span class="ghost-tag">已停用</span>' : ""}</span>
          <span class="contact-sub">${escapeHTML(c.phone)} · ${escapeHTML(c.note)}</span>
        </span>
        <button class="log-call-btn" data-call-contact="${c.id}" aria-label="拨打">${icon("phone")}</button>
      </div>`;
    }).join("")}
  </div>`;
}

function contactDetailHTML() {
  const c = contactById(contactId);
  if (!c) {
    tab = "contacts";
    contactId = null;
    return contactsHTML();
  }
  return `<div class="app-body">
    <div style="text-align:center;padding:26px 20px 18px;">
      <span class="avatar lg" style="margin:0 auto;--c1:${c.color};--c2:${shade(c.color)};width:76px;height:76px;font-size:27px;">${escapeHTML(
    c.avatar
  )}</span>
      <div style="font-size:22px;font-weight:600;margin-top:14px;">${escapeHTML(c.name)}</div>
      <div style="font-size:12px;color:#8b9099;margin-top:5px;">${escapeHTML(c.note)}</div>
      <div style="font-size:14px;margin-top:10px;font-variant-numeric:tabular-nums;">${escapeHTML(
        c.phone
      )}</div>
      ${c.ghost ? `<div class="ghost-note">该号码自 2015-12-19 起停止使用。<br>最后活跃：2015-12-18 23:06</div>` : ""}
    </div>
    <div style="display:flex;justify-content:center;gap:26px;padding:8px 20px 26px;">
      <button class="call-action-btn" data-call-contact="${c.id}" style="display:flex;flex-direction:column;align-items:center;gap:7px;font-size:11px;color:#5d636d;">
        <span style="width:52px;height:52px;border-radius:50%;background:#e7f6ed;color:#27a65a;display:grid;place-items:center;">${icon(
          "phone"
        )}</span>拨打
      </button>
      <button class="call-action-btn" data-text-contact="${c.id}" style="display:flex;flex-direction:column;align-items:center;gap:7px;font-size:11px;color:#5d636d;">
        <span style="width:52px;height:52px;border-radius:50%;background:#e8f0ff;color:#2f6fed;display:grid;place-items:center;">${icon(
          "messages"
        )}</span>发信息
      </button>
    </div>
    <div class="settings-group" style="margin:0 16px;">
      <div class="setting-row"><span class="setting-main"><span class="setting-name">备注</span><span class="setting-sub">${escapeHTML(
        c.note
      )}</span></span></div>
      <div class="setting-row"><span class="setting-main"><span class="setting-name">默认铃声</span><span class="setting-sub">跟随系统</span></span></div>
      <div class="setting-row"><span class="setting-main"><span class="setting-name">屏蔽此联系人</span></span><span class="setting-value">关闭</span></div>
    </div>
  </div>`;
}

function renderBody() {
  let content = "";
  let useBody = true;

  if (contactId) {
    content = contactDetailHTML();
    useBody = false;
  } else if (tab === "dialer") {
    content = dialerHTML();
    useBody = false;
  } else if (tab === "logs") {
    content = logsHTML();
  } else {
    content = contactsHTML();
  }

  hostEl.innerHTML = `<div class="app phone-app">
    ${
      contactId
        ? `<div class="sub-header"><button class="header-btn back" data-act="back-detail">${icon(
            "back"
          )}</button><div class="sub-title">联系人</div></div>`
        : header() + tabs()
    }
    ${useBody ? `<div class="app-body">${content}</div>` : content}
  </div>`;
}

function updateDisplayOnly() {
  const display = hostEl?.querySelector(".dial-display");
  const fab = hostEl?.querySelector('[data-act="call"]');
  if (!display) return;
  const matched = matchContact(dialNumber);
  display.innerHTML = `<div>${
    dialNumber
      ? `<span>${escapeHTML(dialNumber)}</span>`
      : `<span class="placeholder">输入号码</span>`
  }${
    matched
      ? `<div style="font-size:11px;letter-spacing:0;color:#8b9099;text-align:center;margin-top:4px;">${escapeHTML(
          matched.name
        )}</div>`
      : ""
  }</div>`;
  if (fab) fab.disabled = !dialNumber;
}

function pressDigit(digit) {
  if (dialNumber.length >= 20) return;
  dialNumber += digit;
  playKeyTone(digit);
  updateDisplayOnly();
}

function backspace() {
  dialNumber = dialNumber.slice(0, -1);
  updateDisplayOnly();
}

const SPECIAL_NUMBERS = {
  "20151218": { url: URLS.oldRoom407, hint: "正在接入校内分机…" },
  "*#*#407#*#*": { url: URLS.oldDiag, hint: "正在进入工程模式…" },
  "407407": { url: URLS.creepy404, hint: "正在转接…" },
  "051688074000": { url: URLS.oldHome, hint: "正在转接总机…" }
};

function placeCall() {
  if (!dialNumber) return;
  const special = SPECIAL_NUMBERS[dialNumber.trim()];
  if (special) {
    const target = special;
    toast(target.hint, 900);
    setTimeout(() => openApp("browser", { url: target.url }), 900);
    dialNumber = "";
    renderBody();
    return;
  }
  const matched = matchContact(dialNumber);
  callContact(matched, matched?.name || "未知号码", dialNumber);
}

function callFromContact(id) {
  const c = contactById(id);
  if (!c) return;
  callContact(c);
}

function dialLog(logId) {
  const log = state.callLogs.find((l) => l.id === logId);
  if (!log) return;
  const c = contactById(log.contactId);
  if (c) callContact(c);
  else callContact(null, log.name || "未知号码", log.phone || "");
}

function onAct(act, el) {
  if (act === "backspace") return backspace();
  if (act === "call") return placeCall();
  if (act === "back-detail") {
    contactId = null;
    renderBody();
    return;
  }
  if (act === "settings") {
    toast("通话设置暂不可用");
    return;
  }
  if (act === "back") return routerBack();
}

export const phoneApp = {
  id: "phone",
  name: "电话",
  theme: "light",
  mount(host) {
    hostEl = host;
    tab = "dialer";
    dialNumber = "";
    contactId = null;
    lastLogLen = state.callLogs.length;
    renderBody();

    const onClick = (e) => {
      const actEl = e.target.closest("[data-act]");
      if (actEl) {
        onAct(actEl.dataset.act, actEl);
        return;
      }
      const digit = e.target.closest("[data-digit]");
      if (digit) {
        pressDigit(digit.dataset.digit);
        return;
      }
      const tabEl = e.target.closest("[data-tab]");
      if (tabEl) {
        tab = tabEl.dataset.tab;
        contactId = null;
        renderBody();
        return;
      }
      const callContactBtn = e.target.closest("[data-call-contact]");
      if (callContactBtn) {
        callFromContact(callContactBtn.dataset.callContact);
        return;
      }
      const callLogBtn = e.target.closest("[data-call-log]");
      if (callLogBtn) {
        dialLog(callLogBtn.dataset.callLog);
        return;
      }
      const logRow = e.target.closest("[data-log-call]");
      if (logRow) {
        dialLog(logRow.dataset.logCall);
        return;
      }
      const textBtn = e.target.closest("[data-text-contact]");
      if (textBtn) {
        const id = textBtn.dataset.textContact;
        if (["chen", "mom"].includes(id)) openApp("messages", { threadId: id });
        else toast("该联系人没有短信会话");
        return;
      }
      const contactRow = e.target.closest("[data-contact]");
      if (contactRow) {
        contactId = contactRow.dataset.contact;
        renderBody();
      }
    };

    host.addEventListener("click", onClick);

    unsub = subscribe(() => {
      if (state.callLogs.length !== lastLogLen && !contactId) {
        lastLogLen = state.callLogs.length;
        if (tab === "logs") renderBody();
      }
    });

    return () => {
      host.removeEventListener("click", onClick);
      if (unsub) unsub();
      unsub = null;
      hostEl = null;
    };
  }
};
