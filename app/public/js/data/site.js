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
  safetyNotice: "https://www.wszx.edu.cn/notice/2025-11-20.html",
  forumHome: "https://bbs.wszx.edu.cn/",
  forum407: "https://bbs.wszx.edu.cn/archiver/tid-20151218.html",
  forumSwap: "https://bbs.wszx.edu.cn/thread-20160826.html",
  wanso: "https://m.wanso.com/s"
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
    <div class="off-history-item"><b>2015-12</b>　我校开展冬季消防安全演练。</div>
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
        </div>
      </section>
      <section class="off-panel">
        <div class="off-panel-head"><h2>通知公告</h2>${link(URLS.schoolNotice, "更多")}</div>
        <div class="off-notice-list">
          <div class="off-notice-item"><span class="notice-tag">最新</span>${link(URLS.safetyNotice, "关于开展2025年冬季校园安全隐患排查的通知")}<br><time style="font-family:var(--font-forum);font-size:9.5px;color:#aaa;">2025-11-20</time></div>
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
        <div class="off-news-item">${link("https://www.wszx.edu.cn/notice/2025-11-12.html", "2025—2026学年第一学期期中考试安排")}<time>2025-11-12</time></div>
        <div class="off-news-item">${link("https://www.wszx.edu.cn/notice/2025-10-28.html", "关于校园卡系统升级的通知")}<time>2025-10-28</time></div>
        <div class="off-news-item">${link(URLS.swapNews, "关于学生宿舍楼功能调整的说明")}<time>2016-08-25</time></div>
      </div>
    </div>
  </div>`
  );

const SEARCH_INDEX = [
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
      num: "9 / 1204",
      last: "2019-11-03",
      hot: true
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
        <span>查看：1204</span>
        <span>回复：9</span>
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

export const forumSearch = (q) => {
  const query = (q || "").trim();
  const threads = [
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
    title: "有没有人觉得3号楼4层不太对 - 万寿树下",
    url: URLS.forum407,
    source: "bbs.wszx.edu.cn",
    text: "3号楼4层，晚上总有人在走廊里走来走去。原帖已并入存档。",
    tags: ["3号楼", "4层", "宿舍", "怪谈", "走廊"]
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
    } else if (path === "/notice/2025-11-20.html") {
      page = officialSafetyNotice();
      title = "关于开展2025年冬季校园安全隐患排查的通知";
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

  return {
    url,
    title: "无法访问此网站",
    kind: "error",
    html: webError(host, state.netDown ? "ERR_INTERNET_DISCONNECTED" : "ERR_NAME_NOT_RESOLVED", !!state.netDown)
  };
}
