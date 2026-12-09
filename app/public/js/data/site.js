// 万寿区实验中学官网 / 万寿树下论坛存档
// 所有页面均为本地静态内容，通过 data-web 属性在浏览器应用内跳转。

export const URLS = {
  schoolHome: "https://www.wszx.edu.cn/",
  schoolNews: "https://www.wszx.edu.cn/news/",
  schoolNotice: "https://www.wszx.edu.cn/notice/",
  schoolAbout: "https://www.wszx.edu.cn/about/",
  schoolHistory: "https://www.wszx.edu.cn/about/history.html",
  schoolContact: "https://www.wszx.edu.cn/contact.html",
  swapNews: "https://www.wszx.edu.cn/news/2016-08-26.html",
  fireNews: "https://www.wszx.edu.cn/news/2015-12-21.html",
  gymNews: "https://www.wszx.edu.cn/news/2015-12-17.html",
  safetyNotice: "https://www.wszx.edu.cn/notice/2025-11-20.html",
  closureNotice: "https://www.wszx.edu.cn/notice/2025-11-24.html",
  oldHome: "https://www.wszx.edu.cn/old/2015/",
  old1218: "https://www.wszx.edu.cn/old/2015/news/2015-12-18.html",
  oldRoom407: "https://www.wszx.edu.cn/old/2015/room407.html",
  oldDiag: "https://www.wszx.edu.cn/old/2015/diag.html",
  blogLinxia: "https://blog.sina.com.cn/linxia2015",
  companySite: "https://www.wanshoujg.com/",
  creepy404: "https://www.wszx.edu.cn/404/404/404.html",
  forumHome: "https://bbs.wszx.edu.cn/",
  forum407: "https://bbs.wszx.edu.cn/archiver/tid-20151218.html",
  forumSwap: "https://bbs.wszx.edu.cn/thread-20160826.html",
  forumGym: "https://bbs.wszx.edu.cn/archiver/tid-20151217.html",
  forumNovel: "https://bbs.wszx.edu.cn/thread-20251119.html",
  novelHome: "https://www.wandianzw.com/book/40371/",
  novelChapter: (n) => `https://www.wandianzw.com/book/40371/${n}.html`,
  wanso: "https://m.wanso.com/s",
  portal: "https://portal.wszx.edu.cn/",
  portalStaff: "https://portal.wszx.edu.cn/staff",
  portalForgot: "https://portal.wszx.edu.cn/staff/forgot",
  studentHome: "https://portal.wszx.edu.cn/student/home",
  staffHome: "https://portal.wszx.edu.cn/staff/home",
  staffAcceptance: "https://portal.wszx.edu.cn/staff/acceptance",
  archive: "https://archive.wszx.edu.cn/"
};

const link = (url, text, cls = "") =>
  `<a href="#" data-web="${url}"${cls ? ` class="${cls}"` : ""}>${text}</a>`;

const officialNav = (active) => {
  const items = [
    ["home", URLS.schoolHome, "首页"],
    ["about", URLS.schoolAbout, "学校概况"],
    ["news", URLS.schoolNews, "校园新闻"],
    ["notice", URLS.schoolNotice, "通知公告"],
    ["party", "https://www.wszx.edu.cn/party/", "党群工作"],
    ["edu", "https://www.wszx.edu.cn/edu/", "教育教学"],
    ["portal", URLS.portal, "校园门户"],
    ["forum", URLS.forumHome, "校园论坛"]
  ];
  return `<nav class="off-nav"><div class="web-wrap">${items
    .map(
      ([key, url, label]) =>
        `<a href="#" data-web="${url}" class="${active === key ? "active" : ""}">${label}</a>`
    )
    .join("")}</div></nav>`;
};

const officialShell = (active, title, inner) => `
<div class="web-page off-page">
  <div class="off-top-strip">
    <div class="web-wrap">
      <span>欢迎访问万寿区实验中学网站</span>
      <span>2025年11月21日 星期五</span>
    </div>
  </div>
  <header class="off-masthead">
    <div class="web-wrap">
      <div class="off-emblem">万</div>
      <div class="off-title">
        <h1>万寿区实验中学</h1>
        <p>WANSHOU EXPERIMENTAL MIDDLE SCHOOL</p>
      </div>
      <form class="off-search" data-web-search="official">
        <input name="q" placeholder="请输入关键词" autocomplete="off" />
        <button type="submit">搜索</button>
      </form>
    </div>
  </header>
  ${officialNav(active)}
  ${inner}
  <footer class="off-footer">
    <p>版权所有 © 万寿区实验中学　地址：万寿区文华路17号　电话：0516-88074000</p>
    <p>备案号：苏ICP备05021407号　建议使用 IE8.0 以上浏览器浏览本站</p>
    <p>本网站由学校信息中心维护　最后更新：2025-11-20</p>
  </footer>
</div>`;

const banner = `
<div class="off-banner">
  <div class="off-banner-inner">
    <p class="off-banner-en">WANSHOU EXPERIMENTAL MIDDLE SCHOOL</p>
    <h2>厚德　笃学　求实　创新</h2>
    <p>建校于1958年 · 江苏省示范性普通高中</p>
  </div>
</div>`;

const quickLinks = `
<div class="off-panel">
  <div class="off-panel-head"><h2>校园服务</h2></div>
  <div class="off-quick-grid">
    <a class="off-quick" href="#" data-web="https://www.wszx.edu.cn/service/score.html"><span>分</span>成绩查询</a>
    <a class="off-quick" href="#" data-web="https://www.wszx.edu.cn/service/card.html"><span>卡</span>校园卡</a>
    <a class="off-quick" href="#" data-web="https://www.wszx.edu.cn/service/library.html"><span>书</span>图书馆</a>
    <a class="off-quick" href="#" data-web="${URLS.schoolNotice}"><span>通</span>通知公告</a>
    <a class="off-quick" href="#" data-web="${URLS.schoolHistory}"><span>史</span>校史沿革</a>
    <a class="off-quick" href="#" data-web="${URLS.forumHome}"><span>坛</span>旧版论坛</a>
  </div>
</div>`;

const homeSide = `
${quickLinks}
<div class="off-panel">
  <div class="off-panel-head"><h2>校史沿革</h2>${link(URLS.schoolHistory, "更多")}</div>
  <div class="off-history-list">
    <div class="off-history-item"><b>2016-08</b>　学校完成学生宿舍楼功能调整，3号楼与4号楼互换。</div>
    <div class="off-history-item"><b>2015-12</b>　体育馆加固改造工程通过验收；同月开展冬季消防安全演练。</div>
    <div class="off-history-item"><b>2012-09</b>　新教学楼投入使用。</div>
    <div class="off-history-item"><b>1958-09</b>　万寿区实验中学建校。</div>
  </div>
</div>
<div class="off-panel">
  <div class="off-panel-head"><h2>学校简介</h2></div>
  <div class="off-intro">
    万寿区实验中学始建于1958年，现有教学班42个，在校学生2186人，教职工176人。学校坚持“厚德、笃学、求实、创新”的校训，先后获得江苏省示范性普通高中、万寿区文明校园等称号。
  </div>
</div>`;

export const officialHome = () =>
  officialShell(
    "home",
    "万寿区实验中学",
    `${banner}
  <div class="off-body">
    <div>
      <section class="off-panel">
        <div class="off-panel-head"><h2>校园新闻</h2>${link(URLS.schoolNews, "更多")}</div>
        <div class="off-news-list">
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-18.html", "我校举行2025年秋季田径运动会")}<time>2025-11-18</time></div>
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-14.html", "高三年级召开期中总结会")}<time>2025-11-14</time></div>
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-06.html", "我校开展实验室安全专项检查")}<time>2025-11-06</time></div>
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-10-29.html", "家校共育：高一年级家长开放日")}<time>2025-10-29</time></div>
          <div class="off-news-item">${link(URLS.gymNews, "我校体育馆加固改造工程通过验收")}<time>2015-12-17</time></div>
        </div>
      </section>
      <section class="off-panel">
        <div class="off-panel-head"><h2>通知公告</h2>${link(URLS.schoolNotice, "更多")}</div>
        <div class="off-notice-list">
          <div class="off-notice-item"><span class="notice-tag">最新</span>${link(URLS.safetyNotice, "关于开展2025年冬季校园安全隐患排查的通知")}<br><time style="font-family:var(--font-forum);font-size:9.5px;color:#aaa;">2025-11-20</time></div>
          <div class="off-notice-item"><span class="notice-tag">后勤</span>${link(URLS.closureNotice, "关于3号楼四层临时封闭检修的通知")}<br><time style="font-family:var(--font-forum);font-size:9.5px;color:#aaa;">2025-11-24</time></div>
          <div class="off-notice-item"><span class="notice-tag">教务</span>${link("https://www.wszx.edu.cn/notice/2025-11-12.html", "2025—2026学年第一学期期中考试安排")}<br><time style="font-family:var(--font-forum);font-size:9.5px;color:#aaa;">2025-11-12</time></div>
          <div class="off-notice-item"><span class="notice-tag">历史</span>${link(URLS.swapNews, "关于学生宿舍楼功能调整的说明")}<br><time style="font-family:var(--font-forum);font-size:9.5px;color:#aaa;">2016-08-25</time></div>
        </div>
      </section>
      <section class="off-panel">
        <div class="off-panel-head"><h2>历史新闻回顾</h2></div>
        <div class="off-news-list">
          <div class="off-news-item">${link(URLS.fireNews, "我校开展冬季消防安全演练")}<time>2015-12-21</time></div>
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2015-11-30.html", "万寿区中学生篮球联赛在我校举行")}<time>2015-11-30</time></div>
          <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2015-09-10.html", "我校举行2015年秋季开学典礼")}<time>2015-09-10</time></div>
        </div>
      </section>
    </div>
    <aside>${homeSide}</aside>
  </div>`
  );

