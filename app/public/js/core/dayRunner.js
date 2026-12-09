/**
 * 白天短信探索。
 * 玩家在白天给李航发消息，让他去不同地点查看；
 * 每条指令过一段时间才回结果，越查越不对劲，第三条之后直接天黑。
 */
import { state, commit, pushMessage } from "./store.js";
import { jumpTo } from "./clock.js";
import { notify } from "./notify.js";
import { currentAppId, openApp } from "./router.js";
import { showEnding } from "../ui/ending.js";
import { startExplore } from "../ui/explore.js";
import { toast } from "../ui/toast.js";
import { DAY_COMMANDS, START_DAY_T, DAY_NIGHT_T } from "../data/story.js";

const THREAD_ID = "lihang";
const NAME = "李航";

const working = new Set();
const timers = new Set();

function later(fn, ms) {
  const id = setTimeout(() => {
    timers.delete(id);
    fn();
  }, ms);
  timers.add(id);
  return id;
}

function chatIsActive() {
  return currentAppId() === "messages" && window.__wszxActiveThread === THREAD_ID;
}

function pushThem(payload, preview) {
  const active = chatIsActive();
  pushMessage(
    THREAD_ID,
    {
      id: `m-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      from: "them",
      at: state.t,
      ...payload
    },
    { unread: !active }
  );

  if (!active) {
    notify({
      id: "msg-lihang",
      app: "messages",
      appName: "信息",
      title: NAME,
      text: preview ?? payload.text ?? "",
      target: { app: "messages", threadId: THREAD_ID }
    });
  }
}

function pushMine(text) {
  pushMessage(THREAD_ID, {
    id: `m-${Date.now()}-me`,
    from: "me",
    text,
    at: state.t,
    status: state.flags.netDown ? "failed" : "delivered"
  });
}

export function isDaytime() {
  if (state.flags.dayNight) return false;
  const m = ((Math.floor(state.t) % 1440) + 1440) % 1440;
  return m >= 6 * 60 && m < 18 * 60 + 30;
}

export function isDayCommandPending() {
  return working.size > 0;
}

function ensureIntro() {
  const thread = state.threads[THREAD_ID];
  if (thread && thread.items.length) return;
  const at = Math.max(state.t, START_DAY_T);
  commit((s) => {
    if (!s.threads[THREAD_ID]) s.threads[THREAD_ID] = { items: [], unread: 0 };
    s.threads[THREAD_ID].items.push(
      { id: "day-intro-1", from: "them", text: "你昨晚没事吧？", at },
      {
        id: "day-intro-2",
        from: "them",
        text: "我今天下午才去学校。要我先帮你去哪儿看看？",
        at: at + 1
      }
    );
  });
}

/** 第二封邮件的「我会回学校」：进入第二天白天。 */
export function startDayTwo() {
  if (state.flags.day2) {
    openApp("messages", { threadId: THREAD_ID });
    return;
  }

  if (state.t < START_DAY_T) jumpTo(START_DAY_T);

  commit((s) => {
    s.flags.day2 = true;
    s.flags.schoolReturn = true;
    s.flags.dayCount = s.flags.dayCount || 0;
    s.flags.dayStartedAt = s.t;
  });

  ensureIntro();

  notify({
    id: "day-lihang",
    app: "messages",
    appName: "信息",
    title: NAME,
    text: "你昨晚没事吧？",
    target: { app: "messages", threadId: THREAD_ID }
  });

  later(() => {
    const cur = currentAppId();
    if (cur === "mail" || cur === "messages") {
      openApp("messages", { threadId: THREAD_ID });
    }
  }, 900);
}

/** 供消息界面渲染快捷指令。 */
export function dayCommandsForUI() {
  if (!state.flags.day2) return [];

  if (state.flags.dayNight) {
    return [
      { id: "explore", label: "去 3 号楼四层", danger: true },
      { id: "leave", label: "回宿舍，装作没看见" }
    ];
  }

  if (!isDaytime()) return [];

  if ((state.flags.dayCount || 0) >= 3) return [];

  return DAY_COMMANDS.filter(
    (c) => !state.flags[c.flag] && !working.has(c.id)
  ).map((c) => ({ id: c.id, label: c.label }));
}

export function sendDayCommand(id) {
  if (!state.flags.day2) return;

  if (state.flags.dayNight) {
    if (id === "explore") startExplore();
    else if (id === "leave") showEnding("school");
    return;
  }

  if (!isDaytime()) {
    toast("天已经黑了，现在发消息也没人回。");
    return;
  }

  const cmd = DAY_COMMANDS.find((c) => c.id === id);
  if (!cmd) return;
  if ((state.flags.dayCount || 0) >= 3) {
    toast("李航没有再回消息。");
    return;
  }
  if (state.flags[cmd.flag] || working.has(cmd.id)) return;
  if (working.size > 0) {
    toast("先等李航回消息。");
    return;
  }

  working.add(cmd.id);
  pushMine(cmd.label);
  later(() => deliver(cmd), 16000 + Math.floor(Math.random() * 7000));
}

function deliver(cmd) {
  working.delete(cmd.id);
  if (!state.flags.day2 || state.flags.dayNight) return;

  const count = (state.flags.dayCount || 0) + 1;
  commit((s) => {
    s.flags[cmd.flag] = true;
    s.flags.dayCount = count;
  });

  pushThem({ text: cmd.reply }, cmd.reply);

  later(() => {
    if (!state.flags.day2 || state.flags.dayNight) return;
    pushThem({ text: cmd.followup }, cmd.followup);

    if (count === 2) {
      later(() => {
        if (state.flags.dayNight) return;
        commit((s) => {
          s.photosUnlocked.corridor = true;
        });
        pushThem(
          { type: "image", photoId: "corridor", text: "图片" },
          "[图片] 这张不是我拍的。"
        );
        later(() => {
          if (state.flags.dayNight) return;
          pushThem({ text: "这张不是我拍的。" }, "这张不是我拍的。");
        }, 1400);
      }, 4600);
    }

    if (count >= 3) {
      later(triggerNightfall, 6500);
    }
  }, 4500);
}

export function triggerNightfall() {
  if (state.flags.dayNight) return;
  working.clear();

  const screen = document.getElementById("screen");
  screen?.classList.add("screen-glitch");

  commit((s) => {
    s.flags.dayNight = true;
    s.flags.dayNightAt = s.t;
  });

  if (state.t < DAY_NIGHT_T) jumpTo(DAY_NIGHT_T);

  setTimeout(() => screen?.classList.remove("screen-glitch"), 1500);

  later(() => pushThem({ text: "天怎么黑了。" }, "天怎么黑了。"), 1200);
  later(
    () => pushThem({ text: "我先回家了。你还在学校？" }, "我先回家了。你还在学校？"),
    3400
  );
  later(
    () => pushThem({ text: "四层的门……刚开了。" }, "四层的门……刚开了。"),
    6200
  );
}
