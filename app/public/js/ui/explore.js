import { state, commit } from "../core/store.js";
import { openApp } from "../core/router.js";
import { icon } from "./icons.js";
import { showEnding } from "./ending.js";

let overlay = null;
let stage = "stairs";

function hasArchive() {
  return !!state.flags.archiveDecrypted;
}

function enterFourthFloor() {
  if (!state.flags.fourthFloor) {
    commit((s) => {
      s.flags.fourthFloor = true;
      s.flags.fourthFloorAt = s.t;
    });
  }
}

function glitch(ms = 900) {
  const screen = document.getElementById("screen");
  if (!screen) return;
  screen.classList.add("screen-glitch");
  setTimeout(() => screen.classList.remove("screen-glitch"), ms);
}

function choice(label, action, data = {}) {
  const attrs = Object.entries(data)
    .map(([key, value]) => `data-${key}="${value}"`)
    .join(" ");
  return `<button class="explore-choice" data-explore="${action}" ${attrs}>
    <span>${label}</span><span class="explore-arrow">›</span>
  </button>`;
}

function stageHTML() {
  if (stage === "stairs") {
    return `<div class="explore-kicker">00:47 · 3号楼</div>
      <h2 class="explore-title">楼梯间</h2>
      <p class="explore-text">你从校门口翻进来的时候，门卫室的灯是灭的。<br>3号楼的门禁没有锁。楼梯间的声控灯亮了一下，又灭了。</p>
      <div class="explore-choices">
        ${choice("上四楼", "go", { stage: "corridor" })}
        ${choice("先回407看看", "go", { stage: "room" })}
        ${choice("离开", "close")}
      </div>`;
  }

  if (stage === "room") {
    return `<div class="explore-kicker">00:49 · 407</div>
      <h2 class="explore-title">四号床</h2>
      <p class="explore-text">407 的门虚掩着。陈默的床铺是空的，被子叠得很整齐。<br>你的四号床上，被子鼓起一个人形。你没有开灯。</p>
      <div class="explore-choices">
        ${choice("上四楼", "go", { stage: "corridor" })}
        ${choice("关上门，下楼", "close")}
      </div>`;
  }

  if (stage === "corridor") {
    enterFourthFloor();
    return `<div class="explore-kicker">00:52 · 3号楼四层</div>
      <h2 class="explore-title">走廊</h2>
      <p class="explore-text">四层比楼下冷。走廊尽头的灯亮着，其他门都关着。<br>空气里有旧木头和铁锈的味道。407 在楼下，这一层没有门牌。</p>
      <div class="explore-choices">
        ${choice("去最里面那间", "go", { stage: "door" })}
        ${choice("挨个推门", "doors")}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "doors") {
    return `<div class="explore-kicker">00:54 · 四层走廊</div>
      <h2 class="explore-title">401 — 406</h2>
      <p class="explore-text">401、402、403……每一扇门都锁着。<br>你推到407的时候，门把手是热的。门里有人敲了三下。</p>
      <div class="explore-choices">
        ${choice("继续往最里面走", "go", { stage: "door" })}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "door") {
    return `<div class="explore-kicker">00:56 · 走廊尽头</div>
      <h2 class="explore-title">没有门牌</h2>
      <p class="explore-text">铁门比走廊里其他的门都新，门缝里透出一股冷气。<br>门锁是坏的。你贴上去听，里面很安静。<br>安静得像有人也贴着门在听你。</p>
      <div class="explore-choices">
        ${choice("推门", "go", { stage: "locker" })}
        ${choice("敲门", "knock")}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "locked") {
    return `<div class="explore-kicker">00:57 · 走廊尽头</div>
      <h2 class="explore-title">锁着</h2>
      <p class="explore-text">门锁着。你想起压缩包里的平面图——<br>钥匙由总务处保管，值班室没有备份。<br>你还没有打开那个压缩包。</p>
      <div class="explore-choices">
        ${choice("回去解压 407_资料.zip", "files")}
        ${choice("再试一次", "go", { stage: "door" })}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "knock") {
    return `<div class="explore-kicker">00:57 · 走廊尽头</div>
      <h2 class="explore-title">门后</h2>
      <p class="explore-text">里面没有回应。<br>但门后的呼吸声停了一下。<br>然后，有什么东西从门底慢慢缩了回去。</p>
      <div class="explore-choices">
        ${choice("推门", "go", { stage: "locker" })}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "locker") {
    return `<div class="explore-kicker">01:01 · 杂物间</div>
      <h2 class="explore-title">铁皮柜</h2>
      <p class="explore-text">门开了。杂物间里堆着旧课桌和拆下来的床板。<br>最里面有一个铁皮柜，柜门上用粉笔写着一个很小的数字：4。<br>柜子没有锁。</p>
      <div class="explore-choices">
        ${
          hasArchive()
            ? choice("打开柜子", "openLocker")
            : choice("把最上面那叠纸抽出来", "blind")
        }
        ${choice("先看清楚周围", "lookAround")}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "blind") {
    return `<div class="explore-kicker">01:02 · 杂物间</div>
      <h2 class="explore-title">一叠旧试卷</h2>
      <p class="explore-text">柜子里塞满了旧试卷、课表和断掉的扫帚柄。<br>你分不清哪一叠才是验收单。<br>你还没有打开过那个压缩包。</p>
      <div class="explore-choices">
        ${choice("把最上面那叠带走", "ending", { id: "school" })}
        ${choice("回去解压 407_资料.zip", "files")}
        ${choice("下楼", "close")}
      </div>`;
  }

  if (stage === "look") {
    return `<div class="explore-kicker">01:02 · 杂物间</div>
      <h2 class="explore-title">门是朝外开的</h2>
      <p class="explore-text">你回头。<br>走廊里没有人。<br>但你进来的时候，这扇门是朝外开的。现在它关上了。</p>
      <div class="explore-choices">
        ${choice("打开柜子", "openLocker")}
        ${choice("去开门", "doorShut")}
      </div>`;
  }

  if (stage === "doorShut") {
    return `<div class="explore-kicker">01:03 · 杂物间</div>
      <h2 class="explore-title">推不开</h2>
      <p class="explore-text">门从外面锁了。<br>你听见走廊里有人数数。<br>一。二。三。</p>
      <div class="explore-choices">
        ${choice("打开柜子", "openLocker")}
      </div>`;
  }

  return `<div class="explore-kicker">01:04 · 杂物间</div>
    <h2 class="explore-title">柜子里</h2>
    <p class="explore-text">柜子里有一个防水袋。<br>里面是验收单的原件，还有三份复印件。<br>袋子下面压着一部旧手机，屏幕亮着，停在你和陈默的聊天界面。<br>最下面一条是刚刚发的：<br>“你到了吗。”</p>
    <p class="explore-text">你的手机在口袋里震了一下。</p>
    <div class="explore-choices">
      ${
        hasArchive()
          ? choice("把验收单拿走，发给教育局", "ending", { id: "archive" })
          : choice("把整叠纸带回去", "ending", { id: "school" })
      }
      ${choice("接起柜子里的电话", "ending", { id: "absent" })}
      ${choice("打值班室电话", "ending", { id: "line" })}
      ${choice("把东西放回去，下楼", "ending", { id: "school" })}
    </div>`;
}

