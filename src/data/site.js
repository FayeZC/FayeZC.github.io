// Content sourced from cv-source/main.tex (Overleaf). Keep the two in sync.
// Deliberately NOT published here: the phone number from the CV.
//
// Translatable fields are { en, zh } pairs; plain values are shared by both
// languages. See src/i18n/index.js.

// Prof. Ji's homepage, and the page on it that describes NeMo — the Computer
// Network and Mobile Systems lab, which they founded. Named here rather than
// inline so the two intros below cannot drift apart.
const ADVISOR_URL = 'https://pingjiweb-wmhreyqc.manus.space/'
const LAB_URL = 'https://pingjiweb-wmhreyqc.manus.space/research'

export const profile = {
  name: { en: 'Chi (Faye) Zhang', zh: '张弛' },
  handle: 'FayeZC',
  // The contact address, XOR'd and base64'd. Stored encoded rather than plain
  // because this repo goes public: plain text here would be findable through
  // GitHub code search, which would undo the point of gating it in the page.
  // Anyone reading src/lib/obfuscate.js can still reverse it in a second — the
  // aim is to defeat bulk harvesting, not a determined human.
  // To change it: npm run email -- new.address@example.com
  emailPayload: 'TEtTT1BJBElZak1HS0NGBElFRw==',
  title: {
    en: 'Ph.D. Student in Computer Science',
    zh: '计算机科学博士生',
  },
  affiliation: {
    en: 'The Graduate Center, CUNY',
    zh: '纽约市立大学研究生中心',
  },
  location: { en: 'New York, NY', zh: '美国纽约' },
  // The opening line of the About panel, split into segments because some of its
  // nouns are links and an { en, zh } string cannot carry markup without turning
  // the data file into HTML. Strings render as text; an object with `href`
  // renders as <a>, one with `mark` as a highlighted span. Note the spaces at
  // the segment boundaries: JSX collapses nothing here, so a missing one shows
  // up as two words run together.
  intro: {
    en: [
      'I am a Ph.D. student in Computer Science at the CUNY Graduate Center, advised by ',
      { text: 'Prof. Ping Ji', href: ADVISOR_URL },
      ' in the ',
      { text: 'NeMo Lab', href: LAB_URL },
      ' — Computer ',
      // The two syllables the lab's name is actually made of. Marked so the
      // sentence explains the name instead of just sitting next to it.
      { text: 'Ne', mark: true },
      'twork and ',
      { text: 'Mo', mark: true },
      'bile Systems.',
    ],
    // Not a translation of the English. Chinese goes institution, lab, advisor —
    // big to small — and states each plainly rather than folding the advisor
    // into a passive clause the way "advised by" does. NeMo has no letters to
    // pick out here, so the two words they stand for get marked instead.
    zh: [
      '我在纽约市立大学研究生中心读计算机科学博士，加入',
      { text: 'NeMo Lab', href: LAB_URL },
      '（计算机',
      { text: '网络', mark: true },
      '与',
      { text: '移动', mark: true },
      '系统实验室），导师为',
      { text: '纪平教授', href: ADVISOR_URL },
      '。',
    ],
  },
  // The hero avatar is the triceratops, not the photograph on the members wall,
  // so it carries its own alt text rather than borrowing that entry's.
  avatarAlt: {
    en: "Faye's pixel-art triceratops avatar",
    zh: 'Faye 的像素三角龙形象',
  },
  // Two lines, and they stay two lines. The second is an aside to the first
  // rather than a continuation of it, so a wrap left to fall wherever the column
  // happens to end splits the wrong sentence. The meta description joins them
  // back with a space — there is nowhere to put a line break in an attribute.
  tagline: {
    en: [
      'Understanding and protecting the security and privacy of agentic AI systems.',
      'Stay Curious.',
    ],
    zh: ['理解并保护智能体 AI 系统的安全与隐私。', '保持好奇。'],
  },
  // Separate paragraphs keep the research focus and applications easy to scan.
  bio: {
    en: [
      'My research focuses on the security and privacy of agentic AI systems, in which LLMs operate with tools, memory, and delegated permissions in software environments. I study how these systems, and the skills and tools they depend on, can be compromised through malicious instructions, excessive permissions, and unintended information disclosure.',
      'I also study how agentic AI systems can support security monitoring and digital forensics while minimizing the exposure of sensitive information. More broadly, I am interested in network design for distributed multi-agent communication, particularly early warning of threats that propagate across agents.',
    ],
    zh: [
      '我的研究聚焦于智能体 AI 系统的安全与隐私。在这类系统中，LLM 借助工具、记忆与被委托的权限在软件环境中运行。我研究这些系统及其依赖的 skills 与工具如何因恶意指令、过度授权和非预期的信息泄露而被攻破。',
      '我也研究智能体 AI 系统如何在尽量减少敏感信息暴露的前提下，支持安全监测与数字取证。更广泛地，我关注分布式多智能体通信的网络设计，尤其是跨智能体传播威胁的早期预警。',
    ],
  },
  // Sits last in the About panel, right above the contact links it points to.
  collab: {
    en: 'If this interests you too, I would be glad to get in touch!',
    zh: '如果你也对这些感兴趣，非常欢迎联系我！',
  },
  // No mailto here on purpose — the address is rendered through <EmailReveal>,
  // which keeps it out of the HTML until a real click.
  links: [
    { label: { en: 'GitHub', zh: 'GitHub' }, href: 'https://github.com/FayeZC' },
    { label: { en: 'Google Scholar', zh: 'Google Scholar' }, href: 'https://scholar.google.com/citations?user=vHx5KNgAAAAJ&hl=en' },
    { label: { en: 'LinkedIn', zh: 'LinkedIn' }, href: 'https://www.linkedin.com/in/chi-zhang-5ba684328/' },
    { label: { en: 'CV', zh: '简历' }, href: '/cv', internal: true },
  ],
}

