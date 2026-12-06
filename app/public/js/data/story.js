// 万寿中学 · 剧情数据
// 时间 t 为「2025-11-21 00:00」起的绝对分钟数，跨午夜后继续累加。

export const DAY = 1440;
export const START_T = 21 * 60 + 58;
export const MIDNIGHT = 24 * 60;

export const META = {
  startT: START_T,
  startDateISO: "2025-11-21",
  school: "万寿区实验中学",
  carrier: "中国移动",
  weather: {
    city: "万寿区",
    temp: 9,
    low: 3,
    high: 10,
    text: "阴转雾",
    note: "夜间有雾，能见度较低"
  },
  batteryStart: 76,
  device: {
    model: "WanPhone X7",
    os: "WanOS 3.2",
    android: "Android 15",
    storage: "128 GB",
    ram: "8 GB",
    serial: "W7A2-2511-0407"
  },
  schoolInfo: {
    site: "www.wszx.edu.cn",
    forum: "bbs.wszx.edu.cn",
    address: "万寿区文华路17号",
    phone: "0516-88074000"
  }
};

export const MAILS = [
  {
    id: "notice",
    fromName: "总务处",
    fromAddr: "zwc@wszx.edu.cn",
    time: 17 * 60 + 32,
    subject: "关于3号楼四层封闭施工与周末留宿的通知",
    snippet: "11月24日起对3号楼四层进行线路检修，施工期间请勿进入四层。",
    readDefault: true,
    avatar: "务",
    color: "#4d6a88",
    body: `各位留宿同学：

本周末（11月21日—23日）留宿学生请于22:30前返回宿舍。3号楼、4号楼门禁照常运行，请随身携带校园卡。

因线路检修，11月24日（周一）起，3号楼四层将整体封闭。施工期间请勿进入四层，勿在走廊堆放个人物品。

如有物品遗留在四层，请于周日晚前联系总务处登记。值班室内线：8014。

总务处
2025年11月21日`
  },
  {
    id: "net",
    fromName: "校园网服务中心",
    fromAddr: "net@wszx.edu.cn",
    time: 9 * 60 + 10,
    subject: "本月校园网流量使用提醒",
    snippet: "您本月套餐流量已使用80%，23:30 后需重新认证。",
    readDefault: true,
    avatar: "网",
    color: "#4b7a62",
    body: `同学你好：

截至11月21日，你本月校园网套餐流量已使用 80%。宿舍区夜间（23:00—06:00）不限速，但每日 23:30 后需重新登录认证。

近期3号楼四层微蜂窝设备维护，407 附近可能出现短时断网。如遇网络异常，请先检查是否已连接「WSCampus-Student」，再尝试重新认证。

校园网服务中心
2025年11月21日`
  },
  {
    id: "oldstudent",
    fromName: "旧校友",
    fromAddr: "oldstudent2015@163.com",
    time: 22 * 60,
    subject: "关于3号楼407，有件事想告诉你",
    snippet: "如果你现在住在3号楼407，请把这封邮件看完。今晚不要睡。",
    readDefault: false,
    avatar: "旧",
    color: "#6d4b4b",
    anonymous: true,
    attachments: [
      {
        type: "photo",
        photoId: "seal",
        name: "3号楼407_封条.jpg",
        meta: "JPG · 2.1 MB"
      },
      {
        type: "audio",
        recordingId: "rec2015",
        name: "REC_20151218_2306.m4a",
        meta: "M4A · 0:47"
      }
    ],
    body: `周予安同学：

冒昧打扰。我是2015级的学生，比你大很多届。
写这封信之前，我确认过三遍你现在住的寝室号。

2015年12月18日，3号楼四层停过电。第二天早上，学校发过一则说明，后来删掉了。
说明里写的是“突发疾病”。
我认识她。她身体很好，运动会报的是八百米。

她那年一直在查体育馆的加固工程。验收单她复印过几份，具体放在哪里，我当时没问。
12月17日晚上，她还在论坛发帖。
第二天早上，她的手机不见了。

后来学校换了宿舍楼。再后来，论坛的帖子也打不开了。

有些东西她没来得及交出去。我把能找回的部分放在了你的下载目录里，压缩包叫407_资料.zip。
密码是十二月的那个星期五。四位数字。
别用校园网解压。

今晚如果收到你室友号码发来的消息，先别回。
等他打电话过来，再决定要不要接。

旧论坛的存档还能打开：
https://bbs.wszx.edu.cn/archiver/tid-20151218.html

附件是当年拍的照片，还有一段录音。
录音别外放。

——一个还记得的人`
  },
  {
    id: "oldstudent2",
    fromName: "旧校友",
    fromAddr: "oldstudent2015@163.com",
    time: 1440,
    requiresFlag: "chapter2",
    subject: "关于四楼，还有一件事",
    snippet: "如果周一之前没人去拿，它会和其他东西一起被清走。",
    readDefault: false,
    avatar: "旧",
    color: "#6d4b4b",
    anonymous: true,
    choices: [
      { id: "school", label: "我会回学校" },
      { id: "duty", label: "先联系值班室" },
      { id: "delete", label: "删掉，当作没看见" }
    ],
    attachments: [
      {
        type: "photo",
        photoId: "diary",
        name: "diary_03.jpg",
        meta: "JPG · 1.4 MB"
      },
      {
        type: "audio",
        recordingId: "rec2015b",
        name: "REC_20151218_2312.m4a",
        meta: "M4A · 0:32"
      }
    ],
    body: `你看到论坛里的帖子了吗。

有件事我一直没想明白。2016年器材室拆的时候我在场。柜子是单独搬走的，没跟别的东西一起。
后来我听说，它被放进了3号楼四层最里面那间。那间屋子没有门牌。

周一学校要封四楼，通知上写的是线路检修。
可那层楼的线路2016年就改过一遍。

有人把这件事写成了小说。第3章和第7章，你可以看看：
https://www.wandianzw.com/book/40371/

2015年12月17日的旧帖还留着：
https://bbs.wszx.edu.cn/archiver/tid-20151217.html

学校的旧版网站没有关干净：
https://www.wszx.edu.cn/old/2015/

她的博客还在。最后一条不是她发的：
https://blog.sina.com.cn/linxia2015

附件是我从她母亲那里翻拍的一页日记。只有这一页。
别一个人去。

——一个还记得的人`
  },
  {
    id: "anon",
    fromName: "（无发件人）",
    fromAddr: "postmaster@[127.0.0.1]",
    timeFlag: "anonMailAt",
    requiresFlag: "hiddenSite",
    subject: "（无主题）",
    snippet: "这封邮件没有正文。",
    readDefault: false,
    avatar: "？",
    color: "#1d1f24",
    anonymous: true,
    body: `（这封邮件没有正文。）

—— 原邮件正文在传输中丢失 ——

发送时间：2015-12-18 23:06
发件人：未知
退信地址：postmaster@[127.0.0.1]`
  }
];

