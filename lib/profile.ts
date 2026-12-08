export interface CandidateProfile {
  alias: string
  handle: string
  roleTitle: string
  targetRoles: string[]
  availability: string
  email: string
  githubUrl: string
  blogUrl: string
  headline: string
  summary: string
}

export const candidateProfile: CandidateProfile = {
  alias: 'lengsukq',
  handle: 'AI AGENT',
  roleTitle: 'AI 应用开发工程师 / Agent 工程师',
  targetRoles: ['AI 应用工程师', 'Agent 工程师', 'AI 全栈开发'],
  availability: '求职交流中 · Open to Work',
  email: 'lengsukq@foxmail.com',
  githubUrl: 'https://github.com/lengsukq',
  blogUrl: 'https://blog.lengsu.top',
  headline: '让大模型能力不止于“能聊”，而是可验证、可控成本、可商业交付的真实产品。',
  summary:
    '专注 AI 应用工程与全栈产品交付。曾主导多项 AI 商业系统从需求沟通到上线运维，也是 11.5K+ Stars 开源 AI 机器人项目的核心第二贡献者。擅长把 AI 推理融入真实业务流程——从智能问答护栏、自动化测试、断点续传生成，到多端桌面与云端架构落地。'
}

export interface CoreMetric {
  value: number
  suffix: string
  label: string
  detail: string
}

export const heroMetrics: CoreMetric[] = [
  { value: 11.5, suffix: 'K+', label: '参与开源项目 Stars', detail: 'WeChat Bot 第二贡献者（11,588 Stars）' },
  { value: 208, suffix: '', label: '原创代表作单库 Stars', detail: 'OpalDesk · 免 Root Android 多屏工作站' },
  { value: 84, suffix: '%', label: '核心接口耗时降幅', detail: '平均响应从 500ms 降至 80ms' },
  { value: 80, suffix: '%', label: '大规模渲染内存降幅', detail: '4万+设备海量拓扑渲染 1500MB → 300MB' }
]

export interface CommercialCase {
  id: string
  index: string
  title: string
  subtitle: string
  role: string
  highlightBadge: string
  summary: string
  challenges: string[]
  architecture: string[]
  outcomes: string[]
  stack: string[]
}

export const commercialCases: CommercialCase[] = [
  {
    id: 'ai-saas',
    index: '01',
    title: 'AI 内容创作与商业化 SaaS 平台',
    subtitle: '结构化实时生成 × 会员订阅 × 品牌赞助闭环',
    role: '全栈研发与交付（创作者端 / 商家端 / 运营后台 / 云服务）',
    highlightBadge: '流式断点修复 · 商业变现闭环',
    summary:
      '面向全球内容创作者与商家的 AI 原生 SaaS 平台，独立负责 3 类业务端与云端服务的方案设计、核心开发及线上稳定性保障。',
    challenges: [
      'AI 生成长篇结构化内容时，一旦中途网络波动或局部格式出错，整篇重新生成不仅等待久，还会成倍浪费接口费用。',
      '需要将 AI 使用额度、会员订阅、套餐升降级、支付回调与品牌赞助审核紧密联动，确保账务准确。',
      '三套业务前端需要同步迭代，必须避免数据口径不一致。'
    ],
    architecture: [
      '边生成边预览：按结构化模板实时解析流式结果并计算完成进度，已完成部分随时保存不丢失。',
      '局部定向补全：自动检测缺失或异常的字段，只针对出错部分让 AI 局部修复并合并，无需推倒重来。',
      '打通付费闭环：落地 AI 调用额度计费、订阅升降级、支付异步核验及运营后台审核链路。',
      '统一多端工程：前后端共享数据规范并自动化隔离发布，保障线上稳定运行。'
    ],
    outcomes: [
      '实现从 AI 内容生产到会员付费、品牌赞助的完整商业闭环',
      '大幅减少局部异常造成的重复生成耗时与模型成本',
      '3 类业务前端协同上线，支持云端自动化部署与故障快速定位'
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'AI 生成与修复', '云函数与无服务器架构', '自动化部署']
  },
  {
    id: 'esports-bot',
    index: '02',
    title: '电竞社区 AI 群聊助手',
    subtitle: '真实业务数据问答 × 安全护栏 × 自动出图运营',
    role: '研发与独立交付（直接对接需求方至上线运维）',
    highlightBadge: '不瞎编不越权 · 直接对接客户交付',
    summary:
      '直接面向电竞赛事社区客户沟通需求并交付的生产级 AI 群聊助手，让大模型连接真实赛事库实现精准问答、精美战报卡片推送与社区日常运营。',
    challenges: [
      '群聊提问往往口语化且跨多轮对话，若放任 AI 自由发挥很容易编造假赛果，或来回推理导致回复极慢。',
      '需同时兼容客户现有的三套不同数据库，并严防越权修改数据或泄漏未公开的内部隐私信息。',
      '必须确保在模型偶尔“偷懒不查库”或超时的时候，机器人依然能给出准确可靠的答复。'
    ],
    architecture: [
      '高频问题抢先预查：对赛程、战绩等高把握提问先直查数据库再整理回复，省去多余推理耗时。',
      '严格只读与兜底机制：限制 AI 仅能读取白名单内的公开字段并做脱敏截断；一旦发现未查库就作答立即触发兜底重查。',
      '自动出图与定时运营：将枯燥赛果自动排版渲染为清晰美观的战报卡片发群，并自动检测社区新帖增量推送。',
      '成本与回归保障：内置每日调用预算预警，并建立覆盖多轮指代与安全边界的自动化回归测试。'
    ],
    outcomes: [
      '成功交付多数据库兼容的企业级数据增强 AI 问答服务',
      '杜绝幻觉编造与敏感信息泄露，回复准确率与群聊互动率显著提升',
      '容器化一键部署交付，客户零运维门槛持续使用'
    ],
    stack: ['Python', 'AI 工具调用', '多数据库适配', '安全护栏', '自动卡片渲染', 'Docker']
  },
  {
    id: 'cross-border-ops',
    index: '03',
    title: '国际化跨境电商平台 & AI 辅助排障',
    subtitle: '多端协同交易 × 跨境服务集成 × 智能告警定位',
    role: '全栈研发与线上运维（移动端 + 商家 Web + 后台）',
    highlightBadge: '4 类跨境链路 + AI 辅助线上排障',
    summary:
      '面向海外买家、精品商家与运营团队的多端交易系统，打通多方议价、互斥付款、跨境物流与专业鉴定流程，并结合 AI 缩短线上故障处理时间。',
    challenges: [
      '同一件商品存在多方同时报价与支付，极易引发状态冲突或重复扣款，跨境履约环节多且异步复杂。',
      '多端上线后告警信息分散在大量日志与代码里，遇到突发线上异常时人工定位耗时较长。'
    ],
    architecture: [
      '严谨交易状态流转：设计支付互斥与超时自动释放机制，联动商品报价与订单状态，守住资金零差错底线。',
      '跨境外部服务打通：稳定集成第三方身份验证、国际支付、跨境物流追踪与商品鉴定四大外部系统。',
      'AI 辅助告警闭环：建立告警响应工作流，自动汇总异常日志与相关代码交由 AI 初步定位根因与修复建议，协助快速验证上线。'
    ],
    outcomes: [
      '完成消费者端、商家端与运营后台全链条协同上线',
      '保障并发议价付款零错账，跨境履约全流程可追踪',
      '显著缩短线上异常排查与修复周期，提升生产环境可用性'
    ],
    stack: ['Flutter 多端', 'Java Spring Boot', 'React', '跨境支付与物流', 'AI 辅助运维', 'Docker']
  }
]