// Newest first. GPAs are on the CV and stay there — a homepage listing them
// reads as a job application rather than a research page.
// Date ranges are shared, not translated: they are numerals either way, and the
// pixel font is only crisp on its 12px grid, so the less text in it the better.
export const education = [
  {
    school: { en: 'The Graduate Center, CUNY', zh: '纽约市立大学研究生中心' },
    degree: { en: 'Ph.D. in Computer Science', zh: '计算机科学 博士' },
    where: { en: 'New York, NY', zh: '美国纽约' },
    when: { en: '2024.08 – present', zh: '2024.08 – 至今' },
  },
  {
    school: { en: 'Shandong University', zh: '山东大学' },
    degree: { en: 'B.E. in Software Engineering', zh: '软件工程 工学学士' },
    where: { en: 'Jinan, China', zh: '中国济南' },
    when: '2019.09 – 2023.06',
  },
]

export const interests = [
  { en: 'Agentic AI Security', zh: '智能体 AI 安全' },
  { en: 'Privacy', zh: '隐私' },
  { en: 'Accountability & Digital Forensics', zh: '问责与数字取证' },
  { en: 'Cloud Security', zh: '云安全' },
  { en: 'Multi-Agent Networks', zh: '多智能体网络' },
  { en: 'Usable Security', zh: '可用安全' },
  { en: 'LLM-Assisted Education', zh: '大模型辅助教育' },
]