export const THREADS = [
  {
    id: "chen",
    name: "陈默",
    subtitle: "舍友 · 3号楼407",
    avatar: "默",
    color: "#3f5f83",
    initial: [
      { from: "them", text: "明天帮我带个充电宝？", at: 20 * 60 + 12 },
      { from: "me", text: "行", at: 20 * 60 + 14, status: "delivered" },
      { from: "them", text: "谢了", at: 20 * 60 + 14 },
      { from: "them", text: "今晚宿舍就我一个，还挺清静", at: 20 * 60 + 16 }
    ]
  },
  {
    id: "mom",
    name: "妈妈",
    subtitle: "手机",
    avatar: "妈",
    color: "#8a5d6a",
    initial: [
      { from: "them", text: "到家了吗", at: 19 * 60 + 42 },
      { from: "me", text: "到了", at: 19 * 60 + 45, status: "delivered" },
      { from: "them", text: "冰箱里有饺子，自己热一下", at: 19 * 60 + 46 },
      { from: "them", text: "别睡太晚", at: 21 * 60 + 8 }
    ]
  },
  {
    id: "cmcc",
    name: "10086",
    subtitle: "中国移动",
    avatar: "移",
    color: "#2f7a63",
    initial: [
      {
        from: "them",
        text: "【中国移动】您本月国内通用流量已使用80%，剩余2.4GB。回复CXLL查询详情。",
        at: 18 * 60 + 3
      }
    ]
  },
  {
    id: "ghost",
    name: "未知号码",
    subtitle: "无归属地",
    avatar: "?",
    color: "#22242a",
    requiresFlag: "hiddenSite",
    initial: []
  }
];