const articleShell = (active, title, meta, body) =>
  officialShell(
    active,
    title,
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; ${title}</div>
  <div class="off-inner">
    <article class="off-article">
      <h1 class="off-article-title">${title}</h1>
      <div class="off-article-meta">${meta}</div>
      <div class="off-article-body">${body}</div>
      <div class="off-article-nav">
        <span>【${link(URLS.schoolHome, "打印页面")}】</span>
        <span>【${link(URLS.schoolHome, "关闭窗口")}】</span>
      </div>
    </article>
  </div>`
  );

export const officialSwapNews = () =>
  articleShell(
    "notice",
    "关于学生宿舍楼功能调整的说明",
    "来源：总务处　发布时间：2016-08-25　浏览：6,218",
    `<p class="off-lead">为进一步改善学生住宿条件，经学校研究并报区教育局批准，我校于2016年暑期对3号楼、4号楼学生宿舍楼进行功能调整。</p>
     <p>原3号楼（女生宿舍）调整为男生宿舍，原4号楼（男生宿舍）调整为女生宿舍。调整后，3号楼南侧采光条件得到改善，4号楼新增独立洗漱间。</p>
     <p>本次调整涉及床位共计624个，已于8月20日前全部完成搬迁与消杀工作。请各年级住宿生按照新分配的寝室号入住，不得私自调换。</p>
     <p>3号楼、4号楼层高、房型不同，部分寝室家具由学校统一更换。如发现设施损坏，请及时联系总务处维修。</p>
     <p>特此说明。</p>
     <p class="off-sign">万寿区实验中学　总务处<br>2016年8月25日</p>
     <p style="margin-top:22px;font-family:var(--font-forum);font-size:11px;color:#999;text-indent:0;">相关阅读：${link(URLS.fireNews, "我校开展冬季消防安全演练（2015-12-21）")}</p>`
  );

export const officialFireNews = () =>
  articleShell(
    "news",
    "我校开展冬季消防安全演练",
    "来源：保卫科　发布时间：2015-12-21　浏览：1,047",
    `<p>为进一步增强师生消防安全意识，提高应对突发火灾的应急处置能力，12月21日下午，我校组织全体住宿生开展冬季消防安全演练。</p>
     <p>演练分为疏散逃生、灭火器使用和宿舍安全隐患排查三个环节。下午4时10分，警报声响起，各楼层生活老师迅速到位，组织学生按照预定路线有序撤离至操场。整个疏散过程用时3分42秒。</p>
     <p>演练结束后，保卫科对各宿舍楼消防通道、应急照明和用电线路进行了检查。生活老师对3号楼各寝室进行了夜间巡查，重点提醒学生不得使用大功率电器，不得私拉乱接电线。</p>
     <p>冬季是火灾高发期。学校将持续开展宿舍安全检查，请同学们自觉遵守宿舍管理规定，共同维护安全的住宿环境。</p>
     <p class="off-sign">万寿区实验中学　保卫科<br>2015年12月21日</p>`
  );

export const officialSafetyNotice = () =>
  articleShell(
    "notice",
    "关于开展2025年冬季校园安全隐患排查的通知",
    "来源：总务处　发布时间：2025-11-20　浏览：326",
    `<p>各部门、各年级组：</p>
     <p>为切实做好冬季校园安全工作，学校决定于11月21日至11月30日在全校范围内开展安全隐患排查。现将有关事项通知如下：</p>
     <p>一、重点检查学生宿舍用电、门窗、消防通道及应急照明设施。3号楼、4号楼住宿学生请积极配合检查，不得在寝室使用热得快、电热毯等大功率电器。</p>
     <p>二、周末留宿学生须于22:30前返回寝室。夜间如遇突发情况，请及时联系值班室（内线8014）。</p>
     <p>三、各班于11月24日前完成安全主题班会，并将记录交年级组存档。</p>
     <p>特此通知。</p>
     <p class="off-sign">万寿区实验中学　总务处<br>2025年11月20日</p>`
  );

export const officialGymNews = () =>
  articleShell(
    "news",
    "我校体育馆加固改造工程通过验收",
    "来源：总务处　发布时间：2015-12-17　浏览：892",
    `<p class="off-lead">12月17日下午，区教育局、区住建局联合验收组对我校体育馆加固改造工程进行竣工验收。学校分管副校长赵广利、总务处主任钱德海及施工、监理单位代表参加验收。</p>
     <p>体育馆建于1994年，西侧看台及屋面结构存在老化问题。本次加固工程于2015年7月开工，总投资286万元，主要施工内容包括看台梁柱加固、屋面防水及消防设施更新。施工单位为万寿建工集团有限公司。项目编号：2015-JG-1218。</p>
     <p>验收组听取了建设、施工、监理三方汇报，查阅了工程资料，并到现场抽查了梁柱截面与消防通道。验收组认为，工程资料基本齐全，施工质量符合设计要求，同意通过验收。</p>
     <p>赵广利副校长表示，学校将以此为契机，进一步加强校舍安全管理，为师生提供更加安全的学习生活环境。</p>
     <p class="off-sign">万寿区实验中学　总务处<br>2015年12月17日</p>
     <p style="margin-top:22px;font-family:var(--font-forum);font-size:11px;color:#999;text-indent:0;">相关阅读：${link(URLS.forumGym, "校园论坛：体育馆西侧为什么封了（存档）")}</p>`
  );

export const officialClosureNotice = () =>
  articleShell(
    "notice",
    "关于3号楼四层临时封闭检修的通知",
    "来源：总务处　发布时间：2025-11-24　浏览：41",
    `<p>3号楼住宿学生：</p>
     <p>因3号楼四层供电线路及给排水管道老化，学校定于11月24日至12月5日对407—412寝室及四层走廊进行封闭检修。检修期间，该区域停止供水供电。</p>
     <p>原住407—412寝室的学生，请于11月23日18:00前将个人物品搬至3号楼二层临时寝室，具体床位由生活老师统一安排。</p>
     <p>检修期间，四层西侧安全出口临时封闭，请勿进入施工区域。给您带来的不便，敬请谅解。</p>
     <p class="off-sign">万寿区实验中学　总务处<br>2025年11月24日</p>
     <p style="margin-top:22px;font-family:var(--font-forum);font-size:11px;color:#999;text-indent:0;">注：本通知已于11月22日提前张贴于3号楼一层公告栏。</p>`
  );

export const officialHistory = () =>
  officialShell(
    "about",
    "校史沿革",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; ${link(URLS.schoolAbout, "学校概况")} &gt; 校史沿革</div>
  <div class="off-inner">
    <article class="off-article">
      <h1 class="off-article-title">万寿区实验中学校史沿革</h1>
      <div class="off-article-meta">资料来源：校史办公室　更新时间：2025-10-08</div>
      <div class="off-timeline">
        <div class="off-timeline-item"><b>1958年</b>万寿县第二初级中学建校，借用文华路民房办学。</div>
        <div class="off-timeline-item"><b>1979年</b>迁入现址，更名为万寿区实验中学。</div>
        <div class="off-timeline-item"><b>1994年</b>3号学生宿舍楼建成，为四层砖混结构，初期为女生宿舍。</div>
        <div class="off-timeline-item"><b>2003年</b>被评为江苏省示范性普通高中。</div>
        <div class="off-timeline-item"><b>2012年</b>新教学楼投入使用，办学条件进一步改善。</div>
        <div class="off-timeline-item"><b>2016年8月</b>完成学生宿舍楼功能调整，3号楼由女生宿舍调整为男生宿舍，4号楼由男生宿舍调整为女生宿舍。</div>
        <div class="off-timeline-item"><b>2021年</b>完成宿舍楼外墙保温改造，更新床铺与储物柜。</div>
        <div class="off-timeline-item"><b>2025年</b>学校现有教学班42个，在校学生2186人。</div>
      </div>
      <p style="margin-top:18px;font-family:var(--font-forum);font-size:10.5px;color:#999;text-indent:0;">注：校史资料由各部门提供，如有出入，以档案室原件为准。</p>
    </article>
  </div>`
  );

export const officialAbout = () =>
  officialShell(
    "about",
    "学校概况",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 学校概况</div>
  <div class="off-inner">
    <article class="off-article">
      <h1 class="off-article-title">万寿区实验中学简介</h1>
      <div class="off-article-meta">更新时间：2025-09-01</div>
      <div class="off-article-body">
        <p>万寿区实验中学始建于1958年，是一所公办全日制普通高中。学校坐落于万寿区文华路17号，占地126亩，建筑面积5.8万平方米。</p>
        <p>学校现有教学班42个，在校学生2186人，教职工176人，其中高级教师58人，市区级骨干教师41人。学校坚持“厚德、笃学、求实、创新”的校训，形成了“严谨、勤奋、和谐、进取”的校风。</p>
        <p>学校建有教学楼、实验楼、图书馆、体育馆和3号、4号两栋学生宿舍楼，住宿床位1248个。学生宿舍实行封闭式管理，生活老师24小时值班。</p>
        <p style="margin-top:18px;">${link(URLS.schoolHistory, "查看校史沿革")}</p>
      </div>
    </article>
  </div>`
  );

export const officialContact = () =>
  officialShell(
    "home",
    "联系我们",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 联系我们</div>
  <div class="off-inner">
    <article class="off-article">
      <h1 class="off-article-title">联系我们</h1>
      <div class="off-article-meta">校办公室　2025-09-01</div>
      <div class="off-article-body">
        <p>学校地址：江苏省万寿区文华路17号</p>
        <p>邮政编码：221000</p>
        <p>联系电话：0516-88074000（校办公室）</p>
        <p>招生咨询：0516-88074012</p>
        <p>宿舍值班室：内线8014　外线 0516-88074014</p>
        <p>电子邮箱：office@wszx.edu.cn</p>
        <p style="margin-top:18px;font-family:var(--font-forum);font-size:11px;color:#999;">来访请提前与校办公室预约。校园实行封闭管理，外来车辆不得入内。</p>
      </div>
    </article>
  </div>`
  );

export const officialNewsList = () =>
  officialShell(
    "news",
    "校园新闻",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 校园新闻</div>
  <div class="off-inner">
    <div class="off-list-page">
      <div class="off-panel-head"><h2>校园新闻</h2><span style="font-family:var(--font-forum);font-size:10px;color:#aaa;">共 126 条</span></div>
      <div class="off-news-list">
        <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-18.html", "我校举行2025年秋季田径运动会")}<time>2025-11-18</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-14.html", "高三年级召开期中总结会")}<time>2025-11-14</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-11-06.html", "我校开展实验室安全专项检查")}<time>2025-11-06</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-10-29.html", "家校共育：高一年级家长开放日")}<time>2025-10-29</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/news/2025-10-16.html", "我校学生在省中学生作文大赛中获奖")}<time>2025-10-16</time></div>
        <div class="off-news-item">${link(URLS.gymNews, "我校体育馆加固改造工程通过验收")}<time>2015-12-17</time></div>
        <div class="off-news-item">${link(URLS.fireNews, "我校开展冬季消防安全演练")}<time>2015-12-21</time></div>
      </div>
    </div>
  </div>`
  );

export const officialNoticeList = () =>
  officialShell(
    "notice",
    "通知公告",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 通知公告</div>
  <div class="off-inner">
    <div class="off-list-page">
      <div class="off-panel-head"><h2>通知公告</h2><span style="font-family:var(--font-forum);font-size:10px;color:#aaa;">共 84 条</span></div>
      <div class="off-news-list">
        <div class="off-news-item">${link(URLS.safetyNotice, "关于开展2025年冬季校园安全隐患排查的通知")}<time>2025-11-20</time></div>
        <div class="off-news-item">${link(URLS.closureNotice, "关于3号楼四层临时封闭检修的通知")}<time>2025-11-24</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/notice/2025-11-12.html", "2025—2026学年第一学期期中考试安排")}<time>2025-11-12</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/notice/2025-10-28.html", "关于校园卡系统升级的通知")}<time>2025-10-28</time></div>
        <div class="off-news-item">${link(URLS.swapNews, "关于学生宿舍楼功能调整的说明")}<time>2016-08-25</time></div>
      </div>
    </div>
  </div>`
  );

const SEARCH_INDEX = [
  {
    title: "我校体育馆加固改造工程通过验收",
    url: URLS.gymNews,
    date: "2015-12-17",
    text: "体育馆加固工程总投资286万元，施工单位为万寿建工集团有限公司。验收组由区教育局、区住建局组成。"
  },
  {
    title: "关于3号楼四层临时封闭检修的通知",
    url: URLS.closureNotice,
    date: "2025-11-24",
    text: "因3号楼四层供电线路及给排水管道老化，学校定于11月24日至12月5日对407—412寝室及四层走廊进行封闭检修。"
  },
  {
    title: "关于学生宿舍楼功能调整的说明",
    url: URLS.swapNews,
    date: "2016-08-25",
    text: "原3号楼（女生宿舍）调整为男生宿舍，原4号楼（男生宿舍）调整为女生宿舍。本次调整涉及床位共计624个。"
  },
  {
    title: "我校开展冬季消防安全演练",
    url: URLS.fireNews,
    date: "2015-12-21",
    text: "生活老师对3号楼各寝室进行了夜间巡查，重点提醒学生不得使用大功率电器。"
  },
  {
    title: "关于开展2025年冬季校园安全隐患排查的通知",
    url: URLS.safetyNotice,
    date: "2025-11-20",
    text: "重点检查学生宿舍用电、门窗、消防通道及应急照明设施。3号楼、4号楼住宿学生请积极配合检查。"
  },
  {
    title: "万寿区实验中学校史沿革",
    url: URLS.schoolHistory,
    date: "2025-10-08",
    text: "1994年3号学生宿舍楼建成，为四层砖混结构，初期为女生宿舍。2016年8月完成学生宿舍楼功能调整。"
  },
  {
    title: "万寿区实验中学简介",
    url: URLS.schoolAbout,
    date: "2025-09-01",
    text: "学校建有3号、4号两栋学生宿舍楼，住宿床位1248个。学生宿舍实行封闭式管理。"
  },
  {
    title: "万寿区实验中学（2015年旧版）",
    url: URLS.oldHome,
    date: "2015-12-18",
    text: "旧版网站存档。校园新闻、通知公告、宿舍住宿记录。部分页面已停止更新。"
  },
  {
    title: "林夏的博客 - 新浪博客",
    url: URLS.blogLinxia,
    date: "2015-12-19",
    text: "个人博客。最后更新于 2015-12-19 00:12。"
  },
  {
    title: "万寿建工集团有限公司",
    url: URLS.companySite,
    date: "2017-11-02",
    text: "房屋建筑工程施工总承包。法定代表人钱德海。公司已于 2017 年注销。"
  }
];

export const officialSearch = (q) => {
  const query = (q || "").trim();
  const results = query
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.includes(query) ||
          item.text.includes(query) ||
          (query.includes("宿舍") && item.text.includes("宿舍"))
      )
    : [];
  const body = query
    ? results.length
      ? results
          .map(
            (item) => `<div class="off-result">
        <h3>${link(item.url, item.title)}<span class="result-date">${item.date}</span></h3>
        <p>${item.text}</p>
      </div>`
          )
          .join("")
      : `<div class="off-empty-result">没有找到与“${escapeText(query)}”相关的内容。<br>请尝试更换关键词。</div>`
    : `<div class="off-empty-result">请输入关键词后点击搜索。</div>`;
  return officialShell(
    "",
    "站内搜索",
    `  <div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 站内搜索</div>
  <div class="off-inner">
    <div class="off-search-page">
      <h2>站内搜索</h2>
      <form class="off-search-form" data-web-search="official">
        <input name="q" value="${escapeAttr(query)}" placeholder="请输入关键词" autocomplete="off" />
        <button type="submit">搜索</button>
      </form>
      ${body}
    </div>
  </div>`
  );
};

