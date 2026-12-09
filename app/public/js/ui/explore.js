import { state, commit } from "../core/store.js";
import { showEnding } from "./ending.js";
import { icon } from "./icons.js";
import { toast } from "./toast.js";
import { formatClock } from "../core/util.js";
import { cloudLog } from "../core/cloud.js";

let overlay = null;
let step = "door";
let evidence = false;
let photoTaken = false;

function sceneFor(id) {
  if (id === "door") {
    return {
      time: "00:47",
      title: "3号楼 · 四层",
      lines: [
        "你刷卡进楼。门禁响了一声，没有人抬头。",
        "四层走廊只亮着尽头那盏灯。407 的门关着，门缝底下没有光。",
        "最西边是杂物间的铁门。门牌早就掉了，只剩下两个螺丝孔。"
      ],
      choices: [
        { id: "open", label: "推开杂物间的门" },
        ...(photoTaken ? [] : [{ id: "photo", label: "先拍一张走廊" }]),
        { id: "leave", label: "转身下楼" }
      ]
    };
  }
  if (id === "cabinet") {
    return {
      time: "00:53",
      title: "杂物间",
      lines: [
        "铁门后面没有窗。手机的光扫过去，先照见一排柜子。",
        "第三个柜子的锁是新的，别的都锈死了。",
        "抽屉里有一个牛皮纸信封。里面是一叠复印件，最上面一张是验收单。",
        "验收单的签字日期是 12 月 16 日。验收会开在 12 月 17 日。"
      ],
      choices: [
        { id: "take", label: "把整叠材料带走" },
        { id: "shoot", label: "只拍照留证" },
        { id: "putback", label: "放回原处，先离开" }
      ]
    };
  }
  if (id === "doorShut") {
    return {
      time: "01:04",
      title: "铁门",
      lines: [
        "你听见身后很轻的一声。",
        "铁门合上了。门把手从外面转了一圈。",
        "走廊尽头有人在数数。",
        "一。二。三。"
      ],
      choices: [
        { id: "stand", label: "关掉手机，贴墙站住" },
        { id: "look", label: "回头看一眼" },
        { id: "run", label: "跑向楼梯口" }
      ]
    };
  }
  return {
    time: "05:12",
    title: "天快亮了",
    lines: [
      evidence
        ? "你坐在三层楼梯上，膝盖上压着那叠材料。手机只剩 6%。"
        : "你坐在三层楼梯上，手里什么都没有。手机只剩 6%。",
      "四层很安静。安静得像刚才什么都没发生。",
      "天亮之前，你还可以做一件事。"
    ],
    choices: evidence
      ? [
          { id: "archive", label: "把材料发出去" },
          { id: "hand", label: "交给周老师，等学校处理" },
          { id: "back", label: "原路返回，当作没来过" }
        ]
      : [
          { id: "back", label: "原路返回，当作没来过" },
          { id: "search", label: "再上一次四层" },
          { id: "call", label: "打给校保卫处" }
        ]
  };
}

function syntheticPhoto() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
    <rect width="600" height="800" fill="#080a0e"/>
    <rect x="90" y="210" width="420" height="590" fill="#12161d"/>
    <path d="M90 210 L260 330 L260 800 L90 800 Z" fill="#171c25"/>
    <path d="M510 210 L340 330 L340 800 L510 800 Z" fill="#171c25"/>
    <rect x="260" y="330" width="80" height="470" fill="#0c0f15"/>
    <rect x="283" y="120" width="34" height="46" fill="#c9c2a6" opacity="0.55"/>
    <rect x="150" y="250" width="46" height="70" fill="#0a0c11"/>
    <rect x="404" y="250" width="46" height="70" fill="#0a0c11"/>
    <ellipse cx="300" cy="470" rx="30" ry="66" fill="#050609" opacity="0.85"/>
    <circle cx="300" cy="398" r="19" fill="#050609" opacity="0.9"/>
    <text x="560" y="775" text-anchor="end" font-size="18" fill="#7b8390" font-family="monospace">2025-11-22 00:47</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function closeOverlay() {
  if (!overlay) return;
  overlay.classList.add("is-closing");
  const node = overlay;
  overlay = null;
  setTimeout(() => node.remove(), 240);
}

function endWith(id) {
  commit((s) => {
    s.flags.exploreEnded = true;
    s.flags.exploreEnding = id;
  });
  closeOverlay();
  setTimeout(() => showEnding(id), 260);
}

function choose(id) {
  cloudLog("explore-choice", { choice: id, step });
  if (id === "open") {
    step = "cabinet";
  } else if (id === "photo") {
    photoTaken = true;
    commit((s) => {
      s.cameraShot = {
        src: syntheticPhoto(),
        at: s.t,
        name: "IMG_20251122_0047",
        date: "2025年11月22日 00:47"
      };
      s.flags.explorePhoto = true;
    });
    toast("照片已保存到相册");
  } else if (id === "leave") {
    endWith("school");
    return;
  } else if (id === "take" || id === "shoot") {
    evidence = true;
    commit((s) => {
      s.flags.exploreEvidence = true;
    });
    step = "doorShut";
  } else if (id === "putback") {
    step = "doorShut";
  } else if (id === "stand") {
    step = "dawn";
  } else if (id === "look") {
    const screen = document.getElementById("screen");
    screen?.classList.add("screen-glitch");
    setTimeout(() => screen?.classList.remove("screen-glitch"), 1100);
    toast("走廊尽头没有人。数到四的时候，声音停了。");
    step = "dawn";
  } else if (id === "run") {
    step = "dawn";
  } else if (id === "archive") {
    endWith("archive");
    return;
  } else if (id === "hand") {
    endWith("complicit");
    return;
  } else if (id === "back") {
    endWith("school");
    return;
  } else if (id === "search") {
    endWith("floor4");
    return;
  } else if (id === "call") {
    endWith("duty");
    return;
  }

  render();
}

function render() {
  if (!overlay) return;
  const scene = sceneFor(step);
  overlay.innerHTML = `<div class="explore-sheet">
    <div class="explore-top">
      <span class="explore-time">${scene.time}</span>
      <span class="explore-title">${scene.title}</span>
      <button class="explore-close" data-exp="close" aria-label="离开">${icon("close")}</button>
    </div>
    <div class="explore-body">
      ${scene.lines.map((line) => `<p>${line}</p>`).join("")}
      <div class="explore-choices">
        ${scene.choices
          .map(
            (c, i) =>
              `<button class="explore-choice" data-exp="${c.id}">
                <span class="explore-choice-index">${i + 1}</span>
                <span>${c.label}</span>
              </button>`
          )
          .join("")}
      </div>
    </div>
    <div class="explore-foot">${formatClock(state.t)} · 3号楼</div>
  </div>`;
}

export function startExplore() {
  if (overlay) return;
  cloudLog("explore-start", { t: state.t });
  const root = document.getElementById("overlay-root") || document.body;
  overlay = document.createElement("div");
  overlay.className = "explore-overlay";
  root.appendChild(overlay);

  step = "door";
  photoTaken = !!state.flags.explorePhoto;
  evidence = !!state.flags.exploreEvidence;

  commit((s) => {
    s.flags.exploreStarted = true;
    s.flags.exploreEnded = false;
  });

  overlay.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-exp]");
    if (!btn) return;
    if (btn.dataset.exp === "close") {
      toast("你退出了四层。可以稍后再来。");
      closeOverlay();
      return;
    }
    choose(btn.dataset.exp);
  });

  render();
}

export function isExploring() {
  return !!overlay;
}
