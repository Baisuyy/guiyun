import { state, commit } from "../core/store.js";
import { back as routerBack } from "../core/router.js";
import { icon } from "../ui/icons.js";
import { formatDateFull, formatClock, escapeHTML } from "../core/util.js";
import { confirmDialog } from "../ui/dialog.js";
import { toast } from "../ui/toast.js";

let hostEl = null;
let view = { type: "list" };
let noteId = null;

const CASE_TASKS = [
  {
    id: "mail1",
    label: "读完旧校友的第一封邮件",
    done: () => !!state.flags.readEmail
  },
  {
    id: "mail2",
    label: "读完第二封邮件，确认四楼的位置",
    done: () => !!state.flags.readEmail2
  },
  {
    id: "rec",
    label: "听完 2015-12-18 的录音",
    done: () => !!state.flags.rec2015Played
  },
  {
    id: "zip",
    label: "解开下载目录里的 407_资料.zip",
    done: () => !!state.flags.archiveDecrypted
  },
  {
    id: "fourth",
    label: "去四楼确认那个柜子",
    done: () => !!state.flags.fourthFloor
  }
];

const CASE_CLUES = [
  {
    id: "seal",
    title: "封条照片",
    text: "2015-12-19 06:47，3号楼407。门牌被人擦过。",
    found: () => !!state.flags.readEmail
  },
  {
    id: "rec",
    title: "2015 年录音",
    text: "门从外面锁了。有人在数数。四号床不是没人。",
    found: () => !!state.flags.rec2015Played
  },
  {
    id: "diary",
    title: "日记残页",
    text: "“最里面那间。”“别开窗。”后面的字被水晕开了。",
    found: () => !!state.flags.readEmail2
  },
  {
    id: "site",
    title: "旧站情况说明",
    text: "2015-12-19 08:40 发布，11:02 删除。被涂黑的那句话还没补上。",
    found: () => !!state.flags.hiddenSite
  },
  {
    id: "blog",
    title: "最后一条博客",
    text: "发布于 2015-12-18 23:58。评论区有人叫她“赵敏”。",
    found: () => !!state.flags.oldBlog
  },
  {
    id: "record",
    title: "407 住宿记录",
    text: "四号床空了十年。2025-08-30 由 QDH-004 单独调整。",
    found: () => !!state.flags.room407Record
  },
  {
    id: "acceptance",
    title: "验收单扫描件",
    text: "签字日期比验收会早一天。钢筋数量对不上。原件还在四楼。",
    found: () => !!state.flags.archiveDecrypted
  },
  {
    id: "fourth",
    title: "四层杂物间",
    text: "走廊尽头，没有门牌。铁皮柜上有一个粉笔写的 4。",
    found: () => !!state.flags.fourthFloor
  }
];

function caseDoneCount() {
  return CASE_TASKS.filter((t) => t.done()).length;
}

function caseSnippet() {
  const done = caseDoneCount();
  const next = CASE_TASKS.find((t) => !t.done());
  return `${done} / ${CASE_TASKS.length} 已完成${next ? ` · 下一步：${next.label}` : " · 证据已经齐了"}`;
}

function nowLabel() {
  return `${formatDateFull(state.t)} ${formatClock(state.t)}`;
}

function noteSnippet(n) {
  if (n.auto === "case") return caseSnippet();
  return (n.body || "").replace(/\n/g, " ");
}

function renderList() {
  const notes = state.notes.filter(
    (n) => !n.requiresFlag || state.flags[n.requiresFlag]
  );
  const rows = notes
    .map(
      (n) => `<button class="note-row${n.auto === "case" ? " case-row" : ""}" data-note="${n.id}">
        <div class="note-title">${escapeHTML(n.title || "新备忘录")}</div>
        <div class="note-date">${n.auto === "case" ? "持续更新" : escapeHTML(n.date)}</div>
        <div class="note-snippet">${escapeHTML(noteSnippet(n))}</div>
      </button>`
    )
    .join("");

  hostEl.innerHTML = `<div class="app notes-app">
    <header class="app-header">
      <h1>备忘录</h1>
      <div class="spacer"></div>
      <button class="header-btn" data-act="search" aria-label="搜索">${icon("search")}</button>
      <button class="header-btn" data-act="new" aria-label="新建">${icon("plus")}</button>
    </header>
    <div class="app-body">
      <div class="notes-list">${rows || '<div class="empty-state">没有备忘录。</div>'}</div>
    </div>
  </div>`;
  view = { type: "list" };
  noteId = null;
}

function findNote(id) {
  return state.notes.find((n) => n.id === id);
}