export const officialSection = (title) =>
  officialShell(
    "",
    title,
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; ${title}</div>
  <div class="off-inner">
    <div class="off-list-page">
      <div class="off-panel-head"><h2>${title}</h2></div>
      <div class="off-empty-result" style="padding:70px 10px;">该栏目正在建设中，暂无内容。<br>请稍后再来。</div>
    </div>
  </div>`
  );

export const officialMissing = () =>
  officialShell(
    "",
    "页面不存在",
    `<div class="off-crumbs">当前位置：${link(URLS.schoolHome, "首页")} &gt; 页面不存在</div>
  <div class="off-inner">
    <div class="off-list-page">
      <div class="off-panel-head"><h2>提示信息</h2></div>
      <div class="off-empty-result" style="padding:60px 16px;">
        您访问的页面不存在或已被删除。<br>
        可能的原因：链接地址有误、栏目调整或内容已过期。<br><br>
        ${link(URLS.schoolHome, "返回网站首页")}　|　${link(URLS.schoolNews, "校园新闻")}
      </div>
    </div>
  </div>`
  );

// ---------------- forum ----------------

const forumShell = (inner, opts = {}) => `
<div class="web-page forum-page">
  <div class="forum-topbar">
    <span>万寿树下 · 万寿区实验中学校园论坛</span>
    <span>存档只读</span>
  </div>
  <header class="forum-head">
    <div class="forum-logo">
      <div class="forum-tree">树</div>
      <div>
        <h1>万寿树下</h1>
        <p>万寿区实验中学 · 学生论坛 · 2009—2020</p>
      </div>
    </div>
    <div class="forum-user">游客　|　${link("https://bbs.wszx.edu.cn/member.php?mod=logging", "登录")}　|　${link("https://bbs.wszx.edu.cn/member.php?mod=register", "注册")}</div>
  </header>
  <nav class="forum-nav">
    <a href="#" data-web="${URLS.forumHome}" class="active">论坛首页</a>
    <a href="#" data-web="${URLS.forumHome}">校园杂谈</a>
    <a href="#" data-web="${URLS.forumHome}">学习交流</a>
    <a href="#" data-web="${URLS.forumHome}">失物招领</a>
    <a href="#" data-web="${URLS.forumHome}">旧帖存档</a>
    <a href="#" data-web="${URLS.forumHome}">站务管理</a>
  </nav>
  <div class="forum-wrap">
    <div class="forum-archive"><b>存档公告：</b>本论坛已于 2020 年 6 月停止服务，现为只读存档。部分图片与附件已失效，搜索功能仅保留有限结果。</div>
    ${inner}
    <div class="forum-footer">
      万寿树下 2009—2020　页面存档于 2024-03-11<br>
      Powered by Discuz! X2.5　耗时 0.031 秒　查询 6 次
    </div>
  </div>
</div>`;

const threadIcon = `<svg class="thread-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3h9l5 5v13H6z"/><path d="M15 3v5h5"/></svg>`;

export const forumHome = () => {
  const rows = [
    {
      tag: "置顶",
      title: "「万寿树下」论坛存档说明",
      url: "https://bbs.wszx.edu.cn/thread-20200601.html",
      author: "管理员",
      num: "0 / 890",
      last: "2020-06-01"
    },
    {
      tag: "存档",
      title: "3号楼407，2015年12月18日",
      url: URLS.forum407,
      author: "夜班老张",
      num: "13 / 1687",
      last: "2025-11-19",
      hot: true
    },
    {
      tag: "旧帖",
      title: "体育馆西侧为什么封了",
      url: URLS.forumGym,
      author: "林夏",
      num: "8 / 941",
      last: "2019-11-03",
      hot: true
    },
    {
      tag: "新帖",
      title: "有人看过《雾锁万寿》吗？写的就是我们学校",
      url: URLS.forumNovel,
      author: "匿名",
      num: "6 / 233",
      last: "2025-11-20"
    },
    {
      tag: "旧帖",
      title: "2016年换宿舍那事有人记得吗？",
      url: URLS.forumSwap,
      author: "高三狗",
      num: "12 / 806",
      last: "2019-08-19"
    },
    {
      tag: "旧帖",
      title: "求一张老3号楼的照片",
      url: "https://bbs.wszx.edu.cn/thread-20210902.html",
      author: "匿名",
      num: "4 / 291",
      last: "2021-09-02"
    },
    {
      tag: "旧帖",
      title: "学校官网又打不开了",
      url: "https://bbs.wszx.edu.cn/thread-20170311.html",
      author: "走读生",
      num: "2 / 144",
      last: "2017-03-11"
    },
    {
      tag: "旧帖",
      title: "有没有人觉得3号楼4层不太对",
      url: "https://bbs.wszx.edu.cn/thread-20151218.html",
      author: "三楼走廊的灯",
      num: "6 / 433",
      last: "2015-12-20"
    }
  ];
  return forumShell(
    `<form class="forum-search" data-web-search="forum">
      <input name="q" placeholder="搜索帖子" autocomplete="off">
      <button type="submit">搜索</button>
    </form>
    <table class="forum-table">
      <thead>
        <tr>
          <th>标题</th>
          <th class="col-author">作者</th>
          <th class="col-num">回复 / 查看</th>
          <th class="col-num">最后发表</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `<tr>
          <td><div class="forum-thread-title"><span class="forum-tag${r.hot ? " hot" : ""}">${r.tag}</span>${threadIcon}${link(r.url, r.title)}</div></td>
          <td class="col-author">${r.author}</td>
          <td class="col-num">${r.num}</td>
          <td class="col-num">${r.last}</td>
        </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <div class="forum-stats">今日: 0　昨日: 0　最高日: 318　帖子: 8,426　会员: 3,117　欢迎新会员: 游客<br>本版块为只读存档，发帖、回复与登录功能已关闭。</div>`
  );
};

const shot = `
<div class="shot" data-lightbox="shot-407">
  <div class="shot-status"><span>中国移动</span><span>23:07</span><span>52%</span></div>
  <div class="shot-head">万寿树下</div>
  <div class="shot-title">回复：有没有人觉得3号楼4层不太对</div>
  <div class="shot-post">
    <span class="shot-user">林夏</span><span class="shot-time">2015-12-18 23:07</span>
    <p>407没有第四个人。<br>如果有人睡在4号床，不要让他进门。</p>
  </div>
  <div class="shot-foot">来自 万寿树下 客户端</div>
</div>
<div class="shot-caption">IMG_20151219_1012.jpg · 点击查看大图</div>`;

const post = ({ name, avatar, color, rank, floor, time, content, sign }) => `
<div class="post">
  <div class="post-side">
    <div class="post-avatar" style="--c1:${color[0]};--c2:${color[1]}">${avatar}</div>
    <div class="post-username">${name}</div>
    <div class="post-rank">${rank}</div>
    <div class="post-floor">${floor}</div>
  </div>
  <div class="post-main">
    <div class="post-head"><span>发表于 ${time}</span><span>只看他</span></div>
    <div class="post-content">${content}</div>
    <div class="post-tools"><span>回复</span><span>引用</span><span>举报</span></div>
    ${sign ? `<div class="post-sign">${sign}</div>` : ""}
  </div>
</div>`;