export interface SkillDomain {
  id: string
  title: string
  english: string
  score: number
  summary: string
  items: string[]
}

export const skillDomains: SkillDomain[] = [
  {
    id: 'agent',
    title: 'AI 应用与 Agent 工程',
    english: 'AI & AGENT',
    score: 96,
    summary: '注重把大模型能力做成“不胡说、可中断恢复、成本可控”的真实工程系统。',
    items: [
      '多端 AI 工具聚合与权限网关',
      '精准业务数据问答与防幻觉护栏',
      '结构化流式生成与局部断点修复',
      '人机协同审批与自动化测试工作流',
      'Token 成本控制与问答回归测试',
      'AI 辅助线上日志诊断与排障'
    ]
  },
  {
    id: 'fullstack',
    title: '全栈产品与云端交付',
    english: 'FULL-STACK',
    score: 94,
    summary: '具备直接对接需求并独立完成前端、后端、数据库到自动化部署的全流程能力。',
    items: [
      'React / Next.js / Vue 现代前端开发',
      'Python / Node.js / Java / Go 后端服务',
      'Flutter 跨平台移动端与桌面端应用',
      '商业订阅付费、权限与多端状态同步',
      'Docker 容器化与云端自动化发布'
    ]
  },
  {
    id: 'native',
    title: '桌面与移动端深度体验',
    english: 'NATIVE APPS',
    score: 90,
    summary: '打造过 200+ Stars 的跨屏工作站与 10 MB 极速 macOS 工具，对交互质感有极高追求。',
    items: [
      'macOS 原生桌面软件与效率插件生态',
      'Android 多窗口显示与跨设备投屏',
      '跨设备远程桌面操控与文件同步',
      '极低内存占用设计与流畅微交互打磨'
    ]
  },
  {
    id: 'quality',
    title: '性能优化与质量守门',
    english: 'PERFORMANCE',
    score: 92,
    summary: '擅长啃下高并发慢接口与海量数据渲染卡顿等硬骨头，用数据证明工程成果。',
    items: [
      '核心接口响应从 500ms 优化至 80ms',
      '海量设备地图渲染内存从 1500MB 降至 300MB',
      '高并发支付互斥与状态一致性保障',
      '架构分层规范与自动化回归流水线'
    ]
  }
]

export interface EngineeringPrinciple {
  number: string
  title: string
  english: string
  description: string
}

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    number: '01',
    title: '用确定性规则管住 AI 边界',
    english: 'RELIABLE BY DESIGN',
    description:
      '不盲目依赖“提示词玄学”。让 AI 发挥理解与规划优势，同时用人工确认锁、只读权限边界和自动化验证把关键动作管住。'
  },
  {
    number: '02',
    title: '省钱、省时、断点能续接',
    english: 'COST & SPEED',
    description:
      '无论是工具按需加载、高频直查预取，还是长文局部修复，核心目标只有一个：让用户等得更短、企业算力花费更省。'
  },
  {
    number: '03',
    title: '不只做 Demo，能打通商业上线',
    english: 'END-TO-END DELIVERY',
    description:
      '既能深入系统底层写高星开源工具，也能直接对齐业务需求，稳稳拿下支付、权限、部署与线上告警排障的最后一公里。'
  }
]