function renderDetail(id) {
  const note = findNote(id);
  if (!note) {
    renderList();
    return;
  }
  noteId = id;
  view = { type: "detail" };

  if (note.auto === "case") {
    const done = caseDoneCount();
    const percent = Math.round((done / CASE_TASKS.length) * 100);
    hostEl.innerHTML = `<div class="app notes-app">
      <div class="sub-header">
        <button class="header-btn back" data-act="back">${icon("back")}</button>
        <div class="sub-title">调查笔记</div>
      </div>
      <div class="app-body">
        <div class="case-file">
          <div class="case-kicker">CASE FILE · 3号楼407</div>
          <h2 class="case-title">林夏 · 2015-12-18</h2>
          <p class="case-intro">你要做的不是证明有鬼。<br>你要找到她还来不及交出去的东西。</p>
          <div class="case-progress"><span style="width:${percent}%"></span></div>
          <div class="case-count">${done} / ${CASE_TASKS.length} 已完成</div>
          <div class="case-section-label">要做的事</div>
          <div class="case-tasks">
            ${CASE_TASKS.map(
              (t) => `<div class="case-task${t.done() ? " done" : ""}">
                <span class="case-check">${t.done() ? icon("check") : ""}</span>
                <span>${escapeHTML(t.label)}</span>
              </div>`
            ).join("")}
          </div>
          <div class="case-section-label">已经找到</div>
          <div class="case-clues">
            ${CASE_CLUES.map(
              (c) => `<div class="case-clue${c.found() ? " on" : ""}">
                <span class="case-dot"></span>
                <div>
                  <b>${c.found() ? escapeHTML(c.title) : "未找到"}</b>
                  <p>${c.found() ? escapeHTML(c.text) : "还缺一块。"}</p>
                </div>
              </div>`
            ).join("")}
          </div>
          <div class="case-foot">证据不会自己开口。你得决定把它交给谁。</div>
        </div>
      </div>
    </div>`;
    return;
  }

  hostEl.innerHTML = `<div class="app notes-app">
    <div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">备忘录</div>
      <button class="header-btn" data-act="delete" aria-label="删除">${icon("trash")}</button>
    </div>
    <div class="app-body">
      <div class="note-detail">
        <div class="note-detail-date">${escapeHTML(note.date)}</div>
        <input class="note-detail-title" id="note-title" value="${escapeHTML(note.title)}" placeholder="标题" autocomplete="off">
        <textarea class="note-detail-body" id="note-body" placeholder="开始输入…">${escapeHTML(
          note.body
        )}</textarea>
      </div>
    </div>
  </div>`;

  const titleEl = hostEl.querySelector("#note-title");
  const bodyEl = hostEl.querySelector("#note-body");

  const save = () => {
    const title = titleEl.value;
    const body = bodyEl.value;
    commit((s) => {
      const n = s.notes.find((x) => x.id === id);
      if (!n) return;
      n.title = title;
      n.body = body;
      n.date = nowLabel();
    });
  };

  titleEl.addEventListener("input", save);
  bodyEl.addEventListener("input", save);
}

function createNote() {
  const id = `n-${Date.now()}`;
  commit((s) => {
    s.notes.unshift({
      id,
      title: "新备忘录",
      date: nowLabel(),
      body: ""
    });
  });
  renderDetail(id);
  setTimeout(() => {
    const title = hostEl?.querySelector("#note-title");
    if (title) {
      title.focus();
      title.select();
    }
  }, 120);
}

function onAct(act) {
  if (act === "back") {
    renderList();
    return;
  }
  if (act === "new") {
    createNote();
    return;
  }
  if (act === "search") {
    toast("搜索备忘录");
    return;
  }
  if (act === "delete" && noteId) {
    const id = noteId;
    confirmDialog({
      title: "删除备忘录？",
      message: "此备忘录将被删除，且无法恢复。",
      confirmText: "删除",
      danger: true
    }).then((ok) => {
      if (!ok) return;
      commit((s) => {
        s.notes = s.notes.filter((n) => n.id !== id);
      });
      renderList();
      toast("已删除");
    });
  }
}

export const notesApp = {
  id: "notes",
  name: "备忘录",
  theme: "light",
  mount(host, params = {}) {
    hostEl = host;
    renderList();

    const onClick = (e) => {
      const act = e.target.closest("[data-act]");
      if (act) {
        onAct(act.dataset.act);
        return;
      }
      const row = e.target.closest("[data-note]");
      if (row) renderDetail(row.dataset.note);
    };
    host.addEventListener("click", onClick);

    if (params.noteId) {
      setTimeout(() => renderDetail(params.noteId), 80);
    }

    return () => {
      host.removeEventListener("click", onClick);
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.noteId) renderDetail(params.noteId);
  }
};