export const forumThread407 = () =>
  forumShell(
    `<div class="forum-crumbs">当前位置：${link(URLS.forumHome, "万寿树下")} &gt; 旧帖存档 &gt; 3号楼407</div>
    <div class="forum-thread-head">
      <h2>3号楼407，2015年12月18日</h2>
      <div class="forum-thread-meta">
        <span>楼主：夜班老张</span>
        <span>2015-12-19 09:12</span>
        <span>查看：1749</span>
        <span>回复：15</span>
      </div>
      <div class="forum-actions">
        <span class="forum-btn disabled">回复</span>
        <span class="forum-btn disabled">收藏</span>
        <span class="forum-btn disabled">分享</span>
      </div>
    </div>
    ${post({
      name: "夜班老张",
      avatar: "张",
      color: ["#6a8bad", "#40627f"],
      rank: "生活老师",
      floor: "1#",
      time: "2015-12-19 09:12",
      content: `<p>我是3号楼的夜班生活老师。</p>
        <p>19号早上6点20左右，407的学生来敲门，说林夏叫不醒。门是从里面反锁的，我们撞开门，人已经凉了。</p>
        <p>学校让统一口径，说是心源性猝死。我签了字。</p>
        <p>但有一件事我一直没想通：18号晚上11点07分，林夏还在论坛发过一个帖子。两分钟后，帖子就没了。我留了截图，放在下面。</p>`,
      sign: "—— 3号楼夜班。干了十一年，就这一年没睡好。"
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "2#",
      time: "2015-12-19 10:03",
      content: `<p>节哀。学校什么时候给个说法？</p>`
    })}
    ${post({
      name: "三楼走廊的灯",
      avatar: "灯",
      color: ["#738a63", "#4b6040"],
      rank: "高二",
      floor: "3#",
      time: "2015-12-19 12:47",
      content: `<p>那天凌晨两点多，三楼走廊的灯全亮了。我起来上厕所，看见407门口站着个人，背对着我。</p>
        <p>我以为是林夏，还叫了她一声。她没回头。</p>
        <p>我回寝室的时候，再往外看，走廊已经黑了。</p>`
    })}
    ${post({
      name: "夜班老张",
      avatar: "张",
      color: ["#6a8bad", "#40627f"],
      rank: "生活老师",
      floor: "4#",
      time: "2015-12-19 18:30",
      content: `<p>这是她最后那条帖子的截图。原帖已经打不开了。</p>
        ${shot}
        <p>4号床那个位置，当年是空的。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "5#",
      time: "2015-12-20 08:12",
      content: `<p>407不是四人间吗？什么叫没有第四个人？</p>`
    })}
    ${post({
      name: "夜班老张",
      avatar: "张",
      color: ["#6a8bad", "#40627f"],
      rank: "生活老师",
      floor: "6#",
      time: "2015-12-20 09:00",
      content: `<p>407只住了三个人。林夏、赵敏、孙晓。</p>
        <p>4号床空着，那个床位的学生办了一年休学，一直没回来。</p>
        <p>我查过住宿表，4号床没有分配。</p>`
    })}
    ${post({
      name: "管理员",
      avatar: "管",
      color: ["#9a8a6a", "#6e6047"],
      rank: "论坛管理员",
      floor: "7#",
      time: "2016-01-05 16:22",
      content: `<p>本帖涉及未成年人，暂停回复。请各位校友理性发言，不要传播未经证实的信息。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "8#",
      time: "2016-08-26 22:41",
      content: `<p>别问了。楼已经换给男生住了。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "9#",
      time: "2019-11-03 01:17",
      content: `<p>我弟今年住407，4号床。</p>
        <p>他说晚上总听见上铺翻身。</p>
        <p>可他们寝室只有两个人。</p>`
    })}
    ${post({
      name: "赵敏",
      avatar: "赵",
      color: ["#8a6f7d", "#604a56"],
      rank: "407 室友",
      floor: "10#",
      time: "2015-12-20 21:10",
      content: `<p>我是407的赵敏。这几天一直不敢说话。</p>
        <p>18号晚上，林夏一直在写东西。她说体育馆的账不对，图纸上写的钢筋和现场用的不是一种。她说验收组里有人收了钱。</p>
        <p>她让我们别告诉老师，尤其别告诉总务处。她说第二天去器材室拿复印件。</p>
        <p>第二天早上，她就没醒过来。</p>`
    })}
    ${post({
      name: "夜班老张",
      avatar: "张",
      color: ["#6a8bad", "#40627f"],
      rank: "生活老师",
      floor: "11#",
      time: "2015-12-21 08:40",
      content: `<p>补一句。18号下午，总务处钱德海来过407，说是查线路。他在里面待了十几分钟。</p>
        <p>他走后，林夏把门从里面反锁了，晚饭也没出来吃。</p>
        <p>我当时以为小姑娘闹脾气。现在想想，她可能是怕。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "12#",
      time: "2019-11-03 02:03",
      content: `<p>我查过企业信息。2015年中标体育馆加固的万寿建工，法人代表叫钱德海，和学校总务处主任同名。</p>
        <p>是不是一个人，我不知道。但那家公司2017年就注销了。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "13#",
      time: "2025-11-19 23:41",
      content: `<p>楼上说的那本《雾锁万寿》，${link(
        URLS.novelChapter(3),
        "第3章"
      )}写的就是体育馆钢筋的事。</p>
        <p>作者IP属地显示在万寿区。昨天还在更新。</p>
        <p>你们自己去看吧。别在帖子里提名字。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "14#",
      time: "2025-11-21 01:06",
      content: `<p>我2019年也住过407，四号床。</p>
        <p>那张床板背面全是圆规划的字，一层盖一层，最上面一行是新的：</p>
        <p>“这次轮到你了。”</p>
        <p>我第二天就申请换寝室了。宿管没问原因，直接给我换了。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "15#",
      time: "2025-11-21 01:11",
      content: `<p>别问了。楼主已经不在了。</p>
        <p>这个帖子每隔几年就会多一层。你们看看发帖时间。</p>`
    })}
    <div class="forum-result-note">本帖由「万寿树下」存档计划于 2024-03-11 抓取。部分图片已失效，回复功能已关闭。</div>`
  );

export const forumThreadSwap = () =>
  forumShell(
    `<div class="forum-crumbs">当前位置：${link(URLS.forumHome, "万寿树下")} &gt; 校园杂谈 &gt; 2016年换宿舍</div>
    <div class="forum-thread-head">
      <h2>2016年换宿舍那事有人记得吗？</h2>
      <div class="forum-thread-meta">
        <span>楼主：高三狗</span>
        <span>2016-08-26 19:08</span>
        <span>查看：806</span>
        <span>回复：12</span>
      </div>
      <div class="forum-actions">
        <span class="forum-btn disabled">回复</span>
      </div>
    </div>
    ${post({
      name: "高三狗",
      avatar: "狗",
      color: ["#7f8d5e", "#56643b"],
      rank: "高三",
      floor: "1#",
      time: "2016-08-26 19:08",
      content: `<p>今天返校发现3号楼变成男生宿舍了？？我姐当年住3号楼。</p>
        <p>学校发通知说是采光改造，真的假的？有知道的吗。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "2#",
      time: "2016-08-26 19:40",
      content: `<p>我表哥2014届的，说3号楼以前是女生楼，四楼出过事。</p>
        <p>具体的别问了，家里不让说。</p>`
    })}
    ${post({
      name: "南门小卖部",
      avatar: "南",
      color: ["#9b7d5a", "#6f5538"],
      rank: "高三",
      floor: "3#",
      time: "2016-08-26 20:02",
      content: `<p>别乱传。就是正常调整，3号楼朝南，给男生住而已。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "4#",
      time: "2016-08-26 21:16",
      content: `<p>正常调整需要半夜搬吗？</p>
        <p>我同学住校的，说8月20号晚上十一点还在搬床。</p>
        <p>新床垫是第二天早上才送来的。</p>`
    })}
    ${post({
      name: "走读生",
      avatar: "走",
      color: ["#6f87a0", "#4a6078"],
      rank: "高二",
      floor: "5#",
      time: "2016-08-27 08:31",
      content: `<p>反正4号楼现在给女生住了。以后别乱串楼，宿管查得严。</p>
        <p>3号楼4层好像一直没住满。</p>`
    })}
    <div class="forum-result-note">本帖已锁定，无法回复。存档编号：WS-20160826-031。</div>`
  );

export const forumThreadGym = () =>
  forumShell(
    `<div class="forum-crumbs">当前位置：${link(URLS.forumHome, "万寿树下")} &gt; 校园杂谈 &gt; 体育馆西侧为什么封了</div>
    <div class="forum-thread-head">
      <h2>体育馆西侧为什么封了</h2>
      <div class="forum-thread-meta">
        <span>楼主：林夏</span>
        <span>2015-12-17 22:41</span>
        <span>查看：941</span>
        <span>回复：8</span>
      </div>
      <div class="forum-actions">
        <span class="forum-btn disabled">回复</span>
      </div>
    </div>
    ${post({
      name: "林夏",
      avatar: "夏",
      color: ["#7d8f86", "#4f6259"],
      rank: "高二（7）班",
      floor: "1#",
      time: "2015-12-17 22:41",
      content: `<p>体育馆西侧看台后面那排钢筋，今天被帆布盖起来了。</p>
        <p>我趁工人吃饭拍了照。图纸上写的是HRB400，现场用的是普通圆钢，直径也不对。</p>
        <p>这个工程不是刚验收吗？</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "2#",
      time: "2015-12-17 22:55",
      content: `<p>别乱说。赵校长今天在教师会上刚强调过，不要在群里传谣。</p>`
    })}
    ${post({
      name: "林夏",
      avatar: "夏",
      color: ["#7d8f86", "#4f6259"],
      rank: "高二（7）班",
      floor: "3#",
      time: "2015-12-17 23:06",
      content: `<p>我有照片，还有复印的验收单。</p>
        <p>总务处钱德海昨天找过我，让我把东西交出来。他说这是为了学校好。</p>
        <p>我不觉得这是为了学校好。</p>`
    })}
    ${post({
      name: "赵敏",
      avatar: "赵",
      color: ["#8a6f7d", "#604a56"],
      rank: "407 室友",
      floor: "4#",
      time: "2015-12-17 23:12",
      content: `<p>林夏你别发了。</p>
        <p>回寝室再说。钱主任刚才在楼道里问你回来没有。</p>`
    })}
    ${post({
      name: "林夏",
      avatar: "夏",
      color: ["#7d8f86", "#4f6259"],
      rank: "高二（7）班",
      floor: "5#",
      time: "2015-12-17 23:19",
      content: `<p>如果我明天没来上课，去体育馆西侧器材室，第三个柜子。</p>
        <p>钥匙在窗台下面。</p>
        <p>别一个人去。</p>`
    })}
    ${post({
      name: "管理员",
      avatar: "管",
      color: ["#7a7a7a", "#555555"],
      rank: "论坛管理",
      floor: "6#",
      time: "2015-12-18 08:02",
      content: `<p>本帖涉及未经核实的信息，暂时锁定。请勿继续传播。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "7#",
      time: "2019-11-03 02:20",
      content: `<p>器材室2016年就拆了。里面的柜子搬到3号楼四层最里面的杂物间。</p>
        <p>我去年回去看过，杂物间还锁着。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "8#",
      time: "2025-11-19 23:52",
      content: `<p>${link(URLS.novelChapter(3), "《雾锁万寿》第3章")}就是按这个帖子写的。</p>
        <p>第7章更直接，连钱德海的名字都没改。</p>`
    })}
    <div class="forum-result-note">本帖由「万寿树下」存档计划于 2024-03-11 抓取。部分楼层已丢失，回复功能已关闭。</div>`
  );

export const forumThreadNovel = () =>
  forumShell(
    `<div class="forum-crumbs">当前位置：${link(URLS.forumHome, "万寿树下")} &gt; 校园杂谈 &gt; 有人看过《雾锁万寿》吗</div>
    <div class="forum-thread-head">
      <h2>有人看过《雾锁万寿》吗？写的就是我们学校</h2>
      <div class="forum-thread-meta">
        <span>楼主：匿名</span>
        <span>2025-11-19 23:37</span>
        <span>查看：233</span>
        <span>回复：6</span>
      </div>
      <div class="forum-actions">
        <span class="forum-btn disabled">回复</span>
      </div>
    </div>
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "1#",
      time: "2025-11-19 23:37",
      content: `<p>万点中文网那本《雾锁万寿》，主角住的寝室也是407。</p>
        <p>2015年死的女生也姓林。第3章写体育馆钢筋，第7章写副校长。</p>
        <p>作者是不是我们学校的？</p>`
    })}
    ${post({
      name: "夜猫子",
      avatar: "夜",
      color: ["#5f6f8a", "#3d4c64"],
      rank: "高三",
      floor: "2#",
      time: "2025-11-19 23:44",
      content: `<p>看了。第3章基本就是那个旧帖的内容。</p>
        <p>第7章更狠，直接写副校长和总务主任怎么分的钱。</p>
        <p>作者肯定知道内情。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "3#",
      time: "2025-11-19 23:51",
      content: `<p>别在帖子里发链接，管理员会删。</p>
        <p>直接搜书名就行。</p>`
    })}
    ${post({
      name: "南门小卖部",
      avatar: "南",
      color: ["#9b7d5a", "#6f5538"],
      rank: "高三",
      floor: "4#",
      time: "2025-11-20 00:02",
      content: `<p>小说而已，别对号入座。</p>
        <p>你们这样传，学校又要查手机了。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "5#",
      time: "2025-11-20 00:09",
      content: `<p>作者昨天23:58刚更新。</p>
        <p>IP属地：万寿区。</p>`
    })}
    ${post({
      name: "匿名",
      avatar: "匿",
      color: ["#8d96a0", "#626c77"],
      rank: "游客",
      floor: "6#",
      time: "2025-11-20 00:14",
      content: `<p>第7章刚才没了。</p>
        <p>作者在章节下面留了一句：我被约谈了，剩下的在器材室。</p>`
    })}
    <div class="forum-result-note">本帖已被管理员移动至校园杂谈。部分回复已折叠。</div>`
  );

export const forumSearch = (q) => {
  const query = (q || "").trim();
  const threads = [
    {
      title: "体育馆西侧为什么封了",
      url: URLS.forumGym,
      author: "林夏",
      date: "2015-12-17",
      text: "体育馆西侧看台后的钢筋被换过。林夏说图纸和现场不符，还留下了器材室的线索。"
    },
    {
      title: "有人看过《雾锁万寿》吗？写的就是我们学校",
      url: URLS.forumNovel,
      author: "匿名",
      date: "2025-11-19",
      text: "万点中文网连载小说，疑似以2015年407事件为原型，第7章已被删除。"
    },
    {
      title: "3号楼407，2015年12月18日",
      url: URLS.forum407,
      author: "夜班老张",
      date: "2015-12-19",
      text: "2015年12月18日，407寝室一名女生死亡。门从里面反锁，窗户开着。"
    },
    {
      title: "2016年换宿舍那事有人记得吗？",
      url: URLS.forumSwap,
      author: "高三狗",
      date: "2016-08-26",
      text: "3号楼由女生宿舍调整为男生宿舍。学校通知称是采光改造。"
    }
  ];
  const matched = query
    ? threads.filter(
        (t) =>
          t.title.includes(query) ||
          t.text.includes(query) ||
          query === "3号楼" ||
          query === "407" ||
          query === "宿舍"
      )
    : [];
  const isSensitive = query === "林夏" || query.includes("林夏");
  let body = "";
  if (!query) {
    body = `<div class="forum-result-note">请输入关键词。</div>`;
  } else if (isSensitive) {
    body = `<div class="forum-censored">没有找到与“${escapeText(query)}”相关的结果。<br>根据相关法律法规，部分结果不予显示。</div>`;
  } else if (matched.length) {
    body = matched
      .map(
        (t) => `<div class="forum-result-note">
        ${link(t.url, t.title)}<br>
        <span style="font-size:9px;color:#aab3bd;">${t.author} · ${t.date}</span><br>
        ${t.text}
      </div>`
      )
      .join("");
  } else {
    body = `<div class="forum-result-note">没有找到与“${escapeText(query)}”相关的结果。请尝试其他关键词。</div>`;
  }
  return forumShell(
    `<div class="forum-crumbs">当前位置：${link(URLS.forumHome, "万寿树下")} &gt; 搜索</div>
    <form class="forum-search" data-web-search="forum">
      <input name="q" value="${escapeAttr(query)}" placeholder="搜索帖子" autocomplete="off">
      <button type="submit">搜索</button>
    </form>
    ${body}`
  );
};

export const forumClosed = () =>
  forumShell(
    `<div class="forum-closed">
      <b>站点已关闭</b>
      本论坛已于 2020 年 6 月停止服务。<br>
      当前页面仅保留历史存档，登录、注册与发帖功能不可用。<br><br>
      ${link(URLS.forumHome, "返回存档首页")}
    </div>`
  );

// ---------------- search engine ----------------

const WANSO_INDEX = [
  {
    title: "万寿区实验中学 - 官方网站",
    url: URLS.schoolHome,
    source: "www.wszx.edu.cn",
    text: "万寿区实验中学始建于1958年，江苏省示范性普通高中。学校新闻、通知公告、招生信息。",
    tags: ["万寿区实验中学", "学校", "官网"]
  },
  {
    title: "万寿树下 - 万寿区实验中学校园论坛（存档）",
    url: URLS.forumHome,
    source: "bbs.wszx.edu.cn",
    text: "万寿树下是万寿区实验中学学生论坛，2009—2020。现为只读存档，部分帖子已失效。",
    tags: ["万寿树下", "论坛", "贴吧", "校友"]
  },
  {
    title: "3号楼407，2015年12月18日 - 万寿树下",
    url: URLS.forum407,
    source: "bbs.wszx.edu.cn/archiver",
    text: "2015年12月18日，3号楼407寝室一名女生死亡。门从里面反锁，窗户开着。原帖已存档。",
    tags: ["407", "3号楼", "宿舍", "女生", "林夏", "死亡", "2015"]
  },
  {
    title: "关于学生宿舍楼功能调整的说明 - 万寿区实验中学",
    url: URLS.swapNews,
    source: "www.wszx.edu.cn",
    text: "2016年暑期，3号楼由女生宿舍调整为男生宿舍，4号楼由男生宿舍调整为女生宿舍。",
    tags: ["宿舍", "3号楼", "4号楼", "2016", "调整"]
  },
  {
    title: "我校开展冬季消防安全演练 - 万寿区实验中学",
    url: URLS.fireNews,
    source: "www.wszx.edu.cn",
    text: "2015年12月21日，学校组织住宿生开展消防演练，生活老师对3号楼各寝室进行夜间巡查。",
    tags: ["宿舍", "3号楼", "消防", "2015"]
  },
  {
    title: "雾锁万寿 - 万点中文网",
    url: URLS.novelHome,
    source: "www.wandianzw.com",
    text: "连载悬疑小说：2015年冬天，万寿区实验中学一名女生死在407寝室。第7章已被作者删除。",
    tags: ["小说", "雾锁万寿", "407", "林夏", "万寿区"]
  },
  {
    title: "我校体育馆加固改造工程通过验收 - 万寿区实验中学",
    url: URLS.gymNews,
    source: "www.wszx.edu.cn",
    text: "2015年12月17日，体育馆加固工程通过验收，施工单位为万寿建工集团有限公司。",
    tags: ["体育馆", "万寿建工", "2015", "验收"]
  },
  {
    title: "有没有人觉得3号楼4层不太对 - 万寿树下",
    url: URLS.forum407,
    source: "bbs.wszx.edu.cn",
    text: "3号楼4层，晚上总有人在走廊里走来走去。原帖已并入存档。",
    tags: ["3号楼", "4层", "宿舍", "怪谈", "走廊"]
  },
  {
    title: "万寿区实验中学（2015年旧版存档）",
    url: URLS.oldHome,
    source: "www.wszx.edu.cn/old",
    text: "2015 年旧版网站。最后更新：2015-12-18 23:58。",
    tags: ["旧版", "存档", "2015", "万寿区实验中学", "林夏"]
  },
  {
    title: "林夏的博客 - 新浪博客",
    url: URLS.blogLinxia,
    source: "blog.sina.com.cn",
    text: "最后登录时间：2015-12-19 00:12。博客已停止更新。",
    tags: ["林夏", "博客", "407", "体育馆", "钢筋"]
  },
  {
    title: "万寿建工集团有限公司 - 企业信息",
    url: URLS.companySite,
    source: "www.wanshoujg.com",
    text: "法定代表人钱德海。公司于 2017-11-02 注销。代表工程：万寿区实验中学体育馆加固。",
    tags: ["万寿建工", "钱德海", "体育馆", "企业", "注销"]
  }
];

export const wansoSearch = (q) => {
  const query = (q || "").trim();
  const sensitive = query.includes("林夏");
  let results = [];

  if (!query) {
    results = WANSO_INDEX.slice(0, 4);
  } else if (!sensitive) {
    results = WANSO_INDEX.filter(
      (item) =>
        item.title.includes(query) ||
        item.text.includes(query) ||
        item.source.includes(query) ||
        item.tags.some((tag) => tag.includes(query) || query.includes(tag))
    );
    if (!results.length && /省|市|区|中学|学校/.test(query)) {
      results = [WANSO_INDEX[0]];
    }
  }

  const rows = results
    .map(
      (item) => `<div class="wanso-result">
        <div class="wanso-source">${item.source}</div>
        <h3>${link(item.url, item.title)}</h3>
        <p>${item.text}</p>
      </div>`
    )
    .join("");

  return `<div class="web-page wanso-page">
    <div class="wanso-head">
      <div class="wanso-logo">万搜</div>
      <form class="wanso-form" data-web-search="wanso">
        <input name="q" value="${escapeAttr(query)}" placeholder="搜索" autocomplete="off">
        <button type="submit">搜索</button>
      </form>
    </div>
    ${
      query
        ? `<div class="wanso-count">${sensitive ? "0" : results.length} 条结果</div>`
        : `<div class="wanso-count">推荐搜索</div>`
    }
    ${
      sensitive
        ? `<div class="wanso-censored">没有找到与“${escapeText(
            query
          )}”相关的结果。<br>根据相关法律法规，部分搜索结果不予显示。</div>`
        : rows || `<div class="wanso-empty">没有找到与“${escapeText(
            query
          )}”相关的结果。<br><br>建议：检查关键词是否正确，或尝试更短的词。</div>`
    }
    <div class="wanso-related">
      <div class="wanso-related-title">相关搜索</div>
      <div class="wanso-tags">
        ${["万寿区实验中学", "3号楼407", "2016年换宿舍", "万寿树下"]
          .map(
            (t) =>
              `<a href="#" data-web="https://m.wanso.com/s?q=${encodeURIComponent(
                t
              )}">${t}</a>`
          )
          .join("")}
      </div>
    </div>
    <div class="wanso-footer">万搜 · 结果由算法自动生成 · 页面存档于 2025-11</div>
  </div>`;
};

// ---------------- helpers ----------------

export function escapeText(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const escapeAttr = escapeText;

export const webError = (host, code = "ERR_NAME_NOT_RESOLVED", offline = false) => `
<div class="web-page">
  <div class="web-error">
    <div class="web-error-icon">
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4">
        <circle cx="32" cy="32" r="24"></circle>
        <path d="M20 24h24M20 32h24M20 40h16"></path>
        <path d="M44 44l10 10M54 44l-10 10"></path>
      </svg>
    </div>
    <h2>${offline ? "无法连接网络" : "无法访问此网站"}</h2>
    <p>${
      offline
        ? "请检查网络连接后重试。"
        : `找不到 <b>${escapeText(host)}</b> 的服务器 IP 地址。`
    }</p>
    <code>${code}</code><br>
    <a class="err-retry" href="#" data-reload="1">重新加载</a>
  </div>