// Newest first.
export const news = [
  {
    date: '2026-12',
    body: {
      en: ['Our paper “Facts First, Tags Second: Protecting an Orchestrator Agent\'s Revocation Report Against Forged Worker Status” was accepted to AAAI-27 (', { text: 'LLM Agents Under Threat in Cyberspace', href: 'https://llm-agents-under-threat.github.io' }, ')!'],
      zh: ['我们的论文 “Facts First, Tags Second: Protecting an Orchestrator Agent\'s Revocation Report Against Forged Worker Status” 被 AAAI-27（', { text: 'LLM Agents Under Threat in Cyberspace', href: 'https://llm-agents-under-threat.github.io' }, '）接收！'],
    },
  },
  {
    date: '2026-12',
    body: {
      en: ['Our paper “Hidee: User-Side Control and Independent Evidence for AI Agents” was accepted to AAAI-27 (', { text: 'Who Does Your AI Agent Work For? A Workshop on Loyal Agents', href: 'https://loyalagents.github.io/aaai27/' }, ') as a lightning talk and poster!'],
      zh: ['好消息！我们的论文 “Hidee: User-Side Control and Independent Evidence for AI Agents” 被 AAAI-27（', { text: 'Who Does Your AI Agent Work For? A Workshop on Loyal Agents', href: 'https://loyalagents.github.io/aaai27/' }, '）接收，将以闪电报告和海报的形式展示！'],
    },
  },
  {
    date: '2026-11',
    body: {
      en: 'Hidee is now online! We believe that people who use AI agents have the right to see where their data goes. Hidee, a local privacy checkpoint for AI agents, shows users what an agent is about to send to external services, lets them decide what may be shared, and keeps a record of each session on their own computer.',
      zh: 'Hidee 正式上线！我们相信，人们在使用 AI agent 时，有权看到自己的数据流向何处。Hidee 是一款面向 AI agent 的本地隐私检查工具，它向用户展示 agent 即将发送到外部服务的内容，由用户决定哪些信息可以发出，并在用户本地保留每次会话的记录。',
    },
    // Optional link after the text, shown as its own short line.
    link: { href: 'https://hidee.net', label: 'hidee.net' },
    // Original brand mark from https://hidee.net/static/brand/hidee-mark.svg
    logo: { src: '/logos/hidee-mark.svg', alt: { en: 'Hidee logo', zh: 'Hidee 标志' } },
  },
  {
    date: '2026-10',
    body: {
      en: 'Passed my Second Exam (Ph.D. qualifying exam) at the CUNY Graduate Center! Thank you to all my committee members.',
      zh: '通过了纽约市立大学研究生中心的 Second Exam（博士资格考试）！感谢所有委员会成员。',
    },
  },
  {
    date: '2026-10',
    body: {
      en: 'OPAL (Open Platform for Adaptive Learning), which I led the design and development of, is now in use in several courses! It helps teachers draft quizzes and gives students a place to practice. Many thanks to our wonderful students and to my advisor for their support.',
      zh: '我主导设计与开发的产品 OPAL（Open Platform for Adaptive Learning）已在部分课程中投入使用啦！它帮助教师生成测验，也让学生有地方练习。感谢优秀的同学们和导师的支持！',
    },
    // Optional small logo after the text. A vector file, so it scales freely —
    // the whole-number rule only applies to the pixel sprites.
    logo: {
      src: '/logos/opal-logo.svg',
      alt: { en: 'OPAL logo', zh: 'OPAL 标志' },
    },
  },
  {
    date: '2026-08',
    body: {
      en: 'This site went live. Direct any problems to Zinc, Managing Editor, who brings a full year and a half of professional problem-handling experience.',
      zh: '这个主页上线了。有问题请联系责任编辑 Zinc —— 已有一年半专业处理问题经验。',
    },
  },
  {
    date: '2026-08',
    body: {
      en: 'Two posters accepted to USENIX SOUPS 2026.',
      zh: '两篇海报入选 USENIX SOUPS 2026。',
    },
  },
  {
    // Author notification was 13 May 2026; the workshop itself is 26 May in San
    // Jose. Dated by the acceptance, which is what the entry is about.
    date: '2026-05',
    body: {
      en: 'Two papers accepted to the First Workshop on Agent Skills (AgentSkills) at ACM CAIS 2026.',
      zh: '两篇论文被 ACM CAIS 2026 首届 Agent Skills 工作坊接收。',
    },
  },
  {
    // AASF and the AI NextGen Foundation held the inaugural AIX Summit on
    // 17 April 2026 at Convene Brookfield Place, New York.
    date: '2026-04',
    body: {
      en: 'Presented a poster on LLM agents for cyber defense at the inaugural AASF AIX Summit in New York.',
      zh: '在纽约举办的首届 AASF AIX Summit 上展示了关于网络防御大模型 agent 的海报。',
    },
  },
  {
    date: '2026-01',
    body: {
      en: 'Teaching Assistant for CSCI 49392 Advanced Operating Systems at Hunter College, CUNY, delivering lectures. Happy to work with all the amazing students!',
      zh: '在 CUNY Hunter College 担任 CSCI 49392 高级操作系统助教并授课。很开心和这些优秀的学生一起学习！',
    },
  },
  {
    // ICWL 2025 ran 30 Nov – 3 Dec 2025 in Hong Kong (proceedings: LNCS,
    // "Learning Technologies and Systems"). Dated by the first day.
    date: '2025-11',
    body: {
      en: 'Presented our paper “InsightFlow: A Generative AI Approach to Streamlining Knowledge and Learning Paths”, published at ICWL 2025 (the 24th International Conference on Web-based Learning), in Hong Kong, November 30 – December 3, 2025.',
      zh: '在香港举办的 ICWL 2025（第 24 届国际网络学习会议，2025 年 11 月 30 日至 12 月 3 日）上报告了我们发表的论文 “InsightFlow: A Generative AI Approach to Streamlining Knowledge and Learning Paths”。',
    },
  },
]