export const MIDNIGHT_SCRIPT = {
  threadId: "chen",
  steps: [
    { type: "them", text: "你睡了吗", delay: 1400, notify: true },
    { type: "them", text: "宿舍里好像有人", delay: 3000 },
    { type: "them", text: "上铺一直在响", delay: 3000 },
    { type: "them", text: "你不是回家了吗", delay: 2800 },
    {
      type: "choice",
      options: [
        {
          text: "你是不是睡糊涂了",
          reply: "你是不是睡糊涂了",
          response: "我醒着。灯打不开。"
        },
        {
          text: "别吓我",
          reply: "别吓我",
          response: "我没有吓你。"
        },
        {
          text: "4号床有人？",
          reply: "4号床有人？",
          response: "……你怎么知道是4号床。"
        }
      ]
    },
    { type: "them", text: "整层楼都停电了", delay: 3400 },
    { type: "them", text: "手机有信号，但消息发不出去", delay: 3200 },
    { type: "them", text: "我拍了张照片", delay: 2800 },
    { type: "image", photoId: "dorm", delay: 1800, text: "图片" },
    { type: "them", text: "你看到了吗", delay: 2600 },
    { type: "them", text: "被子里，有个人形", delay: 3200 },
    {
      type: "choice",
      options: [
        {
          text: "你现在去门口",
          reply: "你现在去门口",
          response: "门从外面锁了。"
        },
        {
          text: "别动，我打值班室",
          reply: "别动，我打值班室",
          response: "打不出去。"
        },
        {
          text: "那不是被子",
          reply: "那不是被子",
          response: "……那是什么。"
        }
      ]
    },
    { type: "them", text: "等等", delay: 2600 },
    { type: "them", text: "有人在敲我的床板", delay: 2800 },
    { type: "them", text: "从你的床上", delay: 2400 },
    { type: "typing", duration: 5600 },
    { type: "them", text: "别回我", delay: 700 },
    { type: "them", text: "刚才那些不是我发的", delay: 3200 },
    { type: "them", text: "我手机一直放在桌上", delay: 3000 },
    { type: "typing", duration: 6200 },
    { type: "them", text: "别接电话", delay: 700 },
    { type: "them", text: "等会儿不管谁打来，都别接", delay: 2600 },
    { type: "them", text: "它刚才站在我床边", delay: 3200 },
    { type: "them", text: "在数数", delay: 2600 },
    { type: "them", text: "一，二，三", delay: 2400 },
    { type: "them", text: "数到四的时候，上铺坐起来了", delay: 3400 },
    {
      type: "choice",
      options: [
        {
          text: "你现在下床",
          reply: "你现在下床",
          response: "下不去。被子压着。"
        },
        {
          text: "它在数你",
          reply: "它在数你",
          response: "……那第四个是谁。"
        },
        {
          text: "别出声",
          reply: "别出声",
          response: "已经晚了。"
        }
      ]
    },
    { type: "them", text: "四楼的门开着", delay: 3200 },
    { type: "them", text: "我去看看", delay: 2600 },
    { type: "them", text: "如果我没回来", delay: 2600 },
    { type: "them", text: "把我桌上的东西交给周老师", delay: 2800 },
    { type: "them", text: "别上来", delay: 2400 },
    { type: "typing", duration: 5200 },
    { type: "them", text: "你床底下有东西", delay: 3400 },
    { type: "them", text: "它在看你的照片", delay: 3000 },
    { type: "typing", duration: 5200 },
    { type: "them", text: "你手机在谁手里？", delay: 3200 },
    { type: "end", delay: 1400 }
  ]
};

