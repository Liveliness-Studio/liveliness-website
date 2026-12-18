export const SITE = {
  name: 'Liveliness-Studio',
  shortName: 'Liveliness',
  github: 'https://github.com/Liveliness-Studio',
  githubLabel: 'github.com/Liveliness-Studio',
  videoCredit: 'https://www.ysjf.com',
  videoCreditLabel: 'www.ysjf.com',
  videoFile: './media/hero.webm',
};

export const HOME_NAV = [
  { id: 'top', label: '主页', href: '#top', active: true },
  { id: 'sprightwork', label: 'Sprightwork', href: './sprightwork.html', accent: true },
  { id: 'studio', label: '关于工作室', href: '#studio' },
  { id: 'index', label: '系统索引', href: '#index' },
  { id: 'principles', label: '原则', href: '#principles' },
];

export const PRODUCT_NAV = [
  { id: 'home', label: '主页', href: './index.html' },
  { id: 'top', label: 'Sprightwork', href: '#top', active: true },
  { id: 'workspace', label: '工作方式', href: '#workspace' },
  { id: 'capabilities', label: '能力矩阵', href: '#capabilities' },
  { id: 'access', label: '获取', href: '#access' },
];

export const HERO_TAGS = ['Sprightwork', 'AI Agent', 'Desktop', 'Open Source'];

export const SYSTEM_INDEX = [
  {
    no: '01',
    title: 'Sprightwork',
    en: 'DESKTOP AGENT',
    desc: '桌面 AI Agent 工作台。把目标、工具与记忆放进同一个窗口，让想法真正跑起来。',
    href: './sprightwork.html#top',
  },
  {
    no: '02',
    title: 'Planner',
    en: 'TASK PLANNER',
    desc: '把模糊的目标拆解成可执行、可验证的步骤，并在执行中根据反馈动态调整。',
    href: './sprightwork.html#capabilities',
  },
  {
    no: '03',
    title: 'Toolbelt',
    en: 'TOOL RUNTIME',
    desc: '终端、文件、浏览器与 API 统一调度，让 Agent 从「会说」变成「会做」。',
    href: './sprightwork.html#capabilities',
  },
  {
    no: '04',
    title: 'Memory',
    en: 'LONG-TERM CONTEXT',
    desc: '记住项目上下文、关键决策与你的偏好，让下一次协作不必从零开始。',
    href: './sprightwork.html#capabilities',
  },
  {
    no: '05',
    title: 'Skills',
    en: 'EXTENSIONS',
    desc: '用自然语言或代码教它新本领，把重复流程沉淀为可以反复调用的技能。',
    href: './sprightwork.html#capabilities',
  },
];

export const PRINCIPLES = [
  {
    no: '01',
    en: 'START FROM EXPERIENCE',
    title: '从体验出发',
    desc: '我们关心的不只是功能是否可用，也关心每一次点击、每一句反馈、每一段等待是否自然。把复杂留在背后，把简单交给使用的人。',
  },
  {
    no: '02',
    en: 'MAKE TOOLS ACT',
    title: '让工具真正动手',
    desc: '软件不该只给出答案，它应该能推进事情。我们构建能理解目标、调用工具并对结果负责的 Agent，让想法越过「知道」抵达「做到」。',
  },
  {
    no: '03',
    en: 'STAY CURIOUS, STAY HUMBLE',
    title: '保持好奇与克制',
    desc: '值得尝试的想法，往往来自一句「如果可以」。但好的作品也需要克制：知道什么该自动化，什么该交还给用户确认。',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'ye-leng',
    no: '01',
    name: '叶冷',
    en: 'YE LENG',
    role: '程序员',
    roleEn: 'SOFTWARE ENGINEER',
    avatar: './team/ye-leng.jpg',
    bio: '写代码的人。负责把想法落成可运行的软件，从桌面应用到 AI Agent 的核心逻辑。',
    focus: ['桌面开发', 'Agent 核心'],
  },
  {
    id: 'easy-colorful',
    no: '02',
    name: 'EasyColorful',
    en: 'EASYCOLORFUL',
    role: '程序员',
    roleEn: 'SOFTWARE ENGINEER',
    avatar: './team/easy-colorful.jpg',
    bio: '写代码的人。负责工程实现与系统搭建，让每一层结构都足够稳、足够快。',
    focus: ['工程实现', '系统架构'],
  },
];

