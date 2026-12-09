import { state, subscribe, visibleMails, mailUnreadCount, markMailRead, commit } from "../core/store.js";
import { openApp } from "../core/router.js";
import { jumpTo } from "../core/clock.js";
import { icon } from "../ui/icons.js";
import { formatClock, formatDateFull, linkify, escapeHTML } from "../core/util.js";
import { toast } from "../ui/toast.js";
import { PHOTOS } from "../data/story.js";
import { showEnding } from "../ui/ending.js";
import { startExplore } from "../ui/explore.js";
import { cloudLog } from "../core/cloud.js";

let view = { type: "list", mailId: null };
let unsub = null;
let lastSignature = "";
let hostEl = null;

function signature() {
  return visibleMails()
    .map((m) => `${m.id}:${state.mailRead[m.id] ? 1 : 0}`)
    .join("|");
}

function header(mode) {
  if (mode === "detail" || mode === "compose") {
    return `<div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">${mode === "compose" ? "新邮件" : "邮件"}</div>
      ${
        mode === "compose"
          ? `<button class="header-btn" data-act="send" aria-label="发送">${icon("send")}</button>`
          : `<button class="header-btn" data-act="reply" aria-label="回复">${icon("send")}</button>`
      }
    </div>`;
  }
  return `<header class="app-header">
    <h1>邮件</h1>
    <div class="spacer"></div>
    <button class="header-btn" data-act="refresh" aria-label="刷新">${icon("refresh")}</button>
    <button class="header-btn" data-act="compose" aria-label="写邮件">${icon("plus")}</button>
  </header>`;
}

function renderList() {
  const mails = visibleMails();
  const unread = mailUnreadCount();
  const rows = mails
    .map((m) => {
      const isUnread = !state.mailRead[m.id];
      return `<button class="mail-row${isUnread ? " unread" : ""}${m.anonymous ? " anonymous" : ""}" data-mail="${m.id}">
        <span class="mail-avatar" style="--c1:${m.color};--c2:${shade(m.color)}">${escapeHTML(m.avatar)}</span>
        <span class="mail-main">
          <span class="mail-line">
            <span class="mail-sender">${escapeHTML(m.fromName)}</span>
            <span class="mail-time">${formatClock(m.time)}</span>
          </span>
          <span class="mail-subject">${escapeHTML(m.subject)}</span>
          <span class="mail-snippet">${escapeHTML(m.snippet)}</span>
        </span>
        ${isUnread ? '<span class="mail-unread"></span>' : ""}
      </button>`;
    })
    .join("");

  return `${header("list")}
  <div class="mail-account"><span class="dot"></span><span>zwy2025@wszx.edu.cn</span><span style="margin-left:auto;">收件箱${unread ? ` (${unread})` : ""}</span></div>
  <div class="app-body">
    <div class="mail-list">${rows || '<div class="empty-state">收件箱是空的。</div>'}</div>
  </div>`;
}

function shade(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 34);
  const g = Math.max(0, ((n >> 8) & 255) - 34);
  const b = Math.max(0, (n & 255) - 34);
  return `rgb(${r},${g},${b})`;
}

function attachmentHTML(att) {
  if (att.type === "photo") {
    const photo = PHOTOS.find((p) => p.id === att.photoId);
    return `<button class="attachment" data-attach-photo="${att.photoId}">
      <span class="attachment-thumb photo">${
        photo ? `<img src="${photo.src}" alt="">` : icon("image")
      }</span>
      <span class="attachment-main">
        <span class="attachment-name">${escapeHTML(att.name)}</span>
        <span class="attachment-meta">${escapeHTML(att.meta)} · 点击在相册中查看</span>
      </span>
      <span class="attachment-arrow">›</span>
    </button>`;
  }
  if (att.type === "file") {
    return `<button class="attachment" data-attach-file="${att.fileId}">
      <span class="attachment-thumb file">${icon("zip")}</span>
      <span class="attachment-main">
        <span class="attachment-name">${escapeHTML(att.name)}</span>
        <span class="attachment-meta">${escapeHTML(att.meta)} · 点击在文件管理中打开</span>
      </span>
      <span class="attachment-arrow">›</span>
    </button>`;
  }
  return `<button class="attachment" data-attach-audio="${att.recordingId}">
    <span class="attachment-thumb audio">${icon("mic")}</span>
    <span class="attachment-main">
      <span class="attachment-name">${escapeHTML(att.name)}</span>
      <span class="attachment-meta">${escapeHTML(att.meta)}</span>
    </span>
    <span class="attachment-arrow">›</span>
  </button>`;
}