</div>`;

export const forumUnavailable = () =>
  forumShell(
    `<div class="forum-closed">
      <b>页面不存在</b>
      该帖子可能已被删除，或因存档不完整无法显示。<br><br>
      ${link(URLS.forumHome, "返回存档首页")}
    </div>`
  );

// ---------------- 网络小说 ----------------

const NOVEL_CHAPTERS = [
  { n: 1, title: "407的四号床", date: "2025-11-18 22:10", vip: false },
  { n: 2, title: "2016年的换寝通知", date: "2025-11-18 23:44", vip: false },
  { n: 3, title: "体育馆的钢筋", date: "2025-11-19 23:52", vip: false },
  { n: 4, title: "账本", date: "2025-11-19 23:54", vip: true },
  { n: 5, title: "没有找到的手机", date: "2025-11-19 23:55", vip: true },
  { n: 6, title: "四楼杂物间", date: "2025-11-19 23:57", vip: true },
  { n: 7, title: "赵校长", date: "2025-11-19 23:58", vip: true, removed: true }
];

function novelShell(inner, title = "雾锁万寿") {
  return `<div class="web-page novel-page">
    <div class="novel-topbar">
      <span class="novel-logo">万点中文网</span>
      <span class="novel-toplink">首页</span>
      <span class="novel-toplink">书库</span>
      <span class="novel-toplink">排行榜</span>
      <span class="novel-toplink">我的书架</span>
    </div>
    ${inner}
    <div class="novel-footer">
      <p>万点中文网 · 本站作品均为作者授权发布</p>
      <p>Copyright © 2009-2025 wandianzw.com 版权所有</p>
      <p class="novel-filing">网络出版服务许可证（总）网出证（万）字第 047 号</p>
    </div>
  </div>`;
}

export const novelHome = () => {
  const chapters = NOVEL_CHAPTERS.map(
    (c) =>
      `<div class="novel-chapter-row${c.removed ? " removed" : ""}">
        <span class="novel-ch-num">第${c.n}章</span>
        <span class="novel-ch-title">${c.removed ? `<s>${c.title}</s>` : link(URLS.novelChapter(c.n), c.title)}</span>
        <span class="novel-ch-date">${c.date}</span>
        ${c.removed ? '<span class="novel-ch-tag">已删除</span>' : c.vip ? '<span class="novel-ch-tag vip">VIP</span>' : ""}
      </div>`
  ).join("");

  return novelShell(
    `<div class="novel-head">
      <div class="novel-cover"><span>雾</span><span>锁</span><span>万</span><span>寿</span></div>
      <div class="novel-meta">
        <h1>雾锁万寿</h1>
        <p class="novel-author">作者：夜航船　分类：悬疑 / 校园　状态：连载中</p>
        <p class="novel-stats">12.6万字　总点击 4.7万　推荐 3126　收藏 908</p>
        <p class="novel-tags"><span>校园</span><span>悬疑</span><span>真实事件改编</span><span>群像</span></p>
        <p class="novel-intro">2015年冬天，万寿区实验中学一名女生死在407寝室。门从里面反锁，窗户开着，桌上留着一杯没喝完的水。学校说她是突发疾病。第二年，学校把男女寝室对调了。十年后，一个叫周予安的男生住进了407。他收到了一个陌生人的邮件。</p>
        <div class="novel-actions">
          <span class="novel-btn primary">开始阅读</span>
          <span class="novel-btn">加入书架</span>
          <span class="novel-btn">投推荐票</span>
        </div>
      </div>
    </div>
    <div class="novel-latest">最新更新：2025-11-20 00:14　<a href="#" data-web="${URLS.novelChapter(7)}">第7章 赵校长（已删除）</a></div>
    <div class="novel-section">
      <div class="novel-section-head"><b>章节目录</b><span>共 7 章 · 正序</span></div>
      <div class="novel-chapter-list">${chapters}</div>
    </div>
    <div class="novel-section novel-say">
      <div class="novel-section-head"><b>作者有话说</b></div>
      <p>本故事纯属虚构，涉及单位、人物均为化名。如有雷同，说明你也在万寿区。</p>
      <p>——夜航船，2025-11-20 00:14</p>
    </div>
    <div class="novel-section">
      <div class="novel-section-head"><b>最新评论</b><span>共 218 条</span></div>
      <div class="novel-comment"><b>路过的鱼</b><span>2025-11-20 00:03</span><p>作者是不是本校的？细节太真了。</p></div>
      <div class="novel-comment"><b>匿名读者</b><span>2025-11-20 00:08</span><p>第7章刚才还能看，现在没了。</p></div>
      <div class="novel-comment"><b>夜航船</b><span>2025-11-20 00:14</span><p>我被约谈了。剩下的在器材室第三个柜子。别一个人去。</p></div>
    </div>`
  );
};

const CHAPTER_TEXT = {
  1: `<h1>第1章 407的四号床</h1>
    <p>周予安第一次听见那张床响，是在凌晨零点零三分。</p>
    <p>声音不大，像是有人在上面翻了个身。可他睡在下铺，上铺堆着纸箱和旧被子，根本没人。</p>
    <p>他给室友陈默发消息：你听见了吗。</p>
    <p>陈默回得很快：听见了。每天都响。</p>
    <p>他们住的是3号楼407。四张床，只住了两个人。靠窗的下铺空着，床板上贴着一张发黄的纸条，上面写着三个字：不要睡。</p>
    <p>周予安把纸条撕下来，背面还有一行更小的字。</p>
    <p>2015.12.18。</p>`,
  2: `<h1>第2章 2016年的换寝通知</h1>
    <p>学校档案室的网站上，还留着2016年8月26日的一份通知。</p>
    <p>《关于学生宿舍楼功能调整的说明》里写：为进一步优化住宿条件，经研究决定，对3号楼、4号楼功能进行调整。</p>
    <p>没有解释为什么调整，也没有解释为什么要在夜里搬床。</p>
    <p>周予安把网页往下拉，看到一行很小的字：本次调整涉及3号楼四层部分寝室，请相关学生于8月20日22:00前完成搬迁。</p>
    <p>22:00。又是这个时间。</p>
    <p>他想起论坛里那个2016年的帖子。有人问：正常调整需要半夜搬吗？</p>
    <p>没有人回答。</p>`,
  3: `<h1>第3章 体育馆的钢筋</h1>
    <p>林夏第一次走进体育馆西侧的时候，工人们正在拆脚手架。</p>
    <p>看台后面的钢筋被帆布盖着，露出的一截颜色发暗。她蹲下去，用手机拍了两张。图纸上是HRB400，现场用的是普通圆钢，直径也小了一圈。</p>
    <p>她把照片发给在工地做过监理的舅舅。舅舅只回了一句：这不是加固，这是糊弄。</p>
    <p>那天下午，总务处主任钱德海把她叫到办公室。桌上放着一份验收报告，最后一页已经签好了字。</p>
    <p>“你一个学生，管这些做什么。”钱德海说，“学校不会亏待你。”</p>
    <p>林夏没有拿那个信封。她把验收单复印了三份：一份塞进407的床板下面，一份放进体育馆西侧器材室第三个柜子，还有一份寄给了一个她从未见过的人。</p>
    <p>晚上九点四十，钱德海来查寝。他站在门口，没有进来，只说了一句：</p>
    <p>“有些东西，看见了也要当没看见。”</p>
    <p>林夏把门反锁了。她给室友赵敏发了一条消息：如果我明天没醒，别让任何人动我的床。</p>
    <p>第二天早上六点二十，生活老师老张拿备用钥匙捅了半天。门从里面反锁，最后是撞开的。</p>
    <p>窗户开着。桌上的水还是温的。</p>`,
  4: `<h1>第4章 账本</h1>
    <p>那本账不是学校财务室的那本。</p>
    <p>封皮是普通的牛皮纸，第一页写着“2015年体育馆加固工程 备用”。里面的数字对不上图纸，也对不上验收报告。</p>
    <p>钢筋少了两百多吨。钱却一分没少花。</p>
    <p>林夏把最后一页拍下来的时候，手机只剩百分之三的电。她把照片设成了定时邮件，收件人是一个她只在论坛后台见过的ID。</p>
    <p>邮件定在零点发送。</p>
    <p>她没有等到零点。</p>`,
  5: `<h1>第5章 没有找到的手机</h1>
    <p>警方来过三次。</p>
    <p>第一次，他们问寝室里有没有少东西。赵敏说林夏的手机不见了。</p>
    <p>第二次，他们问林夏最近有没有和谁结怨。班主任说没有，林夏成绩好，性格安静。</p>
    <p>第三次，他们带走了那杯水。</p>
    <p>水杯的检测结果没有公开。学校在2016年春天换掉了3号楼所有的门锁，又在暑假把男女寝室对调。</p>
    <p>林夏的母亲来收拾遗物那天，在407门口站了很久。她没有哭，只问了一句：</p>
    <p>“我女儿的手机，你们找到了吗？”</p>
    <p>没有人回答她。</p>`,
  6: `<h1>第6章 四楼杂物间</h1>
    <p>器材室在2016年拆了。里面的柜子被搬到了3号楼四层最里面的杂物间。</p>
    <p>杂物间没有门牌，门是铁的，锁是后来换的。</p>
    <p>周予安在2025年11月19日的晚上，第一次走到那扇门前。他没有钥匙。</p>
    <p>门缝里透出一股旧木头和铁锈的味道。</p>
    <p>他蹲下去，看见门底有一张被踩脏的纸角。他抽出来，是一张复印纸，上面只剩半行字：</p>
    <p>“……如果我没回来，把这份东西交给……”</p>
    <p>后面的字被水泡烂了。</p>`,
  7: `<h1>第7章 赵校长</h1>
    <div class="novel-removed">
      <p class="novel-gone">本章已被作者删除。</p>
      <p>作者有话说：我被约谈了。剩下的东西在器材室第三个柜子。别一个人去。</p>
      <p class="novel-cache-title">网页快照（2025-11-20 00:31）</p>
      <p class="novel-cache">赵广利把那份验收报告推到桌子中间，说：“我让你去把东西拿回来，没让你弄出人命。”</p>
      <p class="novel-cache">钱德海说：“她自己反锁的门。窗户开着，谁都能爬进来。跟我们有什么关系。”</p>
      <p class="novel-cache">“四层那间杂物间呢？”</p>
      <p class="novel-cache">“人已经搬回407了。窗户打开，水杯放桌上。谁都会以为她是在寝室出的事。”</p>
      <p class="novel-cache">“那间寝室呢？”</p>
      <p class="novel-cache">“明年换宿舍。让男生住进去。没人会记得。”</p>
      <p class="novel-cache">——以上内容已被删除。</p>
    </div>`
};

export const novelChapter = (n) => {
  const chapter = NOVEL_CHAPTERS.find((c) => c.n === n);
  if (!chapter) {
    return novelShell(
      `<div class="novel-gone-page"><h1>章节不存在</h1><p>该章节可能已被删除。</p><p>${link(URLS.novelHome, "返回目录")}</p></div>`
    );
  }
  const prev = n > 1 ? link(URLS.novelChapter(n - 1), "上一章") : "<span>上一章</span>";
  const next = n < 7 ? link(URLS.novelChapter(n + 1), "下一章") : "<span>下一章</span>";
  return novelShell(
    `<div class="novel-reader">
      <div class="novel-reader-head">
        <div class="novel-crumb">${link(URLS.novelHome, "雾锁万寿")} &gt; 第${n}章</div>
        <h1>第${n}章 ${chapter.removed ? `<s>${chapter.title}</s>` : chapter.title}</h1>
        <div class="novel-reader-meta">作者：夜航船　更新时间：${chapter.date}　字数：2318</div>
      </div>
      <div class="novel-text">${CHAPTER_TEXT[n] || ""}</div>
      <div class="novel-reader-nav">${prev}<a href="#" data-web="${URLS.novelHome}">目录</a>${next}</div>
      <div class="novel-reader-note">本章完。请支持正版阅读。</div>
      <div class="novel-comments">
        <div class="novel-section-head"><b>本章评论</b><span>共 43 条</span></div>
        <div class="novel-comment"><b>匿名读者</b><span>2025-11-20 00:06</span><p>这章怎么还在。</p></div>
        <div class="novel-comment"><b>路过的鱼</b><span>2025-11-20 00:11</span><p>作者保重。</p></div>
      </div>
    </div>`
  );
};

export const novelMissing = () =>
  novelShell(
    `<div class="novel-gone-page"><h1>书籍不存在</h1><p>您访问的书籍可能已下架。</p><p>${link(URLS.novelHome, "返回《雾锁万寿》")}</p></div>`
  );

// ---------------- 隐藏页 / 历史存档 ----------------

const oldShell = (title, inner) => `<div class="web-page old-archive">
  <div class="archive-banner">历史存档 · 本页内容停止更新于 2015-12-18 · 仅供内部查阅</div>
  <header class="old-head">
    <div class="old-emblem">万</div>
    <div class="old-title"><h1>万寿区实验中学</h1><p>WANSHOU EXPERIMENTAL MIDDLE SCHOOL</p></div>
    <div class="old-date">2015年12月18日 星期五</div>
  </header>
  <nav class="old-nav">
    ${link(URLS.oldHome, "首页")}
    ${link(URLS.oldHome, "学校概况")}
    ${link(URLS.oldHome, "校园新闻")}
    ${link(URLS.oldHome, "通知公告")}
    ${link(URLS.forumHome, "旧版论坛")}
  </nav>
  <div class="old-inner">${inner}</div>
  <footer class="old-foot">
    <p>版权所有 © 万寿区实验中学　地址：万寿区文华路17号</p>
    <p>本站为 2015 年旧版页面，部分链接已失效。</p>
  </footer>
