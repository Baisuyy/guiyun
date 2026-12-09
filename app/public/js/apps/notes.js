import { state, commit, subscribe } from "../core/store.js";
import { back as routerBack } from "../core/router.js";
import { icon } from "../ui/icons.js";
import { formatDateFull, formatClock, escapeHTML } from "../core/util.js";
import { confirmDialog } from "../ui/dialog.js";
import { toast } from "../ui/toast.js";
import { CASE } from "../data/story.js";
import { startExplore } from "../ui/explore.js";

let hostEl = null;
let unsub = null;
let view = { type: "list" };
let noteId = null;

function nowLabel() {
  return `${formatDateFull(state.t)} ${formatClock(state.t)}`;
}

function clueDone(clue) {
  return !!state.flags[clue.flag];
}

// 只显示已完成的线索和下一条，避免提前剧透后面的流程。
function visibleClues() {
  const out = [];
  let foundNext = false;
  for (const c of CASE.clues) {
    if (clueDone(c)) out.push(c);
    else if (!foundNext) {
      out.push(c);
      foundNext = true;
    }
  }
  return out;
}

function visibleObjectives() {
  const out = [];
  let foundNext = false;
  for (const o of CASE.objectives) {
    if (state.flags[o.flag]) out.push(o);
    else if (!foundNext) {
      out.push(o);
      foundNext = true;
    }
  }
  return out;
}

function progress() {
  const done = CASE.clues.filter(clueDone).length;
  return { done, total: CASE.clues.length };
}

function caseRowHTML() {
  if (!state.flags.readEmail) return "";
  const { done, total } = progress();
  const next = CASE.clues.find((c) => !clueDone(c));
  return `<button class="case-row" data-case="1">
    <span class="case-badge">调查</span>
    <span class="case-main">
      <span class="case-title">${CASE.title}</span>
      <span class="case-sub">${next ? `下一步：${next.hint}` : "线索已收集完整"}</span>
    </span>
    <span class="case-progress">${done}/${total}</span>
  </button>`;
}

function renderList() {
  const notes = state.notes.filter(
    (n) => !n.requiresFlag || state.flags[n.requiresFlag]
  );
  const rows = notes
    .map(
      (n) => `<button class="note-row" data-note="${n.id}">
        <div class="note-title">${escapeHTML(n.title || "新备忘录")}</div>
        <div class="note-date">${escapeHTML(n.date)}</div>
        <div class="note-snippet">${escapeHTML((n.body || "").replace(/\n/g, " "))}</div>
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
      <div class="notes-list">
        ${caseRowHTML()}
        <div class="notes-sep">我的备忘录</div>
        ${rows || '<div class="empty-state">没有备忘录。</div>'}
      </div>
    </div>
  </div>`;
  view = { type: "list" };
  noteId = null;
}

function renderCase() {
  const { done, total } = progress();
  const next = CASE.clues.find((c) => !clueDone(c));
  const clues = visibleClues();
  const hidden = CASE.clues.length - clues.length;
  const objectives = visibleObjectives();
  const inExplore =
    state.flags.mail_choice_oldstudent2 === "school" && !state.flags.exploreEnded;

  hostEl.innerHTML = `<div class="app notes-app">
    <div class="sub-header">
      <button class="header-btn back" data-act="back">${icon("back")}</button>
      <div class="sub-title">调查笔记</div>
    </div>
    <div class="app-body">
      <div class="case-detail">
        <div class="case-detail-no">CASE 2015-12-18</div>
        <h2>${CASE.title}</h2>
        <p class="case-intro">${CASE.intro}</p>
        <div class="case-progress-bar"><i style="width:${(done / total) * 100}%"></i></div>
        <div class="case-progress-label">已确认 ${done} / ${total} 条线索</div>

        <div class="case-block-title">你要做的事</div>
        <ol class="case-objectives">
          ${objectives.map((o) => `<li>${escapeHTML(o.label)}</li>`).join("")}
        </ol>

        <div class="case-block-title">线索</div>
        <div class="case-clues">
          ${clues
            .map((c) => {
              const ok = clueDone(c);
              return `<div class="case-clue${ok ? " done" : ""}">
                <span class="case-check">${ok ? icon("check") : ""}</span>
                <span class="case-clue-main">
                  <span class="case-clue-label">${c.label}</span>
                  <span class="case-clue-hint">${ok ? "已记录" : c.hint}</span>
                </span>
              </div>`;
            })
            .join("")}
        </div>
        ${
          hidden > 0
            ? `<div class="case-progress-label">还有 ${hidden} 条线索未解锁</div>`
            : ""
        }

        ${
          next
            ? `<div class="case-next"><b>下一步</b><span>${next.hint}</span></div>`
            : `<div class="case-next done"><b>线索已收集完整</b><span>你可以回学校了。</span></div>`
        }

        ${
          inExplore
            ? `<button class="case-explore-btn" data-act="explore">进入四层</button>`
            : ""
        }
      </div>
    </div>
  </div>`;
  view = { type: "case" };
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
    if (view.type === "detail") renderList();
    else if (view.type === "case") renderList();
    else routerBack();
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
  if (act === "explore") {
    startExplore();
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
      const caseEl = e.target.closest("[data-case]");
      if (caseEl) {
        renderCase();
        return;
      }
      const row = e.target.closest("[data-note]");
      if (row) renderDetail(row.dataset.note);
    };
    host.addEventListener("click", onClick);

    unsub = subscribe(() => {
      if (view.type === "list") renderList();
      else if (view.type === "case") renderCase();
    });

    if (params.noteId) {
      setTimeout(() => renderDetail(params.noteId), 80);
    }

    return () => {
      host.removeEventListener("click", onClick);
      if (unsub) unsub();
      unsub = null;
      hostEl = null;
    };
  },
  navigate(params = {}) {
    if (params.noteId) renderDetail(params.noteId);
  }
};