function inlinePhotosHTML(mail) {
  const photos = (mail.attachments || []).filter((att) => att.type === "photo");
  if (!photos.length) return "";
  return photos
    .map((att) => {
      const photo = PHOTOS.find((p) => p.id === att.photoId);
      return `<button class="mail-inline-photo" data-attach-photo="${att.photoId}">
        ${
          photo
            ? `<img src="${photo.src}" alt="${escapeHTML(att.name)}">`
            : `<span class="mail-inline-missing">${icon("image")} 图片无法预览</span>`
        }
        <span class="mail-inline-caption">${escapeHTML(att.name)} · ${escapeHTML(
          att.meta
        )} · 点击查看原图</span>
      </button>`;
    })
    .join("");
}

function choicesHTML(mail) {
  if (!mail.choices?.length) return "";
  const chosen = state.flags[`mail_choice_${mail.id}`];
  if (chosen) {
    const item = mail.choices.find((c) => c.id === chosen);
    return `<div class="mail-choice-done">你的选择：${escapeHTML(item?.label || chosen)}</div>`;
  }
  return `<div class="mail-choices">
    <div class="mail-choice-label">你要怎么做？</div>
    ${mail.choices
      .map(
        (c) =>
          `<button class="mail-choice-btn" data-mail-choice="${c.id}">${escapeHTML(c.label)}</button>`
      )
      .join("")}
  </div>`;
}

function renderDetail(mailId) {
  const mail = visibleMails().find((m) => m.id === mailId);
  if (!mail) {
    view = { type: "list", mailId: null };
    return renderList();
  }

  const attachments = mail.attachments?.length
    ? `<div class="mail-attachments">
        <div class="mail-attach-label">${mail.attachments.length} 个附件</div>
        ${mail.attachments.map(attachmentHTML).join("")}
      </div>`
    : "";

  const date = formatDateFull(mail.time) + " " + formatClock(mail.time);

  return `${header("detail")}
  <div class="app-body">
    <div class="mail-detail">
      <h2 class="mail-detail-subject">${escapeHTML(mail.subject)}</h2>
      <div class="mail-detail-head">
        <div class="mail-avatar" style="background:linear-gradient(150deg,${mail.color},${shade(
          mail.color
        )});">${escapeHTML(mail.avatar)}</div>
        <div>
          <div class="mail-from">${escapeHTML(mail.fromName)}</div>
          <div class="mail-addr">&lt;${escapeHTML(mail.fromAddr)}&gt;</div>
        </div>
        <div class="mail-date">${date}<br>收件人：我</div>
      </div>
      <div class="mail-body">${linkify(mail.body)}</div>
      ${inlinePhotosHTML(mail)}
      ${attachments}
      ${choicesHTML(mail)}
      <div class="mail-footer-actions">
        <button class="mail-action-btn" data-act="reply">回复</button>
        <button class="mail-action-btn" data-act="forward">转发</button>
      </div>
      <div class="mail-source-note">${
        mail.anonymous
          ? "此邮件来自外部邮箱，未通过学校邮件系统验证。请谨慎点击其中的链接与附件。"
          : "此邮件由万寿区实验中学邮件系统发送。请勿直接回复。"
      }</div>
    </div>
  </div>`;
}

function renderCompose(to = "", subject = "") {
  return `${header("compose")}
  <div class="app-body">
    <div class="compose-form">
      <div class="compose-field"><label>收件人</label><input id="compose-to" value="${escapeHTML(to)}" placeholder="输入邮箱地址" autocomplete="off"></div>
      <div class="compose-field"><label>主题</label><input id="compose-subject" value="${escapeHTML(subject)}" placeholder="主题" autocomplete="off"></div>
      <textarea class="compose-body" id="compose-body" placeholder="正文"></textarea>
      <div class="compose-send"><button data-act="send">发送</button></div>
    </div>
  </div>`;
}

function onChoice(id) {
  if (!view.mailId) return;
  cloudLog("mail-choice", { mail: view.mailId, choice: id });
  commit((s) => {
    s.flags[`mail_choice_${view.mailId}`] = id;
    s.flags[`choice_${id}`] = true;
  });
  render();

  if (view.mailId !== "oldstudent2") {
    setTimeout(() => showEnding(id), 320);
    return;
  }

  if (id === "school") {
    setTimeout(() => startExplore(), 520);
    return;
  }
  if (id === "duty") {
    setTimeout(() => showEnding("duty"), 420);
    return;
  }
  if (id === "delete") {
    setTimeout(() => showEnding("delete"), 420);
  }
}