</div>`;

export const schoolOldHome = () =>
  oldShell(
    "",
    `<div class="old-col-main">
      <h2 class="old-h2">校园新闻</h2>
      <div class="old-list">
        <div class="old-row"><i></i>${link(URLS.old1218, "我校一名学生突发疾病，经抢救无效不幸离世")}<time>2015-12-18</time></div>
        <div class="old-row"><i></i>${link(URLS.gymNews, "我校体育馆加固改造工程通过验收")}<time>2015-12-17</time></div>
        <div class="old-row"><i></i>${link(URLS.fireNews, "我校开展冬季消防安全演练")}<time>2015-12-21</time></div>
        <div class="old-row"><i></i>${link(URLS.swapNews, "关于学生宿舍楼功能调整的说明")}<time>2016-08-25</time></div>
      </div>
      <h2 class="old-h2">通知公告</h2>
      <div class="old-list">
        <div class="old-row"><i></i>${link(URLS.oldRoom407, "[内部] 3号楼学生宿舍住宿记录（2015学年）")}<time>2015-09-01</time></div>
        <div class="old-row"><i></i>${link(URLS.oldDiag, "[系统] 工程模式设备诊断")}<time>2015-12-18</time></div>
      </div>
      <div class="old-panel old-panel-inline">
        <h3>站内公告</h3>
        <p>近期有人冒用学校名义在论坛发布不实信息，请广大师生不信谣、不传谣。</p>
        <p class="old-panel-date">2015-12-19 08:40</p>
      </div>
    </div>
    <aside class="old-col-side">
      <div class="old-panel"><h3>友情链接</h3><p>万寿区教育局</p><p>万寿区住建局</p><p>${link(URLS.companySite, "万寿建工集团有限公司")}</p></div>
      <div class="old-panel"><h3>站点信息</h3><p>访问量：12,074</p><p>最后更新：2015-12-18 23:58</p><p>维护：信息中心</p></div>
    </aside>`
  );

export const schoolOld1218 = () =>
  oldShell(
    "",
    `<div class="old-article">
      <h2 class="old-article-title">关于我校学生林夏有关情况的说明</h2>
      <div class="old-article-meta">来源：学校办公室　发布时间：2015-12-19 08:40　浏览：2,318</div>
      <div class="old-article-body">
        <p>2015年12月18日晚，我校高二（7）班学生林夏在寝室突发疾病，经送医抢救无效不幸离世。学校对此深感痛心，已成立工作组做好家属安抚和善后工作。</p>
        <p>经初步了解，该生近期<span class="redacted">与同班同学存在矛盾</span>，情绪波动较大。学校已安排心理教师对同寝室学生进行疏导。</p>
        <p>请广大师生尊重逝者及家属，不信谣、不传谣。对散布不实信息、扰乱学校秩序者，学校将保留追究法律责任的权利。</p>
        <p class="old-article-sign">万寿区实验中学　2015年12月19日</p>
        <p class="old-deleted">［该页面已于 2015-12-19 11:02 删除，本页为缓存快照］</p>
        <p class="old-whisper">那天晚上，四楼停过电。</p>
      </div>
    </div>`
  );

export const linxiaBlog = () =>
  `<div class="web-page sina-blog">
    <div class="sina-top"><span>新浪博客</span><span>博客首页　个人中心　帮助</span></div>
    <div class="sina-head">
      <div class="sina-avatar">夏</div>
      <div class="sina-id">
        <h1>林夏的博客</h1>
        <p>http://blog.sina.com.cn/linxia2015</p>
        <p class="sina-stat">访问：47　关注：3　积分：112　等级：1</p>
      </div>
    </div>
    <div class="sina-body">
      <article class="sina-post">
        <h2>舅舅说钢筋不对</h2>
        <div class="sina-meta">2015-12-15 22:41　分类：没有分类</div>
        <p>今天去体育馆西侧，工人正在拆脚手架。图纸上写的是 HRB400，现场用的却是普通圆钢，直径也小了一圈。</p>
        <p>我把照片发给舅舅。他做了十几年监理，只回我一句：这不是加固，这是糊弄。</p>
        <p>286 万。钱到底花在哪了。</p>
      </article>
      <article class="sina-post">
        <h2>如果我明天没更新</h2>
        <div class="sina-meta">2015-12-17 23:58　分类：没有分类</div>
        <p>验收单我复印了三份。一份塞在 407 的床板下面，一份放在体育馆西侧器材室第三个柜子，还有一份寄给了一个我没见过的人。</p>
        <p>不要相信验收单。上面的日期是后填的。</p>
        <p>如果我明天没更新，别来找我。也别住四号床。</p>
        <p class="sina-typing">门把手在动。</p>
      </article>
      <article class="sina-post sina-creepy">
        <h2>我回来了</h2>
        <div class="sina-meta">2015-12-19 00:12　分类：没有分类</div>
        <p>407 的灯还亮着。</p>
        <p>四号床有人。</p>
      </article>
      <div class="sina-comments">
        <h3>评论（2）</h3>
        <div class="sina-comment"><b>赵敏</b><span>2015-12-19 00:31</span><p>你不是已经……</p></div>
        <div class="sina-comment"><b>匿名</b><span>2015-12-19 06:40</span><p>博主最后登录时间：2015-12-19 00:12</p></div>
      </div>
    </div>
    <div class="sina-foot">新浪公司 版权所有　${link(URLS.archive, "旧档案室")}</div>
  </div>`;

export const wanshouCompany = () =>
  `<div class="web-page company-page">
    <div class="company-top"><span>万寿建工集团有限公司</span><span class="company-stop">网站已停止维护</span></div>
    <div class="company-body">
      <h1>万寿建工</h1>
      <p class="company-tag">房屋建筑工程施工总承包 · 市政公用工程施工总承包</p>
      <div class="company-info">
        <p><span>法定代表人</span><b>钱德海</b></p>
        <p><span>注册资本</span><b>800 万元</b></p>
        <p><span>成立日期</span><b>2009-04-16</b></p>
        <p><span>登记状态</span><b class="company-dead">注销（2017-11-02）</b></p>
      </div>
      <h2>代表工程</h2>
      <div class="company-project">
        <img src="./assets/doc-acceptance.svg" alt="">
        <div>
          <b>万寿区实验中学体育馆加固改造工程</b>
          <p>2015年7月—12月　合同金额 286 万元</p>
          <p>项目负责人：钱德海　验收：2015-12-17</p>
        </div>
      </div>
      <p class="company-note">本站建于 2011 年，2017 年后未再更新。部分页面无法访问。</p>
    </div>
  </div>`;

export const creepy404 = () =>
  `<div class="web-page creepy-page">
    <div class="creepy-404">404</div>
    <p class="creepy-text" id="creepy-text">你要找的页面不存在。</p>
    <p class="creepy-sub">${link(URLS.oldHome, "返回旧版首页")}</p>
    <p class="creepy-hidden">但你要找的人在这里。</p>
    <p class="creepy-tiny">${link(URLS.creepy404, "刷新")}　${link(URLS.creepy404 + "?again=1", "重试")}</p>
  </div>`;

export const room407Records = () =>
  `<div class="web-page records-page">
    <div class="records-top"><span>万寿区实验中学 · 宿舍管理系统（旧版）</span><span class="records-intranet">内网访问</span></div>
    <div class="records-body">
      <h1>3号楼 407 住宿记录</h1>
      <h2>2015 学年</h2>
      <table>
        <thead><tr><th>床位</th><th>姓名</th><th>班级</th><th>入住</th><th>备注</th></tr></thead>
        <tbody>
          <tr><td>1号</td><td>林夏</td><td>高二（7）班</td><td>2015-09-01</td><td>2015-12-19 退宿</td></tr>
          <tr><td>2号</td><td>赵敏</td><td>高二（7）班</td><td>2015-09-01</td><td>2016-06-30 毕业</td></tr>
          <tr><td>3号</td><td>孙晓</td><td>高二（7）班</td><td>2015-09-01</td><td>2016-06-30 毕业</td></tr>
          <tr><td>4号</td><td>—</td><td>—</td><td>—</td><td class="records-mark">未分配</td></tr>
        </tbody>
      </table>
      <h2>2025 学年</h2>
      <table>
        <thead><tr><th>床位</th><th>姓名</th><th>班级</th><th>入住</th><th>备注</th></tr></thead>
        <tbody>
          <tr><td>2号</td><td>陈默</td><td>高二（3）班</td><td>2025-09-01</td><td>—</td></tr>
          <tr><td>4号</td><td>周予安</td><td>高二（5）班</td><td>2025-09-01</td><td class="records-mark">总务处单独调整</td></tr>
        </tbody>
      </table>
      <div class="records-note">备注：407 四号床自 2015-12-19 起标记为“未分配”。2025-08-30 由总务处单独调整分配，操作员：QDH-004。</div>
      <div class="records-warn">您的访问已被记录。</div>
    </div>
  </div>`;

export const oldDiag = () =>
  `<div class="web-page diag-page">
    <div class="diag-head">工程模式 · 设备诊断</div>
    <div class="diag-body">
      <div class="diag-row"><span>设备型号</span><b>WanPhone X7</b></div>
      <div class="diag-row"><span>基带版本</span><b>W7A2-2511-0407</b></div>
      <div class="diag-row"><span>IMEI</span><b>已隐藏</b></div>
      <div class="diag-row"><span>最近连接</span><b>3号楼4层 407室 微蜂窝</b></div>
      <div class="diag-row"><span>连接时间</span><b>2015-12-18 23:06</b></div>
      <div class="diag-row"><span>信号强度</span><b>— 87 dBm</b></div>
      <div class="diag-warn">[WARN] 设备指纹不匹配<br>[INFO] 上次连接：2015-12-18 23:06<br>[INFO] 连接位置：3号楼4层 407室</div>
      <p class="diag-back">${link(URLS.oldHome, "返回")}</p>
    </div>
  </div>`;

// ---------------- campus portal ----------------

const portalShell = (inner) => `
<div class="web-page portal-page">
  <header class="portal-top">
    <div class="portal-wrap">
      <span>万寿区实验中学 · 统一身份认证</span>
      <span>校园门户</span>
    </div>
  </header>
  <main class="portal-main">
    <div class="portal-wrap">${inner}</div>
  </main>
  <footer class="portal-footer">
    <div class="portal-wrap">信息中心维护 · 内线 8014 · 仅限校内网络访问</div>
  </footer>