export const members = [
  {
    name: { en: 'Faye', zh: 'Faye' },
    role: { en: 'Ph.D. student · runs this place', zh: '博士生 · 站长' },
    image: { photo: 'faye-portrait-512' },
    // Who it is and who is next to her: a screen reader needs the photograph
    // identified, not Faye described.
    alt: {
      en: 'Faye taking a selfie by a window, with a cream-and-white cat on the sill',
      zh: 'Faye 在窗边自拍，窗台上坐着一只奶油白色的猫',
    },
    note: {
      en: 'FAYE Z CHI. Works full time in service of the other two members.',
      zh: 'FAYE Z CHI。全职为后面两位成员服务。',
    },
  },
  {
    name: { en: 'Zinc Z', zh: 'Zinc Z' },
    role: { en: 'Managing Editor', zh: '责任编辑' },
    // Shown as the actual photograph. Downsampling a studio portrait to a
    // palette produced a noisy mess next to the flat-shaded dino.
    image: { photo: 'zinc-512' },
    alt: {
      en: 'Zinc Z, a charcoal tuxedo cat with a white bib and gold eyes',
      zh: 'Zinc Z，一只炭灰色燕尾服猫，白胸兜，金色眼睛',
    },
    note: {
      en: 'White bib, gold eyes, walks across the keyboard at load-bearing moments and signs off on the result. Consulting rate: 4 shrimp per hour. Takes feedback at random.',
      zh: '白胸兜，金色眼睛，总在最关键的时刻踩过键盘，并对结果签字负责。咨询时薪 4 只虾。随机接受反馈。',
    },
  },
  {
    name: { en: 'Byte Z', zh: 'Byte Z' },
    role: { en: 'Out sick', zh: '病假中' },
    image: { photo: 'byte-512' },
    alt: {
      en: 'Byte Z, a cream tabby cat wearing a recovery cone',
      zh: 'Byte Z，一只戴着伊丽莎白圈的奶油色虎斑猫',
    },
    note: {
      en: 'Injured toe bean, on medical leave, not handling issues at present. Currently wearing the cone of shame and taking it personally.',
      zh: '肉垫受伤，医疗假中，暂不处理工作。目前戴着伊丽莎白圈，并认为这是针对他个人的。',
    },
  },
]
