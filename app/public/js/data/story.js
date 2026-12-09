// 万寿中学 · 剧情数据
// 时间 t 为「2025-11-21 00:00」起的绝对分钟数，跨午夜后继续累加。

export const DAY = 1440;
export const START_T = 21 * 60 + 58;
export const MIDNIGHT = 24 * 60;
export const START_DAY_T = DAY + 6 * 60 + 40;
export const DAY_NIGHT_T = DAY * 2 + 40;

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
    subject: "周末留宿学生安全提示",
    snippet: "本周末留宿学生请于22:30前返回宿舍，3号楼、4号楼门禁照常运行。",
    readDefault: true,
    avatar: "务",
    color: "#4d6a88",
    body: `各位留宿同学：

本周末（11月21日—23日）留宿学生请于22:30前返回宿舍。3号楼、4号楼门禁照常运行，请随身携带校园卡。

夜间如遇突发情况，请联系值班室：内线 8014，或到一楼值班室当面反映。

请各班生活委员于周五晚熄灯前完成留宿名单核对。

总务处
2025年11月21日`
  },
  {
    id: "net",
    fromName: "校园网服务中心",
    fromAddr: "net@wszx.edu.cn",
    time: 9 * 60 + 10,
    subject: "本月校园网流量使用提醒",
    snippet: "您本月套餐流量已使用80%，为避免影响使用，请合理安排。",
    readDefault: true,
    avatar: "网",
    color: "#4b7a62",
    body: `同学你好：

截至11月21日，你本月校园网套餐流量已使用 80%。宿舍区夜间（23:00—06:00）不限速，但每日 23:30 后需重新登录认证。

如遇网络异常，请先检查是否已连接「WSCampus-Student」，再尝试重新认证。近期机房维护频繁，给你带来的不便敬请谅解。

校园网服务中心
2025年11月21日`
  },
  {
    id: "oldstudent",
    fromName: "旧校友",
    fromAddr: "oldstudent2015@163.com",
    time: 22 * 60,
    subject: "关于3号楼407，有件事想告诉你",
    snippet: "你住的那张床，2015年空着。今晚收到陈默的消息，先别回。",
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
      },
      {
        type: "file",
        fileId: "zip407",
        name: "407_资料.zip",
        meta: "ZIP · 18.6 MB · 已加密"
      }
    ],
    body: `周予安同学：

我不知道该怎么开头。2015年我也住在407，睡三号床。

这学期开学，我在校友群里看见一张新生床位表。
407，四号床，周予安。
我在那张床上住过一年。那一年，四号床是空的。

2015年12月18日，寝室里出过事。
学校第二天发过一则说明，写的是“突发疾病”。
后来说明删了，论坛锁了，3号楼在第二年暑假换了锁。

我认识她。她身体很好，运动会报的是八百米。
那年她一直在查体育馆的加固工程。她说验收单上的钢筋，和现场用的不是一种。
12月17日晚上，她还在论坛发帖。
第二天早上六点二十，生活老师打开了407的门。窗户开着，桌上的水还是温的。
她的手机一直没找到。

有些事本来应该被忘掉。
可这学期，学校又把四号床分给了人。

今晚你会收到陈默号码发来的消息。
2015年那晚，我也收到过一样的消息。
先别回。等他打电话过来，再决定接不接。

附件里有一张封条照片、一段录音，还有一个压缩包。
压缩包是她留下的复印件。密码是“十二月的那个星期五”——她所有东西都用这个密码。
解不开的话，旧论坛的存档还能打开：
https://bbs.wszx.edu.cn/archiver/tid-20151218.html

录音别外放。

——赵敏
2015级，407`
  },
  {
    id: "oldstudent2",
    fromName: "旧校友",
    fromAddr: "oldstudent2015@163.com",
    time: 1440,
    requiresFlag: "chapter2",
    subject: "关于四楼，还有一件事",
    snippet: "四楼要封了。她说的那个柜子，不在寝室。",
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
      },
      {
        type: "audio",
        recordingId: "rec2015c",
        name: "REC_20151219_0047.m4a",
        meta: "M4A · 0:26"
      }
    ],
    body: `你看到论坛里的帖子了吗。

有件事我一直没想明白。2016年器材室拆的时候我在场。
柜子是单独搬走的，没跟别的东西一起。
后来我听说，它被放进了3号楼四层最里面那间杂物间。

下周一学校要封四楼，通知上写的是线路检修。
可那层楼的线路2016年就改过一遍。
他们不是去修线路。

有人把这件事写成了小说。第3章和第6章，你可以看看：
https://www.wandianzw.com/book/40371/

2015年12月17日的旧帖还留着：
https://bbs.wszx.edu.cn/archiver/tid-20151217.html

学校的旧版网站没有关干净：
https://www.wszx.edu.cn/old/2015/

她的博客还在。最后一条不是她发的：
https://blog.sina.com.cn/linxia2015

附件是我从她母亲那里翻拍的一页日记。只有这一页。
最后一个附件，是那天晚上我自己的录音。我一直没敢听第二遍。

我今天下午到万寿区。如果你决定回去，四层最里面那间，铁门。
别一个人去。

——赵敏`
  },
  {
    id: "staffcode",
    fromName: "统一身份认证",
    fromAddr: "no-reply@wszx.edu.cn",
    timeFlag: "staffCodeAt",
    requiresFlag: "staffCodeSent",
    subject: "【万寿中学】教工账号密码重置验证码",
    snippet: "您正在重置教工账号 QDH-004 的密码，验证码 407121，10 分钟内有效。",
    readDefault: false,
    avatar: "认",
    color: "#3d5f86",
    body: `钱德海老师：

您正在重置万寿区实验中学统一身份认证教工账号（QDH-004）的密码。

验证码：407121
有效期：10 分钟。

如非本人操作，请忽略本邮件，并联系信息中心（内线 8014）。

统一身份认证中心
2025年11月22日`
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
    id: "lihang",
    name: "李航",
    subtitle: "同班 · 走读",
    avatar: "航",
    color: "#5b6a4f",
    requiresFlag: "day2",
    initial: [
      { from: "them", text: "你昨晚没事吧？", at: START_DAY_T },
      {
        from: "them",
        text: "我今天下午才去学校。要我先帮你去哪儿看看？",
        at: START_DAY_T + 1
      }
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

export const DAY_COMMANDS = [
  {
    id: "floor4",
    label: "去 3 号楼四层看看",
    flag: "dayFloor4",
    reply: "四层封了，锁是新的。楼梯口的消毒水味特别重。",
    followup: "我好像看见有人从里面出来。穿着我们学校的校服，没看清脸。"
  },
  {
    id: "dorm",
    label: "问宿管 407 以前住过谁",
    flag: "dayDorm",
    reply: "宿管说 407 以前是杂物间，后来才改成寝室的。",
    followup: "她让我别再问。她拿钥匙的手一直在抖。"
  },
  {
    id: "gym",
    label: "去体育馆西侧器材室",
    flag: "dayGym",
    reply: "第三个柜子是空的。地上有一圈灰，像刚搬走过什么东西。",
    followup: "柜子内壁有人用指甲刻了两个字：别开。"
  },
  {
    id: "duty",
    label: "查 12 月 18 日的值班记录",
    flag: "dayDuty",
    reply: "值班室的老头说那天停电，记录本少了一页。",
    followup: "他问我是不是姓林。我说不是。他说，那就好。"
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
          text: "别动，我去找宿管",
          reply: "别动，我去找宿管",
          response: "值班室没人。电话一直响。"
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
    id: "lihang",
    name: "李航",
    phone: "137 0521 8842",
    avatar: "航",
    color: "#5b6a4f",
    note: "同班同学",
    requiresFlag: "day2"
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
    ghost: true,
    requiresFlag: "hiddenSite"
  },
  {
    id: "emergency",
    name: "校保卫处",
    phone: "0516-88074014",
    avatar: "保",
    color: "#4a5a6d",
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
  lihang: {
    connectAfter: 2600,
    lines: [
      { at: 0, text: "喂？你怎么想起给我打电话了？" },
      { at: 2400, text: "我在学校门口。你要我进去吗？" },
      { at: 5200, text: "……你那边怎么那么安静。" }
    ],
    endAfter: 7600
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
    connectAfter: 2600,
    lines: [
      { at: 0, text: "保卫处值班室。" },
      { at: 2400, text: "3号楼？你慢慢说。" },
      { at: 5200, text: "407……你确定你现在在407？" },
      { at: 7800, text: "喂？信号怎么断了。" }
    ],
    endAfter: 9400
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
    { at: 11600, text: "我从407出来了。走廊里没人。" },
    { at: 14200, text: "四楼的门开着。" },
    { at: 17000, text: "我刚才看见有人往下走。他穿着校服。" },
    { at: 19800, text: "你那边……怎么这么安静？" },
    { at: 22600, text: "你身后是谁？" },
    { at: 25400, text: "（通话中断）" }
  ],
  endAfter: 26800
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
    id: "studentCard",
    src: "./assets/card-student.svg",
    title: "校园卡_周予安.svg",
    date: "2025年8月30日",
    location: "卡包",
    album: "文件",
    note: "校园卡正面。学号 2025030711，2025级（5）班。照片是入学时拍的。"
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
    note: "旧校友发来的第二封邮件附件。日记本的一页，字迹很急，最后一行被水晕开了。"
  },
  {
    id: "acceptance",
    src: "./assets/doc-acceptance.svg",
    title: "验收单_2015-12-17.jpg",
    date: "2015年12月17日 16:20",
    location: "体育馆加固工程 · 存档",
    album: "邮件",
    lockedUntil: "hiddenSite",
    note: "旧站里翻到的验收单。钢筋一栏有被改过的痕迹，签名日期比验收会早一天。"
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
  },
  {
    id: "rec2015c",
    title: "REC_20151219_0047",
    date: "2015年12月19日 00:47",
    duration: 26,
    source: "邮件附件 · 赵敏",
    lockedUntil: "chapter2",
    note: "第二封邮件的最后一个附件。文件备注：从旧手机云端备份恢复。",
    transcript: [
      { at: 0, text: "[很轻的抽泣声]" },
      { at: 4, who: "赵敏", text: "辅导员说，明天就让我转学。" },
      { at: 9, who: "赵敏", text: "他说如果我把今晚的事说出去，我妈的工作……" },
      { at: 15, text: "[很长的一段停顿]" },
      { at: 19, who: "赵敏", text: "林夏，对不起。" },
      { at: 23, text: "[录音中断]" }
    ]
  }
];

export const NOTES = [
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
    body: "4号床的床板背面刻着一行字：\n2015.12.18。\n\n像是用圆规划上去的。要不要问一下陈默？"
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
    id: "n5",
    title: "要弄清的四件事",
    date: "2025年11月22日 00:31",
    body: "1. 她最后去的是四层，为什么尸体在407？\n2. 那三份复印件现在在哪？\n3. 407 的四号床为什么空了十年？\n4. 为什么偏偏是我住进去？\n\n——别急着问别人。先看他们愿意留下什么。",
    requiresFlag: "chapter2"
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
    body: "林夏的博客停在 2015-12-19 00:12。\n比那篇情况说明还早八个小时。\n\n最后一条只有两行。\n评论区有人叫她“赵敏”。",
    requiresFlag: "oldBlog"
  },
  {
    id: "n8",
    title: "四号床",
    date: "2025年11月22日 00:41",
    body: "2015 学年，407 的四号床是空的。\n2025-08-30，新生床位表按顺序排下来，四号床空着，就分给了我。\n没有单独调整，也没有特殊理由。\n\n操作员那一栏，写的是钱德海。\n\n也许这才是最让人不舒服的地方：\n没有人特意选中我。只是刚好轮到。",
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
    date: "2025年11月22日 00:52",
    body: "密码是 1218。\n\n压缩包里有一张验收单扫描件、一张四层平面图，和一份删改前的说明。\n平面图上，四层最里面那间标着“杂物间（原器材室）”。\n\n学校说她在407出事。\n可她最后去的地方，在四层。",
    requiresFlag: "zipUnlocked"
  },
  {
    id: "n11",
    title: "删改前的说明",
    date: "2025年11月22日 00:57",
    body: "2015年12月18日 22:40，3号楼四层线路检修，全层停电。\n23:10，四层西侧安全出口由外锁闭。\n00:20，巡查记录：杂物间门反锁，无人应答。\n\n次日 06:20，407 寝室发现学生林夏死亡。\n\n两处地点对不上。\n她为什么会在四层，记录里没有写。\n中间那七个小时，也没有人写进记录。",
    requiresFlag: "evidenceRead"
  },
  {
    id: "n12",
    title: "身份证复印件",
    date: "2025年11月21日 21:40",
    body: "姓名：周予安\n学号：2025030711\n公民身份号码：320303200703121807\n签发机关：万寿区公安局\n有效期限：2025.08.30-2035.08.30\n\n背面有一行铅笔字：\n“门户初始密码＝身份证后六位。”"
  },
  {
    id: "n13",
    title: "档案室 · 最后一篇",
    date: "2025年11月22日 01:12",
    body: "林夏的账号最后登录于 2015-12-18 23:06。\n\n最后一篇草稿：\n“如果有人在看这个页面，说明我已经不在了。\n验收单的真件在四层杂物间第三个柜子，钥匙在四号床床板背面。\n他们没有把记录删干净。值班记录还在总务处后台。\n不要相信 12 月 19 日的那条博客。那不是我发的。”",
    requiresFlag: "archiveLoggedIn"
  }
];

// 407_资料.zip 解压后的文件
export const ZIP_FILES = [
  {
    name: "验收单_原始.jpg",
    type: "photo",
    photoId: "acceptance",
    size: "2.4 MB",
    meta: "扫描件 · 2015-12-17 16:20"
  },
  {
    name: "四层平面图.svg",
    type: "floorplan",
    size: "86 KB",
    meta: "3号楼四层 · 2015年版"
  },
  {
    name: "删改前说明.txt",
    type: "text",
    size: "3 KB",
    meta: "文本 · 2015-12-19"
  },
  {
    name: "README.txt",
    type: "text",
    size: "1 KB",
    meta: "文本 · 赵敏"
  }
];

export const ZIP_PASSWORD = "1218";

export const ZIP_TEXTS = {
  "删改前说明.txt": `关于3号楼四层线路检修及学生林夏有关情况的说明（删改前）

2015年12月18日 22:40，3号楼四层线路检修，全层停电。
23:10，四层西侧安全出口由外锁闭。
00:20，巡查记录：杂物间门反锁，无人应答。

次日 06:20，407寝室发现学生林夏死亡。

（以下内容在正式发布前删除）
经查，死者最后一次出现在监控中的位置为3号楼四层西侧走廊。
发现地点与最后位置不一致，相关情况不再对外说明。`,
  "README.txt": `407_资料 / 赵敏
2015-12-19

如果有人在2025年打开这个压缩包，说明我还是没敢自己回去。
里面的验收单，是她当年寄给我的那一份。

里面有：
1. 验收单_原始.jpg
   林夏从体育馆工地拍下来的。签字日期是12月16日，比验收会早一天。
2. 四层平面图.svg
   器材室2016年拆掉后，柜子被搬到四层最里面的杂物间。
3. 删改前说明.txt
   我从值班室旧电脑里拷出来的。后来学校发的那版，删掉了停电和反锁的记录。

密码是她定的。十二月的那个星期五。

不要一个人去四层。`
};

export const CASE = {
  title: "2015-12-18",
  intro:
    "你只知道一件事：407的四号床，2015年空着。先把能看的都看一遍，再决定要不要回去。",
  objectives: [
    { label: "读完赵敏的第一封邮件", flag: "readEmail" },
    { label: "登录校园门户", flag: "studentLoggedIn" },
    { label: "进入总务处后台", flag: "staffLoggedIn" },
    { label: "登录旧档案室", flag: "archiveLoggedIn" },
    { label: "解开 407_资料.zip", flag: "zipUnlocked" },
    { label: "确认她最后去的地方", flag: "floorplanRead" },
    { label: "决定是否回学校", flag: "day2" }
  ],
  clues: [
    { id: "mail1", label: "读完第一封邮件", flag: "readEmail", hint: "收件箱 · 关于3号楼407" },
    {
      id: "studentPortal",
      label: "登录学生校园门户",
      flag: "studentLoggedIn",
      hint: "官网 · 校园门户 · 学号与身份证后六位"
    },
    {
      id: "staffPortal",
      label: "进入总务处后台",
      flag: "staffLoggedIn",
      hint: "教工入口 · 工号 QDH-004 · 邮件验证码"
    },
    {
      id: "archiveExport",
      label: "导出工程档案",
      flag: "archiveExported",
      hint: "总务处后台 · 导出工程档案"
    },
    {
      id: "archive",
      label: "登录旧档案室",
      flag: "archiveLoggedIn",
      hint: "林夏博客页脚 · 旧档案室"
    },
    { id: "zip", label: "解开 407_资料.zip", flag: "zipUnlocked", hint: "文件管理 · 密码在邮件里" },
    { id: "evidence", label: "查看验收单原始件", flag: "evidenceRead", hint: "文件管理 · 解压后的文件" },
    { id: "floor", label: "确认四层平面图", flag: "floorplanRead", hint: "文件管理 · 四层平面图" },
    { id: "blog", label: "读完林夏的博客", flag: "oldBlog", hint: "第二封邮件里的链接" },
    { id: "company", label: "查万寿建工的法人", flag: "companySite", hint: "旧站 / 企业信息" },
    { id: "room", label: "查407的床位记录", flag: "room407Record", hint: "旧版官网 · 床位表" },
    { id: "chapter2", label: "收到第二封邮件", flag: "chapter2", hint: "接完电话之后" },
    { id: "day", label: "第二天回学校", flag: "day2", hint: "第二封邮件 · 我会回学校" },
    {
      id: "explore",
      label: "进入四层杂物间",
      flag: "exploreStarted",
      hint: "天黑之后 · 去 3 号楼四层"
    }
  ]
};