</div>`;

const portalError = (msg) =>
  msg ? `<div class="portal-error">${escapeText(msg)}</div>` : "";

const portalLogin = (flags = {}) => `
${portalShell(`
  <section class="portal-card">
    <div class="portal-card-hd">
      <h1 class="portal-title">统一身份认证</h1>
      <p class="portal-sub">WANSHOU UNIFIED IDENTITY</p>
      <div class="portal-tabs">
        <span class="portal-tab on">学生登录</span>
        ${link(URLS.portalStaff, "教工登录", "portal-tab")}
      </div>
    </div>
    <form class="portal-form" data-web-login="student">
      ${portalError(flags.portalError)}
      <label class="portal-field">学号
        <input name="uid" inputmode="numeric" autocomplete="username" placeholder="请输入学号">
      </label>
      <label class="portal-field">密码
        <input name="pwd" type="password" autocomplete="current-password" placeholder="请输入密码">
      </label>
      <p class="portal-hint">初始密码为身份证号后 6 位。首次登录后请及时修改。</p>
      <button class="portal-btn" type="submit">登 录</button>
    </form>
    <div class="portal-links">
      <span>2025级新生统一认证</span>
      <span>忘记密码请联系辅导员</span>
    </div>
  </section>
  <p class="portal-footnote">本系统仅用于住宿、成绩与一卡通查询。请勿在公共设备上保存密码。</p>
`)}`;

const studentPortal = (flags = {}) => {
  if (!flags.studentLoggedIn) {
    return portalShell(`
      <section class="portal-card">
        <div class="portal-dash">
          <h1 class="portal-title">无权访问</h1>
          <p class="portal-hint">请先登录学生账号。</p>
          <p class="portal-note">${link(URLS.portal, "返回登录")}</p>
        </div>
      </section>`);
  }
  return portalShell(`
    <section class="portal-card">
      <div class="portal-dash">
        <div class="portal-user">
          <span class="portal-avatar">周</span>
          <div><b>周予安</b><span>2025级（5）班 · 学号 2025030711</span></div>
        </div>
        <div class="portal-grid">
          <div class="portal-stat"><span>宿舍</span><b>3号楼 407</b></div>
          <div class="portal-stat"><span>床位</span><b>4号床</b></div>
          <div class="portal-stat"><span>入住</span><b>2025-08-30</b></div>
          <div class="portal-stat"><span>辅导员</span><b>周老师</b></div>
        </div>
        <div class="portal-panel">
          <h3>通知 · 3号楼四层封闭检修</h3>
          <p>3号楼四层自 11 月 24 日起封闭检修，施工期间禁止学生进入。四层原器材室物品已转移，请勿逗留。</p>
          <p class="portal-sign">总务处 钱德海 · 工号 QDH-004 · 内线 8014</p>
        </div>
        <div class="portal-panel">
          <h3>一卡通</h3>
          <table class="portal-table">
            <tr><td>最近消费</td><td>2025-11-21 18:22 · 第二食堂 · ¥12.50</td></tr>
            <tr><td>卡片状态</td><td>正常</td></tr>
            <tr><td>挂失</td><td>未挂失</td></tr>
          </table>
        </div>
        <p class="portal-note">${link(URLS.portalStaff, "教工入口")}</p>
      </div>
    </section>`);
};

const staffPortal = (flags = {}) => {
  if (flags.staffLoggedIn) return staffDashboard(flags);
  if (flags.staffStage === "code") return staffCodePage(flags);
  if (flags.staffStage === "reset") return staffResetPage(flags);

  return portalShell(`
    <section class="portal-card">
      <div class="portal-card-hd">
        <h1 class="portal-title">教工统一身份认证</h1>
        <p class="portal-sub">STAFF ACCESS · 总务处 / 信息中心</p>
        <div class="portal-tabs">
          ${link(URLS.portal, "学生登录", "portal-tab")}
          <span class="portal-tab on">教工登录</span>
        </div>
      </div>
      <form class="portal-form" data-web-login="staff">
        ${portalError(flags.staffError)}
        <label class="portal-field">工号
          <input name="uid" autocomplete="username" placeholder="例：QDH-004">
        </label>
        <label class="portal-field">密码
          <input name="pwd" type="password" autocomplete="current-password" placeholder="请输入密码">
        </label>
        <p class="portal-hint">教工账号为工号。首次登录请先通过“忘记密码”完成重置。</p>
        <button class="portal-btn" type="submit">登 录</button>
      </form>
      <div class="portal-links">
        ${link(URLS.portalForgot, "忘记密码")}
        <span>内线 8014</span>
      </div>
    </section>`);
};

const staffForgot = (flags = {}) => portalShell(`
  <section class="portal-card">
    <div class="portal-card-hd">
      <h1 class="portal-title">找回教工密码</h1>
      <p class="portal-sub">身份验证 · 第一步</p>
    </div>
    <form class="portal-form" data-web-login="staffForgot">
      ${portalError(flags.staffForgotError)}
      <p class="portal-hint">请回答账号绑定的安全问题。答案区分大小写，可省略空格。</p>
      <label class="portal-field">安全问题：2015 年体育馆加固改造工程的项目编号是？
        <input name="answer" autocomplete="off" placeholder="格式：2015-JG-XXXX">
      </label>
      <button class="portal-btn" type="submit">下一步</button>
    </form>
    <div class="portal-links">
      ${link(URLS.portalStaff, "返回登录")}
      <span>内线 8014</span>
    </div>
  </section>`);

const staffCodePage = (flags = {}) => portalShell(`
  <section class="portal-card">
    <div class="portal-card-hd">
      <h1 class="portal-title">输入验证码</h1>
      <p class="portal-sub">身份验证 · 第二步</p>
    </div>
    <form class="portal-form" data-web-login="staffCode">
      ${portalError(flags.staffCodeError)}
      <p class="portal-hint">验证码已发送至 <b>zwc@wszx.edu.cn</b>。请打开邮件查看，10 分钟内有效。</p>
      <label class="portal-field">验证码
        <input name="code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="6 位数字">
      </label>
      <button class="portal-btn" type="submit">验 证</button>
    </form>
    <div class="portal-links">
      ${link(URLS.portalForgot, "重新验证")}
      <span>没收到？检查垃圾邮件</span>
    </div>
  </section>`);

const staffResetPage = (flags = {}) => portalShell(`
  <section class="portal-card">
    <div class="portal-card-hd">
      <h1 class="portal-title">设置新密码</h1>
      <p class="portal-sub">身份验证 · 第三步</p>
    </div>
    <form class="portal-form" data-web-login="staffReset">
      ${portalError(flags.staffResetError)}
      <label class="portal-field">新密码
        <input name="pwd" type="password" autocomplete="new-password" placeholder="至少 8 位，含字母和数字">
      </label>
      <label class="portal-field">确认新密码
        <input name="pwd2" type="password" autocomplete="new-password" placeholder="再次输入">
      </label>
      <p class="portal-hint">重置后该账号将立即生效。</p>
      <button class="portal-btn" type="submit">完成重置</button>
    </form>
    <div class="portal-links">
      ${link(URLS.portalStaff, "返回登录")}
      <span>QDH-004</span>
    </div>
  </section>`);

const staffDashboard = (flags = {}) => portalShell(`
  <section class="portal-card">
    <div class="portal-dash">
      <div class="portal-user">
        <span class="portal-avatar">钱</span>
        <div><b>钱德海</b><span>总务处 · 工号 QDH-004 · 管理员</span></div>
      </div>
      <div class="portal-panel">
        <h3>体育馆加固工程 · 2015-JG-1218</h3>
        <table class="portal-table">
          <tr><td>施工单位</td><td>万寿建工集团有限公司</td></tr>
          <tr><td>项目负责人</td><td>钱德海</td></tr>
          <tr><td>监理</td><td>赵广利</td></tr>
          <tr><td>验收日期</td><td>2015-12-17</td></tr>
          <tr><td>验收结论</td><td><b class="portal-red">合格</b>（纸质原件与扫描件不一致）</td></tr>
        </table>
        <p class="portal-note">${link(URLS.staffAcceptance, "查看验收单扫描件")}</p>
      </div>
      <div class="portal-panel">
        <h3>2015-12-18 值班记录</h3>
        <ul class="portal-timeline">
          <li><b>22:40</b>3号楼四层线路检修，全层停电。</li>
          <li><b>23:06</b>四层西侧通道机离线。</li>
          <li><b>23:10</b>四层安全出口由外锁闭。</li>
          <li><b>23:40</b>校医到达 3 号楼。</li>
          <li><b>00:20</b>巡查：杂物间门反锁，无人应答。</li>
          <li><b>06:20</b>407 寝室发现学生林夏死亡。</li>
        </ul>
      </div>
      <div class="portal-panel">
        <h3>3号楼四层封楼申请</h3>
        <p>申请人：钱德海　日期：2015-12-19　理由：线路老化，存在安全隐患。</p>
        <p class="portal-sign">审批状态：已通过（赵广利）</p>
      </div>
      <div class="portal-panel">
        <h3>账号操作日志</h3>
        <table class="portal-table">
          <tr><td>2015-12-18 23:04</td><td>登录成功 · 3号楼四层 · 172.16.4.7</td></tr>
          <tr><td>2015-12-18 23:12</td><td>导出：2015-JG-1218.pdf</td></tr>
          <tr><td>2015-12-19 00:12</td><td>登录成功 · 总务处办公室</td></tr>
        </table>
        <p class="portal-note portal-red">注意：23:04 的登录位置不在总务处办公室。</p>
      </div>
      <div class="portal-actions">
        <button class="portal-action primary" data-staff-action="export">导出工程档案</button>
        <button class="portal-action" data-staff-action="publish">公开档案</button>
        <button class="portal-action danger" data-staff-action="delete">删除记录</button>
      </div>
      <p class="portal-note">${
        flags.archiveExported
          ? "已导出：2015-JG-1218.zip（密码 1218）· 可在文件管理中查看"
          : "导出后将生成加密压缩包，密码为事件日期。"
      }</p>
    </div>
  </section>`);

const staffAcceptance = (flags = {}) => {
  if (!flags.staffLoggedIn) return staffPortal(flags);
  return portalShell(`
    <section class="portal-card">
      <div class="portal-dash">
        <h1 class="portal-title portal-title-sm">体育馆加固工程验收单</h1>
        <p class="portal-sub">扫描件 · 2015-12-17 16:20</p>
        <img class="portal-scan" src="./assets/doc-acceptance.svg" alt="验收单扫描件">
        <table class="portal-table portal-table-spaced">
          <tr><td>项目编号</td><td>2015-JG-1218</td></tr>
          <tr><td>施工单位</td><td>万寿建工集团有限公司</td></tr>
          <tr><td>项目负责人</td><td>钱德海（QDH-004）</td></tr>
          <tr><td>监理</td><td>赵广利</td></tr>
          <tr><td>验收结论</td><td>合格</td></tr>
          <tr><td>备注</td><td>钢筋检测报告缺失；签字日期早于验收会一天。</td></tr>
        </table>
        <p class="portal-note">${link(URLS.staffHome, "返回后台")}</p>
      </div>
    </section>`);
};

const portalMissing = () => portalShell(`
  <section class="portal-card">
    <div class="portal-dash">
      <h1 class="portal-title">页面不存在</h1>
      <p class="portal-hint">该页面可能已被删除或权限不足。</p>
      <p class="portal-note">${link(URLS.portal, "返回统一身份认证")}</p>
    </div>
  </section>`);

// ---------------- 2015 archive ----------------

const archiveShell = (inner) => `
<div class="web-page archive-page">
  <header class="archive-top">
    <div class="archive-wrap">
      <span>万寿区实验中学 · 档案室</span>
      <span>2015 年前数据</span>
    </div>
  </header>
  <main class="archive-main">
    <div class="archive-wrap">${inner}</div>
  </main>
  <footer class="archive-foot">档案室 · 仅限校内查询 · 最后同步 2015-12-19 06:40</footer>
