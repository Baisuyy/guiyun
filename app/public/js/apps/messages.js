import {
  state,
  subscribe,
  markThreadSeen,
  pushMessage
} from "../core/store.js";
import { back as routerBack, openApp } from "../core/router.js";
import {
  THREADS,
  MIDNIGHT_SCRIPT,
  CONTACTS,
  CALL_SCRIPTS,
  PHOTOS
} from "../data/story.js";
import { chooseOption, setActiveThread } from "../core/messageRunner.js";
import {
  dayCommandsForUI,
  sendDayCommand,
  isDayCommandPending
} from "../core/dayRunner.js";
import { startOutgoingCall, isCallActive } from "../ui/call.js";
import { icon } from "../ui/icons.js";
import {
  formatClock,
  chatDateLabel,
  dateKey,
  timeAgoLabel,
  escapeHTML
} from "../core/util.js";
import { playSend } from "../core/audio.js";
import { toast } from "../ui/toast.js";

let hostEl = null;
let view = { type: "list" };
let threadId = null;
let typing = false;
let draft = "";
let unsub = null;
let typingHandler = null;

function threadMeta(id) {
  return THREADS.find((t) => t.id === id);
}

function threadState(id) {
  return state.threads[id] || { items: [], unread: 0 };
}

function sortedThreads() {
  return THREADS.filter((t) => !t.requiresFlag || state.flags[t.requiresFlag])
    .map((t) => ({
      ...t,
      items: threadState(t.id).items,
      unread: threadState(t.id).unread || 0
    }))
    .sort((a, b) => lastAt(b) - lastAt(a));
}

function lastAt(t) {
  const arr = t.items || [];
  return arr.length ? arr[arr.length - 1].at : 0;
}

function listSignature() {
  return THREADS.map((t) => {
    const ts = threadState(t.id);
    const last = ts.items[ts.items.length - 1];
    return `${t.id}:${ts.items.length}:${last ? last.id : ""}:${ts.unread}`;
  }).join("|");
}

function listTime(at) {
  if (!at) return "";
  if (formatClock(at).slice(0, 2) === "00" && at < 60) return "00:00";
  if (dateKey(at) === dateKey(state.t)) return formatClock(at);
  const d = new Date(2025, 10, 21);
  d.setDate(d.getDate() + Math.floor(at / 1440));
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function snippetOf(text) {
  if (!text) return "";
  if (text === "图片") return "[图片]";
  return text.replace(/\n/g, " ");
}

function renderList() {
  const rows = sortedThreads()
    .map((t) => {
      const last = t.items[t.items.length - 1];
      const unread = t.unread;
      return `<button class="conversation-row" data-thread="${t.id}">
        <span class="avatar" style="--c1:${t.color};--c2:${shade(t.color)}">${escapeHTML(t.avatar)}</span>
        <span class="conv-main">
          <span class="conv-top">
            <span class="conv-name">${escapeHTML(t.name)}</span>
            <span class="conv-time">${listTime(last?.at)}</span>
          </span>
          <span class="conv-snippet${unread ? " unread" : ""}">${escapeHTML(
            last ? snippetOf(last.text) : ""
          )}</span>
        </span>
        ${unread ? `<span class="unread-pill">${unread > 99 ? "99+" : unread}</span>` : ""}
      </button>`;
    })
    .join("");

  hostEl.innerHTML = `<div class="app msg-app">
    <header class="app-header">
      <h1>信息</h1>
      <div class="spacer"></div>
      <button class="header-btn" data-act="search" aria-label="搜索">${icon("search")}</button>
    </header>
    <div class="app-body">
      <div class="conversations">${rows}</div>
    </div>
  </div>`;

  setActiveThread("");
}

function shade(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, ((n >> 16) & 255) - 30);
  const g = Math.max(0, ((n >> 8) & 255) - 30);
  const b = Math.max(0, (n & 255) - 30);
  return `rgb(${r},${g},${b})`;
}

