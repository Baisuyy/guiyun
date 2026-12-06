import { state, commit, pushMessage } from "./store.js";
import { MIDNIGHT_SCRIPT, CONTACTS, INCOMING_CALL } from "../data/story.js";
import { notify } from "./notify.js";
import { currentAppId } from "./router.js";
import { startIncomingCall, isCallActive } from "../ui/call.js";
import { showEnding } from "../ui/ending.js";
import { toast } from "../ui/toast.js";

let running = false;
let timer = null;
let callTimer = null;
let idleTimers = [];
let absenceTimers = [];

const IDLE_FIRST_MS = 75000;
const IDLE_SECOND_MS = 45000;
const IDLE_END_MS = 45000;

export function setActiveThread(threadId) {
  window.__wszxActiveThread = threadId || "";
}

function chatIsActive(threadId) {
  return currentAppId() === "messages" && window.__wszxActiveThread === threadId;
}

function typing(on) {
  window.dispatchEvent(
    new CustomEvent("wszx:typing", { detail: { threadId: MIDNIGHT_SCRIPT.threadId, on } })
  );
}

function currentStep() {
  return MIDNIGHT_SCRIPT.steps[state.msg.step] || null;
}

function advance() {
  commit((s) => {
    s.msg.step += 1;
  });
}

function pushThem(text, { sound = false, id = "msg-chen" } = {}) {
  const threadId = MIDNIGHT_SCRIPT.threadId;
  const active = chatIsActive(threadId);
  pushMessage(
    threadId,
    { id: `m-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`, from: "them", text, at: state.t },
    { unread: !active }
  );

  if (!active) {
    notify({
      id,
      app: "messages",
      appName: "信息",
      title: "陈默",
      text,
      target: { app: "messages", threadId },
      silent: !sound
    });
  }
  return active;
}

function notifyIncoming(step, text) {
  pushThem(text, { sound: !!step.notify });
}

function clearIdleTimers() {
  idleTimers.forEach((t) => clearTimeout(t));
  idleTimers = [];
}

function clearAbsenceTimers() {
  absenceTimers.forEach((t) => clearTimeout(t));
  absenceTimers = [];
}

function triggerAbsent() {
  clearIdleTimers();
  clearAbsenceTimers();
  if (state.endings?.absent) return;
  commit((s) => {
    s.flags.absence = true;
    s.flags.absenceAt = s.t;
  });
  showEnding("absent");
}

function scheduleIdleBranch() {
  clearIdleTimers();
  const first = setTimeout(() => {
    if (state.msg.done || state.msg.choice == null) return;
    pushThem("你还在吗");
    const second = setTimeout(() => {
      if (state.msg.done || state.msg.choice == null) return;
      pushThem("我听见你那边有声音");
      const third = setTimeout(() => {
        if (state.msg.done || state.msg.choice == null) return;
        triggerAbsent();
      }, IDLE_END_MS);
      idleTimers.push(third);
    }, IDLE_SECOND_MS);
    idleTimers.push(second);
  }, IDLE_FIRST_MS);
  idleTimers.push(first);
}

function scheduleAbsenceBranch() {
  clearAbsenceTimers();
  const nudge = setTimeout(() => {
    if (state.endings?.absent) return;
    if (state.flags.mail_choice_oldstudent2 || state.flags.exploreStarted) return;
    if (chatIsActive("chen")) {
      scheduleAbsenceBranch();
      return;
    }
    pushThem("走廊里有脚步声。");
    const end = setTimeout(() => {
      if (state.endings?.absent) return;
      if (state.flags.mail_choice_oldstudent2 || state.flags.exploreStarted) return;
      if (chatIsActive("chen")) {
        scheduleAbsenceBranch();
        return;
      }
      triggerAbsent();
    }, 34000);
    absenceTimers.push(end);
  }, 34000);
  absenceTimers.push(nudge);
}