function render() {
  if (!overlay) return;
  const card = overlay.querySelector(".explore-card");
  if (!card) return;
  card.innerHTML = `<button class="explore-close" data-explore="close" aria-label="关闭">${icon(
    "close"
  )}</button>
  <div class="explore-stamp">3号楼 · 四层</div>
  ${stageHTML()}`;
}

function close() {
  if (!overlay) return;
  overlay.classList.add("explore-closing");
  const el = overlay;
  overlay = null;
  setTimeout(() => el.remove(), 240);
}

export function startExploration() {
  if (overlay) return;
  const root = document.getElementById("overlay-root");
  if (!root) return;

  stage = "stairs";
  overlay = document.createElement("div");
  overlay.className = "explore-overlay";
  overlay.innerHTML = '<div class="explore-card"></div>';
  root.appendChild(overlay);
  render();
  glitch(420);

  overlay.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-explore]");
    if (!btn) return;
    const action = btn.dataset.explore;

    if (action === "close") {
      close();
      return;
    }
    if (action === "go") {
      stage = btn.dataset.stage;
      render();
      return;
    }
    if (action === "doors") {
      stage = "doors";
      render();
      return;
    }
    if (action === "knock") {
      stage = "knock";
      render();
      return;
    }
    if (action === "locked") {
      stage = "locked";
      render();
      return;
    }
    if (action === "lookAround") {
      stage = "look";
      render();
      return;
    }
    if (action === "blind") {
      stage = "blind";
      render();
      return;
    }
    if (action === "doorShut") {
      stage = "doorShut";
      glitch(700);
      render();
      return;
    }
    if (action === "openLocker") {
      stage = "open";
      glitch(1100);
      render();
      setTimeout(() => {
        const screen = document.getElementById("screen");
        screen?.classList.add("flicker");
        setTimeout(() => screen?.classList.remove("flicker"), 900);
      }, 260);
      return;
    }
    if (action === "files") {
      close();
      openApp("files", { folder: "Download" });
      return;
    }
    if (action === "ending") {
      const id = btn.dataset.id;
      close();
      setTimeout(() => showEnding(id), 260);
    }
  });
}