export const CONTACTS = [
  {
    id: "chen",
    name: "陈默",
    phone: "138 0521 4074",
    avatar: "默",
    color: "#3f5f83",
    note: "舍友"
  },
  {
    id: "mom",
    name: "妈妈",
    phone: "139 0518 2236",
    avatar: "妈",
    color: "#8a5d6a",
    note: "家人"
  },
  {
    id: "teacher",
    name: "周老师",
    phone: "138 0512 0617",
    avatar: "周",
    color: "#5c6b4f",
    note: "班主任"
  },
  {
    id: "dorm",
    name: "3号楼值班室",
    phone: "0516-88074014",
    avatar: "值",
    color: "#575f6d",
    note: "生活老师"
  },
  {
    id: "linxia",
    name: "林夏",
    phone: "2015 1218",
    avatar: "夏",
    color: "#2a2b31",
    note: "高二（7）班 · 2015",
    ghost: true
  },
  {
    id: "emergency",
    name: "校保卫处",
    phone: "8014",
    avatar: "保",
    color: "#6a5548",
    note: "校内应急 · 24小时"
  }
];

export const INITIAL_CALL_LOGS = [
  { contactId: "chen", type: "missed", at: 21 * 60 + 34, duration: 0 },
  { contactId: "mom", type: "outgoing", at: 19 * 60 + 51, duration: 64 },
  { contactId: "unknown", name: "校园快递", phone: "0516-88074120", type: "missed", at: 16 * 60 + 20, duration: 0 }
];

export const CALL_SCRIPTS = {
  chen: {
    before: {
      connectAfter: 2400,
      lines: [
        { at: 0, text: "喂？" },
        { at: 2100, text: "在宿舍啊，怎么了？" },
        { at: 4600, text: "没事我挂了啊，宿管一会儿查房。" }
      ],
      endAfter: 6800
    },
    busy: {
      connectAfter: 3200,
      busy: true,
      busyText: "您拨打的用户正在通话中，请稍后再拨。"
    },
    after: {
      connectAfter: 5000,
      missed: true,
      lines: [{ at: 0, text: "（听筒里只有很轻的呼吸声。）" }],
      endAfter: 4400
    }
  },
  mom: {
    connectAfter: 2600,
    lines: [
      { at: 0, text: "喂？怎么还没睡？" },
      { at: 2400, text: "明天中午回来吃饭吗？" },
      { at: 5000, text: "行了，早点睡。别老看手机。" }
    ],
    endAfter: 7200
  },
  teacher: {
    connectAfter: 2600,
    busy: true,
    busyText: "您拨打的电话已关机。"
  },
  dorm: {
    connectAfter: 3000,
    lines: [
      { at: 0, text: "3号楼值班室。" },
      { at: 2200, text: "喂？" },
      { at: 4300, text: "说话。" },
      { at: 6500, text: "……信号不好，你明天再说。" }
    ],
    endAfter: 8600
  },
  emergency: {
    connectAfter: 2200,
    lines: [
      { at: 0, text: "校保卫处。" },
      { at: 2400, text: "请讲。" },
      { at: 5000, text: "你哪个楼的？" },
      { at: 7600, text: "四楼？四楼没人。" },
      { at: 10400, text: "……你打错了。" }
    ],
    endAfter: 12400
  },
  linxia: {
    connectAfter: 3200,
    lines: [
      { at: 0, text: "（拨号音）" },
      { at: 1800, text: "（电话接通了，但没有人说话）" },
      { at: 4200, text: "……" },
      { at: 6200, text: "别住在四号床。" },
      { at: 8200, text: "（忙音）" }
    ],
    endAfter: 9600
  }
};

export const INCOMING_CALL = {
  contactId: "chen",
  lines: [
    { at: 0, text: "（电流声）" },
    { at: 1500, text: "……喂？" },
    { at: 3600, text: "你在家吗？" },
    { at: 6200, text: "刚才那些不是我发的。" },
    { at: 8800, text: "我手机一直放在桌上。" },
    { at: 11600, text: "四楼的门开着。" },
    { at: 14200, text: "我上去看一眼。" },
    { at: 16800, text: "如果我没回来，别找我。" },
    { at: 19400, text: "（通话中断）" }
  ],
  endAfter: 20800
};