function runNext() {
  if (running) return;
  if (state.msg.done) return;

  const step = currentStep();
  if (!step) {
    finishStory();
    return;
  }

  if (step.type === "choice") {
    running = false;
    commit((s) => {
      s.msg.choice = s.msg.step;
      s.msg.choiceAt = s.t;
    });
    scheduleIdleBranch();
    return;
  }

  running = true;

  const exec = () => {
    if (state.msg.done) {
      running = false;
      return;
    }

    switch (step.type) {
      case "them":
        notifyIncoming(step, step.text);
        advance();
        running = false;
        runNext();
        break;

      case "image":
        commit((s) => {
          s.photosUnlocked.dorm = true;
          s.flags.msgPhoto = true;
        });
        {
          const active = chatIsActive("chen");
          pushMessage(
            "chen",
            {
              id: `m-${Date.now()}-img`,
              from: "them",
              type: "image",
              photoId: step.photoId,
              text: "图片",
              at: state.t
            },
            { unread: !active }
          );
          if (!active) {
            notify({
              id: "msg-chen",
              app: "messages",
              appName: "信息",
              title: "陈默",
              text: "[图片] 宿舍里，被子里有个人形",
              target: { app: "messages", threadId: "chen" },
              silent: true
            });
          }
        }
        advance();
        running = false;
        runNext();
        break;

      case "system":
        pushMessage("chen", {
          id: `m-${Date.now()}-sys`,
          from: "system",
          text: step.text,
          at: state.t
        });
        advance();
        running = false;
        runNext();
        break;

      case "typing":
        typing(true);
        setTimeout(() => {
          typing(false);
          advance();
          running = false;
          runNext();
        }, step.duration || 3000);
        break;

      case "end":
        finishStory();
        break;

      default:
        advance();
        running = false;
        runNext();
    }
  };

  const delay = step.type === "typing" ? 400 : step.delay || 1200;
  timer = setTimeout(exec, delay);
}

export function startMidnightStory() {
  if (state.msg.done) return;
  if (!state.msg.started) {
    commit((s) => {
      s.msg.started = true;
      s.msg.startedAt = s.t;
      s.msg.step = 0;
    });
  }
  if (running) return;
  runNext();
}

export function chooseOption(index) {
  const stepIndex = state.msg.choice;
  if (stepIndex == null) return;
  const step = MIDNIGHT_SCRIPT.steps[stepIndex];
  if (!step || step.type !== "choice") return;
  const option = step.options[index];
  if (!option) return;

  clearIdleTimers();

  pushMessage("chen", {
    id: `m-${Date.now()}-me`,
    from: "me",
    text: option.reply,
    at: state.t,
    status: "delivered"
  });

  commit((s) => {
    s.msg.choice = null;
    s.msg.choiceAt = null;
    s.msg.step = stepIndex + 1;
    if (option.flag) s.flags[option.flag] = true;
  });

  running = true;
  typing(true);
  setTimeout(() => {
    typing(false);
    pushMessage(
      "chen",
      {
        id: `m-${Date.now()}-r`,
        from: "them",
        text: option.response,
        at: state.t
      },
      { unread: !chatIsActive("chen") }
    );
    setTimeout(() => {
      running = false;
      runNext();
    }, 900);
  }, 2100);
}

function finishStory() {
  if (state.msg.done) return;
  commit((s) => {
    s.msg.done = true;
    s.msg.running = false;
    s.msg.choice = null;
    s.msg.choiceAt = null;
    s.msg.endedAt = s.t;
  });
  running = false;
  clearIdleTimers();
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  scheduleIncomingCall(8000);
}

export function scheduleIncomingCall(delay = 8000) {
  if (state.demo.finished || state.demo.callAnswered || state.demo.callDeclined) return;
  if (callTimer) return;

  callTimer = setTimeout(() => {
    callTimer = null;
    if (state.demo.finished || state.demo.callAnswered || state.demo.callDeclined) return;
    if (isCallActive()) {
      scheduleIncomingCall(5000);
      return;
    }
    offerIncomingCall();
  }, delay);
}

function offerIncomingCall() {
  const contact = CONTACTS.find((c) => c.id === INCOMING_CALL.contactId);
  if (!contact) return;

  commit((s) => {
    s.demo.callOffered = true;
  });

  startIncomingCall(contact, INCOMING_CALL, {
    onDecline: () => {
      commit((s) => {
        s.demo.callDeclined = true;
        s.demo.finished = true;
        s.demo.callEndedAt = s.t;
        s.flags.callDeclined = true;
      });
      pushThem("你为什么不接电话。");
      scheduleAbsenceBranch();
    },
    onEnd: (info) => {
      if (info.answered) {
        clearAbsenceTimers();
        commit((s) => {
          s.demo.callAnswered = true;
          s.demo.finished = true;
          s.demo.callEndedAt = s.t;
          s.flags.callAnswered = true;
        });
      }
    }
  });
}

export function resumeStoryOnBoot() {
  if (state.t >= 1440) {
    if (!state.msg.started) {
      startMidnightStory();
    } else if (!state.msg.done) {
      if (state.msg.choice != null) scheduleIdleBranch();
      else runNext();
    } else if (!state.demo.finished) {
      scheduleIncomingCall(2500);
    }
  }
}

export function isStoryRunning() {
  return running;
}

export function clearStoryTimers() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (callTimer) {
    clearTimeout(callTimer);
    callTimer = null;
  }
  clearIdleTimers();
  clearAbsenceTimers();
  running = false;
}
