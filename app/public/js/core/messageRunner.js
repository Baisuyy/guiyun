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
let idleTimer = null;

const IDLE_FIRST = 52000;
const IDLE_FINAL = 36000;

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

function deliverIncoming(threadId, payload, { headsUp = true } = {}) {
  const active = chatIsActive(threadId);
  pushMessage(
    threadId,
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
      id: `msg-${threadId}`,
      app: "messages",
      title: threadId === "chen" ? "陈默" : "未知号码",
      text: payload.type === "image" ? "[图片]" : payload.text,
      target: { app: "messages", threadId },
      silent: !headsUp,
      vibratePattern: [26, 46, 26]
    });
  }
}

function clearIdle() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

function startIdleTimer(stepIndex) {
  clearIdle();
  idleTimer = setTimeout(() => {
    idleTimer = null;
    if (state.msg.choice !== stepIndex) return;
    deliverIncoming("chen", { text: "你还在吗" });
    idleTimer = setTimeout(() => autoIdleChoice(stepIndex), IDLE_FINAL);
  }, IDLE_FIRST);
}

function autoIdleChoice(stepIndex) {
  idleTimer = null;
  if (state.msg.choice !== stepIndex) return;
  commit((s) => {
    s.msg.choice = null;
    s.msg.step = stepIndex + 1;
    s.flags.ignoredChen = true;
  });
  deliverIncoming("chen", { text: "算了。当我没说。" });
  running = true;
  setTimeout(() => {
    running = false;
    runNext();
  }, 1000);
}

function notifyIncoming(step, text) {
  deliverIncoming(MIDNIGHT_SCRIPT.threadId, { text });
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
    });
    startIdleTimer(state.msg.step);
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
        deliverIncoming("chen", {
          type: "image",
          photoId: step.photoId,
          text: "图片"
        });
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

  clearIdle();
  pushMessage("chen", {
    id: `m-${Date.now()}-me`,
    from: "me",
    text: option.reply,
    at: state.t,
    status: "delivered"
  });

  commit((s) => {
    s.msg.choice = null;
    s.msg.step = stepIndex + 1;
  });

  running = true;
  typing(true);
  setTimeout(() => {
    typing(false);
    deliverIncoming("chen", { text: option.response });
    setTimeout(() => {
      running = false;
      runNext();
    }, 900);
  }, 2100);
}

function finishStory() {
  if (state.msg.done) return;
  clearIdle();
  commit((s) => {
    s.msg.done = true;
    s.msg.running = false;
    s.msg.choice = null;
    s.msg.endedAt = s.t;
  });
  running = false;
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
      });
      deliverIncoming("chen", { text: "你为什么不接电话。" });
      if (state.flags.ignoredChen) {
        setTimeout(() => {
          deliverIncoming("chen", { text: "我上四楼了。" });
          setTimeout(() => {
            deliverIncoming("chen", { text: "你看到这条的时候，别上来。" });
            setTimeout(() => showEnding("absent"), 2600);
          }, 2600);
        }, 1800);
      }
    },
    onEnd: (info) => {
      if (info.answered) {
        commit((s) => {
          s.demo.callAnswered = true;
          s.demo.finished = true;
          s.demo.callEndedAt = s.t;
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
      runNext();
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
  clearIdle();
  running = false;
}

export function triggerIdleBranch() {
  clearIdle();
  commit((s) => {
    s.flags.ignoredChen = true;
  });
  showEnding("absent");
}
