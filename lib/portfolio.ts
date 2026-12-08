export const snapshotDate = '2026-12-08'

export type ProjectCategory = 'agent' | 'systems' | 'fullstack'

export interface PortfolioProject {
  repo: string
  displayName: string
  title: string
  description: string
  highlights: string[]
  stack: string
  stars: number
  forks: number
  category: ProjectCategory
  kind: 'wechat' | 'desktop' | 'search' | 'storage' | 'terminal' | 'qa' | 'text' | 'heart' | 'lexi'
  fork: boolean
  roleLabel?: string
  badge?: string
  url: string
  homepage?: string
}

export const githubTelemetry = {
  username: 'lengsukq',
  profileUrl: 'https://github.com/lengsukq',
  totalRepos: 71,
  originalRepos: 38,
  totalStars: 421,
  originalStars: 367,
  totalForks: 63,
  wechatBotStars: 11588,
  snapshotDate
} as const

// 精选长期维护与高影响力的开源代表作（不含仅少量提交的实验性小项目）
export const projects: PortfolioProject[] = [
  {
    repo: 'wangrongding/wechat-bot',
    displayName: 'WeChat Bot',
    title: '11.5K+ Stars 多平台 AI 群聊机器人 · 第二贡献者',
    description:
      'GitHub 高人气开源多平台 IM AI 机器人，支持接入 ChatGPT、Claude、Kimi、DeepSeek 及本地模型，实现智能群聊问答与自动化消息管理。',
    highlights: [
      '核心第二贡献者（#2 Contributor），深度参与核心对话与平台适配迭代',
      '支持微信、Telegram、WhatsApp、飞书等多端消息接入',
      '社区获星 11,588+ Stars、1,300+ Forks，经受大规模真实用户检验'
    ],
    stack: 'Node.js · AI Agent · IM Bot',
    stars: 11588,
    forks: 1308,
    category: 'agent',
    kind: 'wechat',
    fork: false,
    roleLabel: '第二贡献者',
    badge: '11.5K+ Stars · #2 Contributor',
    url: 'https://github.com/wangrongding/wechat-bot'
  },
  {
    repo: 'OpalDesk',
    displayName: 'OpalDesk',
    title: '免 Root Android 多屏桌面工作站',
    description:
      '让 Android 手机与平板无需 Root 即可拥有多窗口桌面、外接大屏扩展与 macOS / Windows / Web 跨设备投屏体验。',
    highlights: [
      '独创虚拟显示资源池与后台快照休眠，兼顾多窗口流畅度与内存控制',
      '支持手机直连显示器、电脑桌面串流及跨屏键鼠协同',
      '250+ 次持续迭代，累计收获 208 Stars，多端版本持续发布（v1.0.36）'
    ],
    stack: 'Kotlin · Swift · Tauri',
    stars: 208,
    forks: 13,
    category: 'systems',
    kind: 'desktop',
    fork: false,
    badge: '208 Stars · v1.0.36',
    url: 'https://github.com/lengsukq/OpalDesk',
    homepage: 'https://lengsukq.github.io/OpalDesk/'
  },
  {
    repo: 'coding-tools-mcp',
    displayName: 'Coding Tools MCP',
    title: '跨设备 AI 编程连接器与工具网关',
    description:
      '一次配置即可让主流 AI 助手安全读写本机、家用主机与云服务器上的项目，并统一聚合与接管第三方 AI 工具。',
    highlights: [
      '支持常见桌面客户端与网页端 AI 一键接入，统一控制权限与操作审计',
      '支持高频工具直出与按需懒加载混排，大幅节省对话上下文开销',
      '提供跨会话任务记忆与人机验收机制，已持续迭代 190+ 次（v0.3.8）'
    ],
    stack: 'Rust · Tauri · TypeScript',
    stars: 38,
    forks: 4,
    category: 'agent',
    kind: 'terminal',
    fork: true,
    badge: '38 Stars · 191 Commits',
    url: 'https://github.com/lengsukq/coding-tools-mcp'
  },
  {
    repo: 'QA-Agent',
    displayName: 'QA-Agent',
    title: '人机把关的 AI 自动化测试工作流',
    description:
      '让 AI 先制定测试计划并经人工确认锁定，再驱动真实浏览器或手机模拟器执行测试，输出带截图的完整验收报告。',
    highlights: [
      '计划内容与数字签名绑定，方案一旦改动必须重新确认，杜绝 AI 擅自跑偏',
      '统一覆盖网页端与 iOS 模拟器测试，保留每一步真实操作截图证据',
      '验证通过的流程自动沉淀为可复用的标准回归脚本，大幅降低重复推理开销'
    ],
    stack: 'TypeScript · Playwright · iOS',
    stars: 0,
    forks: 0,
    category: 'agent',
    kind: 'qa',
    fork: false,
    badge: 'v4.0.1 · 71 Commits',
    url: 'https://github.com/lengsukq/QA-Agent'
  },
  {
    repo: 'Lucent',
    displayName: 'Lucent 流光',
    title: 'macOS 原生轻量效率启动器与 AI 工具平台',
    description:
      '仅 10 MB 的纯原生 macOS 效率中枢，集成了秒级文件搜索、长截图与离线文字识别，以及可由 AI 随时生成插件的开放平台。',
    highlights: [
      '内置 21 项 AI 联动能力，一句话即可让 AI 编写小工具并热重载生效',
      '用完即释放内存，替代多款付费桌面工具（搜索、贴图、录屏、OCR）',
      '累计 130+ 次迭代，全原生体验零卡顿'
    ],
    stack: 'Swift · macOS 原生',
    stars: 5,
    forks: 0,
    category: 'systems',
    kind: 'search',
    fork: false,
    badge: '内置 21 AI 工具',
    url: 'https://github.com/lengsukq/Lucent',
    homepage: 'https://lengsukq.github.io/Lucent/'
  },
  {
    repo: 'LightIsle',
    displayName: 'LightIsle 轻屿',
    title: 'Mac 原生轻量私有云与插件中心',
    description:
      '无需购买专用 NAS 硬件，让闲置 Mac 变身为服务全家人的私有照片、影院与文件中心，并支持按需唤醒的轻量应用扩展。',
    highlights: [
      '独创“休眠 0 内存、访问秒唤醒”插件机制，告别传统容器高内存占用',
      '内置 AI 插件助手能力，支持自然语言生成并部署家庭小工具',
      '原位读取外接硬盘，累计 340+ 次深度迭代打磨'
    ],
    stack: 'SwiftUI · Go · Vue',
    stars: 1,
    forks: 0,
    category: 'systems',
    kind: 'storage',
    fork: false,
    badge: '346 Commits · 轻量私有云',
    url: 'https://github.com/lengsukq/LightIsle'
  },
  {
    repo: 'ParaphrasingToolClient',
    displayName: 'Paraphrasing Tool',
    title: 'AI 查重报告解析与文本润色工具',
    description:
      '自动解析论文查重报告中的相似片段，结合大模型在保留原意的前提下完成分段润色与前后对照预览。',
    highlights: [
      '精准定位报告需改写段落，避免整篇盲目重写导致语义失真',
      '累计收获 80 Stars，真实服务大量高校与写作用户'
    ],
    stack: 'Vue · TypeScript · Python',
    stars: 80,
    forks: 9,
    category: 'fullstack',
    kind: 'text',
    fork: false,
    badge: '80 Stars · 真实上线',
    url: 'https://github.com/lengsukq/ParaphrasingToolClient',
    homepage: 'https://parap.lengsu.top/'
  },
  {
    repo: 'romance-hub',
    displayName: '锦书 · Romance Hub',
    title: '全平台协作与任务激励应用',
    description:
      '一套同时打通网页端与多平台移动端（iOS / Android / 桌面端）的轻量任务、积分兑换与互动系统。',
    highlights: [
      '一套后端服务稳定支撑 Web 与多端客户端，250 次持续版本打磨',
      '收获 38 Stars 与 19 Forks，完整覆盖日常使用与自部署流程'
    ],
    stack: 'Flutter · Next.js · PostgreSQL',
    stars: 38,
    forks: 19,
    category: 'fullstack',
    kind: 'heart',
    fork: false,
    badge: '38 Stars · 250 Commits',
    url: 'https://github.com/lengsukq/romance-hub',
    homepage: 'https://love-trick.lengsu.top'
  },
  {
    repo: 'LexiLoop',
    displayName: 'LexiLoop 词环',
    title: 'AI 词条生成与间隔重复学习应用',
    description:
      '融合科学记忆曲线算法与 AI 结构化词条生成，支持全本地存储与云端增量同步的跨端学习产品。',
    highlights: [
      '全部 AI 调用、调度队列与记忆引擎跑在客户端，离线可用',
      '内置自动化架构守卫测试约束模块边界，已持续迭代 178 次'
    ],
    stack: 'Flutter · Next.js · PostgreSQL',
    stars: 0,
    forks: 1,
    category: 'fullstack',
    kind: 'lexi',
    fork: false,
    badge: '178 Commits · 跨端同步',
    url: 'https://github.com/lengsukq/LexiLoop',
    homepage: 'https://lexi-loop-nu.vercel.app'
  }
]

export const ecosystemExtras = [
  {
    name: 'OpenCode Remote',
    stack: 'Flutter · 72 次提交',
    summary: '面向 AI 编程助手的手机端遥控客户端，随时随地查看 AI 生成进度、代码差异与上下文消耗',
    url: 'https://github.com/lengsukq/opencode-remote'
  },
  {
    name: 'CPE Monitor',
    stack: 'TypeScript · 40 次提交',
    summary: '网络设备流量监控、异常阈值实时告警与每日自动化推送报告系统（4 Stars）',
    url: 'https://github.com/lengsukq/cpe-monitor'
  }
] as const