export const PHOTOS = [
  {
    id: "campus",
    src: "./assets/wallpaper.jpg",
    title: "IMG_20251121_2147.jpg",
    date: "2025年11月21日 21:47",
    location: "万寿区实验中学 · 3号楼",
    album: "相机",
    note: "回家前在楼下拍的。四楼只亮着407和走廊尽头两扇窗。"
  },
  {
    id: "corridor",
    src: "./assets/photo-corridor.jpg",
    title: "IMG_20251114_2312.jpg",
    date: "2025年11月14日 23:12",
    location: "3号楼 4层走廊",
    album: "相机",
    note: "上周四晚自习后回寝室。走廊尽头的灯，那天是亮的。"
  },
  {
    id: "seal",
    src: "./assets/photo-seal.jpg",
    title: "3号楼407_封条.jpg",
    date: "2015年12月19日 06:47",
    location: "3号楼 4层",
    album: "邮件",
    lockedUntil: "mail",
    note: "旧校友发来的附件。照片里的门牌被人擦过，只剩下一道浅浅的“407”。封条上的日期已经看不清了。"
  },
  {
    id: "dorm",
    src: "./assets/photo-dorm.jpg",
    title: "IMG_20251122_0003.jpg",
    date: "2025年11月22日 00:03",
    location: "位置信息已清除",
    album: "信息",
    lockedUntil: "msg",
    note: "陈默发来的照片。照片很暗，靠窗的下铺看不清楚，被子好像鼓着。那是你的床。"
  },
  {
    id: "diary",
    src: "./assets/photo-diary.jpg",
    title: "diary_03.jpg",
    date: "2015年12月17日 23:26",
    location: "翻拍 · 林夏日记",
    album: "邮件",
    lockedUntil: "chapter2",
    note: "旧校友发来的第二封邮件附件。日记本的一页，字迹很急，最后一行被水晕开了。能看清的只有“最里面那间”和“别开窗”。"
  },
  {
    id: "acceptance",
    src: "./assets/doc-acceptance.svg",
    title: "验收单_2015-12-17.jpg",
    date: "2015年12月17日 16:20",
    location: "体育馆加固工程 · 存档",
    album: "文件",
    lockedUntil: "archive",
    note: "从407_资料.zip里解压出的验收单原件。钢筋一栏有被改过的痕迹，签名日期比验收会早一天。"
  }
];

export const RECORDINGS = [
  {
    id: "chat1114",
    title: "寝室夜聊",
    date: "2025年11月14日 23:12",
    duration: 38,
    source: "本机录音",
    transcript: [
      { at: 0, text: "[椅子拖动声]" },
      { at: 6, who: "陈默", text: "下周你回家吗？" },
      { at: 12, who: "我", text: "回。" },
      { at: 18, who: "陈默", text: "那我自己留校。" },
      { at: 26, text: "[笑声]" },
      { at: 32, who: "陈默", text: "你那个床板晚上老响，要不你跟人换一下。" }
    ]
  },
  {
    id: "rec2015",
    title: "REC_20151218_2306",
    date: "2015年12月18日 23:06",
    duration: 47,
    source: "邮件附件 · 旧校友",
    lockedUntil: "mail",
    note: "文件备注：从旧手机云端备份恢复。音轨有剪辑痕迹。",
    transcript: [
      { at: 0, text: "[录音开始，环境很安静]" },
      { at: 5, who: "林夏", text: "你们谁把门锁了？" },
      { at: 10, who: "赵敏", text: "不是我。" },
      { at: 15, who: "林夏", text: "门把手在动。" },
      { at: 18, who: "赵敏", text: "是不是钱主任？" },
      { at: 21, text: "[三下敲门声]" },
      { at: 27, who: "林夏", text: "别出声。" },
      { at: 30, who: "林夏", text: "东西我放在器材室了。" },
      { at: 33, text: "[床板响]" },
      { at: 38, who: "林夏", text: "4号床不是没人吗？" },
      { at: 43, text: "[录音中断]" }
    ]
  },
  {
    id: "rec2015b",
    title: "REC_20151218_2312",
    date: "2015年12月18日 23:12",
    duration: 32,
    source: "邮件附件 · 旧校友",
    lockedUntil: "chapter2",
    note: "第二封邮件附件。文件备注：从旧手机云端备份恢复，音轨有剪辑痕迹。",
    transcript: [
      { at: 0, text: "[很轻的电流声]" },
      { at: 4, who: "林夏", text: "赵敏，你听见了吗。" },
      { at: 9, who: "赵敏", text: "外面有人在数数。" },
      { at: 14, text: "一。二。三。" },
      { at: 19, text: "[床板响]" },
      { at: 24, who: "林夏", text: "四号床不是没人吗。" },
      { at: 29, text: "[录音中断]" }
    ]
  }
];