function render() {
  if (!hostEl) return;
  let html = "";
  if (view.type === "detail") html = renderDetail(view.mailId);
  else if (view.type === "compose") html = renderCompose(view.to, view.subject);
  else html = renderList();

  hostEl.innerHTML = `<div class="app mail-app">${html}</div>`;
}

function openMail(mailId) {
  const mail = visibleMails().find((m) => m.id === mailId);
  if (!mail) return;

  cloudLog("mail-open", { mail: mailId });

  if (!state.mailRead[mailId]) {
    markMailRead(mailId);
  }

  if (mailId === "oldstudent" && !state.flags.readEmail) {
    commit((s) => {
      s.flags.readEmail = true;
      s.flags.emailReadAt = s.t;
    });
    jumpTo(23 * 60 + 38);
  }

  if (mailId === "oldstudent2" && !state.flags.readEmail2) {
    commit((s) => {
      s.flags.readEmail2 = true;
    });
  }

  view = { type: "detail", mailId };
  render();
  hostEl.querySelector(".app-body")?.scrollTo(0, 0);
}

function doSend() {
  const to = hostEl.querySelector("#compose-to")?.value.trim();
  if (!to) {
    toast("请填写收件人");
    return;
  }
  toast("正在发送…", 1000);
  setTimeout(() => {
    toast("发送失败：无法连接邮件服务器");
  }, 1100);
}

function onAct(act) {
  if (act === "back") {
    view = { type: "list", mailId: null };
    render();
    return;
  }
  if (act === "compose") {
    view = { type: "compose", to: "", subject: "" };
    render();
    setTimeout(() => hostEl.querySelector("#compose-to")?.focus(), 120);
    return;
  }
  if (act === "reply" && view.type === "detail") {
    const mail = visibleMails().find((m) => m.id === view.mailId);
    view = {
      type: "compose",
      to: mail?.fromAddr || "",
      subject: mail ? `Re: ${mail.subject}` : ""
    };
    render();
    return;
  }
  if (act === "forward" && view.type === "detail") {
    const mail = visibleMails().find((m) => m.id === view.mailId);
    view = {
      type: "compose",
      to: "",
      subject: mail ? `Fwd: ${mail.subject}` : ""
    };
    render();
    return;
  }
  if (act === "send") {
    doSend();
    return;
  }
  if (act === "refresh") {
    const body = hostEl.querySelector(".mail-list");
    if (body) {
      body.style.opacity = "0.4";
      setTimeout(() => {
        body.style.opacity = "";
        toast("已是最新");
      }, 700);
    }
  }
}

export const mailApp = {
  id: "mail",
  name: "邮件",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    view = { type: "list", mailId: null };

    render();

    const onClick = (e) => {
      const actEl = e.target.closest("[data-act]");
      if (actEl) {
        onAct(actEl.dataset.act);
        return;
      }
      const choice = e.target.closest("[data-mail-choice]");
      if (choice) {
        onChoice(choice.dataset.mailChoice);
        return;
      }
      const row = e.target.closest("[data-mail]");
      if (row) {
        openMail(row.dataset.mail);
        return;
      }
      const photo = e.target.closest("[data-attach-photo]");
      if (photo) {
        openApp("photos", { photoId: photo.dataset.attachPhoto });
        return;
      }
      const audio = e.target.closest("[data-attach-audio]");
      if (audio) {
        openApp("recorder", { recordingId: audio.dataset.attachAudio });
        return;
      }
      const file = e.target.closest("[data-attach-file]");
      if (file) {
        openApp("files", { fileId: file.dataset.attachFile });
        return;
      }
      const link = e.target.closest("[data-open-url]");
      if (link) {
        e.preventDefault();
        openApp("browser", { url: link.dataset.openUrl });
      }
    };

    host.addEventListener("click", onClick);

    lastSignature = signature();
    unsub = subscribe(() => {
      if (view.type !== "list") return;
      const sig = signature();
      if (sig !== lastSignature) {
        lastSignature = sig;
        render();
      }
    });

    if (params.mailId) {
      setTimeout(() => openMail(params.mailId), 80);
    }

    return () => {
      host.removeEventListener("click", onClick);
      if (unsub) unsub();
      unsub = null;
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.mailId) openMail(params.mailId);
  }
};