</div>`;

const archiveError = (msg) =>
  msg ? `<div class="archive-error">${escapeText(msg)}</div>` : "";

const archiveLogin = (flags = {}) => archiveShell(`
  <section class="archive-card">
    <div class="archive-stamp">ARCHIVE ACCESS / 2015</div>
    <h1 class="archive-title">校友档案查询</h1>
    <p class="archive-hint">账号：姓名拼音 + 入学年份后两位<br>密码：房间号 + 月日（4 位）</p>
    <form class="archive-form" data-web-login="archiveLogin">
      ${archiveError(flags.archiveError)}
      <label class="archive-field">账号
        <input name="uid" autocomplete="username" placeholder="请输入校友账号">
      </label>
      <label class="archive-field">密码
        <input name="pwd" type="password" autocomplete="current-password" placeholder="请输入密码">
      </label>
      <button class="archive-btn" type="submit">进入档案</button>
    </form>
    <p class="archive-small">仅限 2015 届校友。连续三次失败会留下访问记录。</p>
  </section>`);

const archiveCode = (flags = {}) => archiveShell(`
  <section class="archive-card">
    <div class="archive-stamp">SECONDARY VERIFY</div>
    <h1 class="archive-title">二级验证</h1>
    <p class="archive-hint">该账号已启用二级验证。<br>请输入 2015-12-18 录音开始的时间（HHMM）。</p>
    <form class="archive-form" data-web-login="archiveCode">
      ${archiveError(flags.archiveCodeError)}
      <label class="archive-field">验证码
        <input name="code" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="4 位数字">
      </label>
      <button class="archive-btn" type="submit">验 证</button>
    </form>
    <p class="archive-small">提示：录音在收件箱的附件里，文件名里有时间。</p>
  </section>`);

const archiveHome = (flags = {}) => archiveShell(`
  <section class="archive-card">
    <div class="archive-stamp">LIN XIA / 2015 · 已登录</div>
    <h1 class="archive-title">林夏的档案</h1>
    <p class="archive-meta">2015级（7）班 · 最后登录 2015-12-18 23:06 · IP 172.16.4.7</p>
    <div class="archive-doc">
      <h2>最后一篇草稿</h2>
      <p>如果有人在看这个页面，说明我已经不在了。</p>
      <p>验收单的真件在四层杂物间第三个柜子，钥匙在四号床床板背面。</p>
      <p>他们没有把记录删干净。值班记录还在总务处后台。</p>
      <p>不要相信 12 月 19 日的那条博客。那不是我发的。</p>
      <p class="archive-sign">—— 林夏，2015-12-18 23:06</p>
    </div>
    <div class="archive-files">
      <h3>我的文件（3）</h3>
      <div class="archive-file"><b>验收单_原件.pdf</b><span>已解锁到相册</span></div>
      <div class="archive-file"><b>四层平面图.dwg</b><span>已记录到备忘录</span></div>
      <div class="archive-file"><b>REC_20151218_2306.m4a</b><span>录音 · 00:47</span></div>
    </div>
    <img class="archive-scan" src="./assets/doc-acceptance.svg" alt="验收单原件">
    <p class="archive-small">四层杂物间第三个柜子。钥匙在四号床床板背面。</p>
  </section>`);

// ---------------- router ----------------

export function normalizeUrl(raw) {
  let value = String(raw || "").trim();
  if (!value) return "";
  if (!/^https?:\/\//i.test(value)) value = "https://" + value;
  try {
    const u = new URL(value);
    return u.toString();
  } catch {
    return "";
  }
}

export function resolveWeb(rawUrl, state = {}) {
  const url = normalizeUrl(rawUrl);
  if (!url) {
    return {
      url: "",
      title: "无法访问此网站",
      kind: "error",
      html: webError("", "ERR_INVALID_URL")
    };
  }

  let u;
  try {
    u = new URL(url);
  } catch {
    return {
      url,
      title: "无法访问此网站",
      kind: "error",
      html: webError(url, "ERR_INVALID_URL")
    };
  }

  const host = u.hostname.toLowerCase();
  const path = u.pathname;

  if (host === "www.wandianzw.com" || host === "wandianzw.com" || host === "m.wandianzw.com") {
    const match = path.match(/^\/book\/40371\/(\d+)\.html$/);
    if (path === "/book/40371/" || path === "/book/40371" || path === "/book/40371/index.html") {
      return { url, title: "雾锁万寿 - 万点中文网", kind: "novel", html: novelHome() };
    }
    if (match) {
      const n = Number(match[1]);
      const chapter = NOVEL_CHAPTERS.find((c) => c.n === n);
      return {
        url,
        title: `雾锁万寿 第${n}章${chapter ? " " + chapter.title : ""} - 万点中文网`,
        kind: "novel",
        html: novelChapter(n)
      };
    }
    return { url, title: "书籍不存在 - 万点中文网", kind: "novel", html: novelMissing() };
  }

  if (host === "www.wszx.edu.cn" || host === "wszx.edu.cn") {
    let page = null;
    let title = "万寿区实验中学";

    if (path === "/" || path === "/index.html" || path === "") {
      page = officialHome();
    } else if (path === "/news/2016-08-26.html") {
      page = officialSwapNews();
      title = "关于学生宿舍楼功能调整的说明";
    } else if (path === "/news/2015-12-21.html") {
      page = officialFireNews();
      title = "我校开展冬季消防安全演练";
    } else if (path === "/news/2015-12-17.html") {
      page = officialGymNews();
      title = "我校体育馆加固改造工程通过验收";
    } else if (path === "/notice/2025-11-24.html") {
      page = officialClosureNotice();
      title = "关于3号楼四层临时封闭检修的通知";
    } else if (path === "/notice/2025-11-20.html") {
      page = officialSafetyNotice();
      title = "关于开展2025年冬季校园安全隐患排查的通知";
    } else if (path === "/old/2015/" || path === "/old/2015" || path === "/old/2015/index.html") {
      page = schoolOldHome();
      title = "万寿区实验中学（2015年旧版）";
    } else if (path === "/old/2015/news/2015-12-18.html") {
      page = schoolOld1218();
      title = "关于我校学生林夏有关情况的说明";
    } else if (path === "/old/2015/room407.html") {
      page = room407Records();
      title = "3号楼407住宿记录（旧版）";
    } else if (path === "/old/2015/diag.html") {
      page = oldDiag();
      title = "工程模式 · 设备诊断";
    } else if (path === "/404/404/404.html") {
      page = creepy404();
      title = "404";
    } else if (path === "/about/history.html") {
      page = officialHistory();
      title = "校史沿革";
    } else if (path === "/about/" || path === "/about") {
      page = officialAbout();
      title = "学校概况";
    } else if (path === "/contact.html") {
      page = officialContact();
      title = "联系我们";
    } else if (path === "/news/" || path === "/news") {
      page = officialNewsList();
      title = "校园新闻";
    } else if (path === "/notice/" || path === "/notice") {
      page = officialNoticeList();
      title = "通知公告";
    } else if (path === "/search" || path === "/search/") {
      const q = new URLSearchParams(u.search).get("q") || "";
      page = officialSearch(q);
      title = q ? `搜索：${q}` : "站内搜索";
    } else if (path.startsWith("/party") || path.startsWith("/edu")) {
      const section = path.startsWith("/party") ? "党群工作" : "教育教学";
      page = officialSection(section);
      title = section;
    } else if (path.startsWith("/service")) {
      page = officialSection("校园服务");
      title = "校园服务";
    } else {
      page = officialMissing();
      title = "页面不存在";
    }

    return { url, title, kind: "official", html: page };
  }

  if (host === "portal.wszx.edu.cn") {
    const flags = state.flags || {};
    let page = null;
    let title = "统一身份认证";

    if (path === "/" || path === "/index.html" || path === "") {
      page = flags.studentLoggedIn ? studentPortal(flags) : portalLogin(flags);
      title = "统一身份认证 · 学生";
    } else if (path === "/student/home" || path === "/student/home/") {
      page = studentPortal(flags);
      title = "校园门户 · 学生";
    } else if (path === "/staff" || path === "/staff/") {
      page = staffPortal(flags);
      title = "教工统一身份认证";
    } else if (path === "/staff/forgot" || path === "/staff/forgot/") {
      page = staffForgot(flags);
      title = "找回教工密码";
    } else if (path === "/staff/home" || path === "/staff/home/") {
      page = flags.staffLoggedIn ? staffDashboard(flags) : staffPortal(flags);
      title = "总务处后台";
    } else if (path === "/staff/acceptance" || path === "/staff/acceptance/") {
      page = staffAcceptance(flags);
      title = "工程验收单";
    } else {
      page = portalMissing();
      title = "页面不存在";
    }

    return { url, title, kind: "portal", html: page };
  }

  if (host === "archive.wszx.edu.cn") {
    const flags = state.flags || {};
    const page = flags.archiveLoggedIn
      ? archiveHome(flags)
      : flags.archiveStage === "code"
        ? archiveCode(flags)
        : archiveLogin(flags);
    return {
      url,
      title: flags.archiveLoggedIn ? "档案室 · 林夏" : "档案室",
      kind: "archive",
      html: page
    };
  }

  if (host === "m.wanso.com") {
    const q = new URLSearchParams(u.search).get("q") || "";
    return {
      url,
      title: q ? `搜索：${q}` : "万搜",
      kind: "search",
      html: wansoSearch(q)
    };
  }

  if (host === "bbs.wszx.edu.cn") {
    let page = null;
    let title = "万寿树下 · 校园论坛";

    if (path === "/" || path === "/index.php" || path === "") {
      page = forumHome();
    } else if (path === "/archiver/tid-20151218.html") {
      page = forumThread407();
      title = "3号楼407，2015年12月18日";
    } else if (path === "/thread-20160826.html") {
      page = forumThreadSwap();
      title = "2016年换宿舍那事有人记得吗？";
    } else if (path === "/archiver/tid-20151217.html") {
      page = forumThreadGym();
      title = "体育馆西侧为什么封了";
    } else if (path === "/thread-20251119.html") {
      page = forumThreadNovel();
      title = "有人看过《雾锁万寿》吗？";
    } else if (path === "/search" || path === "/search.php") {
      const q = new URLSearchParams(u.search).get("q") || "";
      page = forumSearch(q);
      title = q ? `搜索：${q}` : "论坛搜索";
    } else if (
      path.startsWith("/member.php") ||
      path.startsWith("/thread-") ||
      path.startsWith("/archiver/")
    ) {
      page = path.startsWith("/member.php") ? forumClosed() : forumUnavailable();
    } else {
      page = forumClosed();
    }

    if (page) {
      return { url, title, kind: "forum", html: page };
    }
  }

  if (host === "blog.sina.com.cn" || host === "www.blog.sina.com.cn") {
    if (path === "/linxia2015" || path === "/linxia2015/" || path === "/" || path === "") {
      return { url, title: "林夏的博客", kind: "blog", html: linxiaBlog() };
    }
    return {
      url,
      title: "博客不存在",
      kind: "error",
      html: webError(host, "ERR_BLOG_NOT_FOUND")
    };
  }

  if (host === "www.wanshoujg.com" || host === "wanshoujg.com") {
    return { url, title: "万寿建工集团有限公司", kind: "company", html: wanshouCompany() };
  }

  return {
    url,
    title: "无法访问此网站",
    kind: "error",
    html: webError(host, state.netDown ? "ERR_INTERNET_DISCONNECTED" : "ERR_NAME_NOT_RESOLVED", !!state.netDown)
  };
}