function renderChatShell() {
  const meta = threadMeta(threadId);
  if (!meta) {
    view = { type: "list" };
    renderList();
    return;
  }

  hostEl.innerHTML = `<div class="app msg-app">
    <div class="chat">
      <div class="chat-head">
        <button class="header-btn back" data-act="back">${icon("back")}</button>
        <span class="avatar sm" style="--c1:${meta.color};--c2:${shade(meta.color)}">${escapeHTML(
          meta.avatar
        )}</span>
        <div class="chat-title">${escapeHTML(meta.name)}<span class="chat-sub">${escapeHTML(
          meta.subtitle
        )}</span></div>
        <button class="header-btn" data-act="call" aria-label="拨打">${icon("phone")}</button>
        <button class="header-btn" data-act="more" aria-label="更多">${icon("more")}</button>
      </div>
      <div class="chat-body" id="chat-body"></div>
      <div class="day-command-bar" id="day-command-bar" hidden></div>
      <div class="choice-bar" id="choice-bar" hidden></div>
      <div class="chat-composer">
        <button class="composer-btn" data-act="attach" aria-label="附件">${icon("plus")}</button>
        <input class="chat-input" id="chat-input" placeholder="短信" autocomplete="off" value="${escapeHTML(
          draft
        )}">
        <button class="send-btn" id="send-btn" data-act="send" aria-label="发送"${
          draft.trim() ? "" : " disabled"
        }>${icon("send")}</button>
      </div>
    </div>
  </div>`;

  const input = hostEl.querySelector("#chat-input");
  input?.addEventListener("input", (e) => {
    draft = e.target.value;
    const btn = hostEl.querySelector("#send-btn");
    if (btn) btn.disabled = !draft.trim();
  });
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  setActiveThread(threadId);
  renderMessages();
  setTimeout(scrollChat, 30);
}

function messageHTML(msg, prev) {
  if (msg.from === "system") {
    return `<div class="chat-system">${escapeHTML(msg.text)}</div>`;
  }
  const mine = msg.from === "me";
  let bubble = "";
  if (msg.type === "image") {
    const photo = PHOTOS.find((p) => p.id === msg.photoId);
    bubble = `<button class="bubble photo" data-photo="${msg.photoId}">
      ${photo ? `<img src="${photo.src}" alt="图片">` : ""}
    </button>`;
  } else {
    bubble = `<div class="bubble">${escapeHTML(msg.text)}</div>`;
  }

  const time = formatClock(msg.at);
  const status = mine
    ? `<span class="${msg.status === "failed" ? "msg-failed" : ""}">${
        msg.status === "failed" ? "发送失败" : "已送达"
      }</span>`
    : "";

  return `<div class="msg-row${mine ? " me" : ""}">
    <span class="avatar sm" style="--c1:${
      mine ? "#6f7fa1" : threadMeta(threadId)?.color || "#4b5b6d"
    };--c2:#34465c">${mine ? "我" : escapeHTML(threadMeta(threadId)?.avatar || "？")}</span>
    <span class="bubble-wrap">
      ${bubble}
      <span class="msg-meta">${time}${status ? ` · ${status}` : ""}</span>
    </span>
  </div>`;
}

function renderMessages() {
  if (!hostEl || view.type !== "chat") return;
  const body = hostEl.querySelector("#chat-body");
  if (!body) return;

  const items = threadState(threadId).items;
  let html = "";
  let lastDate = "";

  items.forEach((msg, idx) => {
    const dk = dateKey(msg.at);
    if (dk !== lastDate) {
      html += `<div class="chat-time-sep">${chatDateLabel(msg.at, state.t)}</div>`;
      lastDate = dk;
    }
    html += messageHTML(msg, items[idx - 1]);
  });

  if (typing && threadId === "chen") {
    html += `<div class="typing-row"><i></i><i></i><i></i></div>`;
  }

  body.innerHTML = html;
  renderDayCommands();
  renderChoiceBar();
  scrollChat();
}

function renderDayCommands() {
  const bar = hostEl?.querySelector("#day-command-bar");
  if (!bar) return;

  if (threadId !== "lihang") {
    bar.hidden = true;
    bar.innerHTML = "";
    return;
  }

  if (isDayCommandPending()) {
    bar.hidden = false;
    bar.innerHTML = `<span class="day-cmd-note">李航正在路上，等他的消息……</span>`;
    return;
  }

  const cmds = dayCommandsForUI();
  if (!cmds.length) {
    bar.hidden = true;
    bar.innerHTML = "";
    return;
  }

  bar.hidden = false;
  bar.innerHTML = cmds
    .map(
      (c) =>
        `<button class="day-cmd${c.danger ? " danger" : ""}" data-day-command="${c.id}">${escapeHTML(
          c.label
        )}</button>`
    )
    .join("");
}

function scrollChat() {
  const body = hostEl?.querySelector("#chat-body");
  if (body) body.scrollTop = body.scrollHeight;
}

function renderChoiceBar() {
  const bar = hostEl?.querySelector("#choice-bar");
  if (!bar) return;
  const idx = state.msg.choice;
  const step = idx != null ? MIDNIGHT_SCRIPT.steps[idx] : null;

  if (threadId !== "chen" || !step || step.type !== "choice") {
    bar.hidden = true;
    bar.innerHTML = "";
    return;
  }

  bar.hidden = false;
  bar.innerHTML = step.options
    .map(
      (opt, i) =>
        `<button class="choice-btn" data-choice="${i}">${escapeHTML(opt.text)}</button>`
    )
    .join("");
}