export const NOTES = [
  {
    id: "case",
    title: "调查笔记",
    date: "2025年11月22日 00:31",
    body: "",
    auto: "case"
  },
  {
    id: "n1",
    title: "充电器",
    date: "2025年11月21日 21:12",
    body: "明天回学校记得带充电器。\n还有，陈默要的充电宝。"
  },
  {
    id: "n2",
    title: "407",
    date: "2025年11月15日 00:41",
    body: "我睡的4号床，床板背面刻着一行字：\n2015.12.18。\n\n像是用圆规划上去的。要不要问一下陈默？"
  },
  {
    id: "n3",
    title: "梦",
    date: "2025年11月8日 03:12",
    body: "又梦见走廊尽头有人站着。\n醒过来的时候，手机屏幕是亮的，停在拨号界面。\n号码没拨出去。"
  },
  {
    id: "n4",
    title: "体育馆",
    date: "2025年11月19日 23:58",
    body: "旧帖：2015年12月17日，林夏说体育馆加固的钢筋被换了。\n她说东西在器材室第三个柜子。\n器材室2016年拆了，柜子搬到3号楼四层杂物间。\n11月24日学校要封四楼。\n\n别一个人去。"
  },
  {
    id: "n6",
    title: "旧站快照",
    date: "2025年11月22日 00:36",
    body: "旧版官网。2015-12-19 08:40 发布了一条情况说明，11:02 被删除。\n删除前一小时，学校论坛的帖子也被锁了。\n\n那条说明里有一句话被涂黑了。",
    requiresFlag: "hiddenSite"
  },
  {
    id: "n7",
    title: "最后一条博客",
    date: "2025年11月22日 00:38",
    body: "林夏的博客停在 2015-12-18 23:58。\n比那篇情况说明还早八个小时。\n\n最后一条只有两行。\n评论区有人叫她“赵敏”。",
    requiresFlag: "oldBlog"
  },
  {
    id: "n8",
    title: "四号床",
    date: "2025年11月22日 00:41",
    body: "2015 学年，407 的四号床是空的。\n2025-08-30，总务处单独调整，把我分了进去。\n\n操作员那一栏，写的是 QDH-004。",
    requiresFlag: "room407Record"
  },
  {
    id: "n9",
    title: "验收单",
    date: "2025年11月22日 00:43",
    body: "施工单位的签字日期是 12 月 16 日。\n验收会开在 12 月 17 日。\n\n他提前一天就知道会通过。",
    requiresFlag: "hiddenSite"
  },
  {
    id: "n10",
    title: "407_资料.zip",
    date: "2025年11月22日 00:47",
    body: "下载目录里的加密压缩包。\n密码是十二月的那个星期五。\n\n里面有一份验收单扫描件、一份删改前的情况说明，还有一张四楼平面图。\n\n最里面那间没有门牌。\n\n小说写她死在407。删改前的情况说明写的是四层杂物间。\n至少有一个是假的。",
    requiresFlag: "archiveDecrypted"
  },
  {
    id: "n11",
    title: "四楼平面图",
    date: "2025年11月22日 00:49",
    body: "楼梯 — 水房 — 配电室 — 杂物间（最里侧，无门牌）\n\n2016年改造后，杂物间门锁更换。\n钥匙由总务处保管，值班室没有备份。\n\n所以只能从门进去。",
    requiresFlag: "archiveDecrypted"
  }
];