export const STUDIO_PLATES = [
  {
    id: '001',
    theme: 'dark',
    title: 'CURIOSITY',
    cn: '好奇心是起点',
    note: '从一个「如果」开始',
  },
  {
    id: '002',
    theme: 'paper',
    title: 'CRAFT',
    cn: '审美是工程的一部分',
    note: '每一个像素都有理由',
  },
  {
    id: '003',
    theme: 'night',
    title: 'AGENT',
    cn: '让软件学会主动',
    note: '从回答走向行动',
  },
  {
    id: '004',
    theme: 'amber',
    title: 'SIGNAL',
    cn: '每次交互都有回响',
    note: '被使用，才算完成',
  },
];

export const CAPABILITIES = [
  {
    no: '01',
    key: 'planner',
    title: '任务规划',
    en: 'PLANNER',
    desc: '把一句话拆解成有依赖关系的步骤，预判所需工具与风险，并在执行过程中根据真实反馈动态调整路线。',
    tags: ['目标拆解', '动态重规划'],
  },
  {
    no: '02',
    key: 'toolbelt',
    title: '工具调用',
    en: 'TOOLBELT',
    desc: '终端、文件、浏览器、HTTP API 与 MCP 工具统一接入。需要什么就调用什么，让答案落成可以打开、可以运行的结果。',
    tags: ['Shell / Files', 'Browser / MCP'],
  },
  {
    no: '03',
    key: 'memory',
    title: '长期记忆',
    en: 'MEMORY',
    desc: '记住项目背景、历史决策与协作偏好，在恰当的时候主动提取。下一次开工，不必再把来龙去脉重讲一遍。',
    tags: ['项目记忆', '偏好学习'],
  },
  {
    no: '04',
    key: 'skills',
    title: '技能扩展',
    en: 'SKILLS',
    desc: '把重复流程沉淀为技能：既可以是一段自然语言指令，也可以是一段代码。像教同事一样，教它你的工作方式。',
    tags: ['自然语言技能', '代码扩展'],
  },
  {
    no: '05',
    key: 'router',
    title: '模型路由',
    en: 'MODEL ROUTER',
    desc: '根据任务难度、上下文长度与响应要求匹配不同模型，在能力、速度与成本之间找到属于你的平衡点。',
    tags: ['多模型', 'Bring Your Own Key'],
  },
  {
    no: '06',
    key: 'guardrails',
    title: '安全护栏',
    en: 'GUARDRAILS',
    desc: '敏感操作执行前先向你确认，命令运行有明确边界，每一步调用都留有记录。随时可以暂停、接管或回退。',
    tags: ['操作确认', '全程可追溯'],
  },
];

export const EXECUTION_LOOP = [
  {
    no: '01',
    en: 'INTENT',
    title: '说出目标',
    desc: '用最自然的方式描述你想要的结果，而不是操作步骤。可以是一句话，也可以是一份参考文件。',
  },
  {
    no: '02',
    en: 'PLAN',
    title: '拆解计划',
    desc: 'Sprightwork 理解上下文，生成带有依赖关系的行动计划，并标明需要用到的工具与潜在风险。',
  },
  {
    no: '03',
    en: 'ACT',
    title: '动手执行',
    desc: '调用终端、文件、浏览器与 API，读取真实反馈。遇到偏差就调整计划，而不是停在第一个错误上。',
  },
  {
    no: '04',
    en: 'DELIVER',
    title: '校验交付',
    desc: '对照最初的目标检查结果，把过程整理成可以直接使用的文档、代码、简报或下一轮行动清单。',
  },
];

export const PLATFORM_STATUS = [
  { name: 'Windows', en: 'DESKTOP', status: '首批内测' },
  { name: 'macOS', en: 'DESKTOP', status: '首批内测' },
  { name: 'Linux', en: 'DESKTOP', status: '后续支持' },
];