function openThread(id) {
  const meta = threadMeta(id);
  if (!meta) return;
  threadId = id;
  view = { type: "chat" };
  draft = "";
  markThreadSeen(id);
  renderChatShell();
}

function sendMessage() {
  if (!hostEl || view.type !== "chat") return;
  const text = draft.trim();
  if (!text) return;

  const failed = !!state.flags.netDown;
  pushMessage(
    threadId,
    {
      id: `m-${Date.now()}-me`,
      from: "me",
      text,
      at: state.t,
      status: failed ? "failed" : "delivered"
    },
    { unread: false }
  );

  draft = "";
  const input = hostEl.querySelector("#chat-input");
  if (input) input.value = "";
  const btn = hostEl.querySelector("#send-btn");
  if (btn) btn.disabled = true;

  playSend();
  if (failed) toast("发送失败，请检查网络连接");
  renderMessages();
}

function choose(i) {
  chooseOption(i);
  renderChoiceBar();
  setTimeout(() => {
    renderMessages();
    scrollChat();
  }, 100);
}

function callContact() {
  if (isCallActive()) {
    toast("当前正在通话中");
    return;
  }
  const meta = threadMeta(threadId);
  const contact = CONTACTS.find((c) => c.id === threadId);
  if (!meta || !contact) return;

  let script;
  if (threadId === "chen") {
    if (state.msg.done) script = CALL_SCRIPTS.chen.after;
    else if (state.flags.netDown) script = CALL_SCRIPTS.chen.busy;
    else script = CALL_SCRIPTS.chen.before;
  } else if (threadId === "mom") {
    script = CALL_SCRIPTS.mom;
  } else if (threadId === "lihang") {
    script = CALL_SCRIPTS.lihang;
  } else {
    script = {
      connectAfter: 2200,
      busy: true,
      busyText: "您拨打的号码暂不提供语音服务。"
    };
  }

  startOutgoingCall(
    {
      ...contact,
      avatar: contact.avatar,
      color: [contact.color, shade(contact.color)]
    },
    script
  );
}

function onAct(act) {
  if (act === "back") {
    if (view.type === "chat") {
      setActiveThread("");
      view = { type: "list" };
      threadId = null;
      draft = "";
      renderList();
    } else {
      routerBack();
    }
    return;
  }
  if (act === "search") {
    toast("暂无搜索结果");
    return;
  }
  if (act === "call") {
    callContact();
    return;
  }
  if (act === "more") {
    toast("暂无更多操作");
    return;
  }
  if (act === "attach") {
    toast("附件功能暂不可用");
    return;
  }
  if (act === "send") {
    sendMessage();
  }
}

export const messagesApp = {
  id: "messages",
  name: "信息",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    view = { type: "list" };
    threadId = null;
    draft = "";
    typing = false;
    renderList();

    const onClick = (e) => {
      const actEl = e.target.closest("[data-act]");
      if (actEl) {
        onAct(actEl.dataset.act);
        return;
      }
      const row = e.target.closest("[data-thread]");
      if (row) {
        openThread(row.dataset.thread);
        return;
      }
      const dayCmd = e.target.closest("[data-day-command]");
      if (dayCmd) {
        sendDayCommand(dayCmd.dataset.dayCommand);
        return;
      }
      const choice = e.target.closest("[data-choice]");
      if (choice) {
        choose(Number(choice.dataset.choice));
        return;
      }
      const photo = e.target.closest("[data-photo]");
      if (photo) {
        openApp("photos", { photoId: photo.dataset.photo });
      }
    };

    host.addEventListener("click", onClick);

    typingHandler = (e) => {
      if (e.detail.threadId !== threadId) return;
      typing = !!e.detail.on;
      renderMessages();
    };
    window.addEventListener("wszx:typing", typingHandler);

    let sig = listSignature();
    unsub = subscribe(() => {
      if (view.type === "list") {
        const next = listSignature();
        if (next !== sig) {
          sig = next;
          renderList();
        }
        return;
      }

      if (threadId && threadState(threadId).unread) {
        markThreadSeen(threadId);
      }
      renderMessages();
    });

    if (params.threadId) {
      setTimeout(() => openThread(params.threadId), 60);
    }

    return () => {
      host.removeEventListener("click", onClick);
      if (typingHandler) window.removeEventListener("wszx:typing", typingHandler);
      typingHandler = null;
      if (unsub) unsub();
      unsub = null;
      setActiveThread("");
      threadId = null;
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.threadId) openThread(params.threadId);
  }
};
