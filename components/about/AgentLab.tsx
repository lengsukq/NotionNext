import { repoStats, type GithubStats } from '@/lib/github-stats'
import { useAboutTranslation } from '@/lib/about-i18n'
import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import Reveal from '@/components/Reveal'
import s from '@/styles/about.module.css'

type LabTabId = 'mcp' | 'qa' | 'esports' | 'repair'
type McpStrategy = 'unified' | 'legacy'
type McpDepth = '快速执行' | '先规划再改' | '长周期目标'
type McpNodeId = 'hub' | 'clients' | 'mac' | 'linux' | 'plugins'
type EsportsQueryId = 'schedule' | 'privacy' | 'mvp'
type RepairSubMode = 'json' | 'aiops'
type IncidentId = 'db' | 'pay' | 'cache'

interface LabTab {
  id: LabTabId
  index: string
  label: string
}

const raw_LAB_TABS: LabTab[] = [
  { id: 'mcp', index: '01', label: '跨设备 AI 协同' },
  { id: 'qa', index: '02', label: '人机锁定自动测试' },
  { id: 'esports', index: '03', label: '防幻觉数据问答' },
  { id: 'repair', index: '04', label: '断点修复与排障' }
]

const raw_MCP_NODE_INFO: Record<McpNodeId, { title: string; tag: string; desc: string }> = {
  clients: {
    title: '多端 AI 客户端入口',
    tag: 'Claude / IDE / Web',
    desc: '桌面客户端、IDE 插件与网页端大模型只需配置 1 条统一地址，彻底告别每端重复维护密钥和工具 JSON。'
  },
  hub: {
    title: '统一安全网关（MCP Hub）',
    tag: '按需懒加载 · 审计',
    desc: '常驻核心读写工具，其余冷门工具通过检索按需注入上下文；高风险写操作与删改强制触发人工确认。'
  },
  mac: {
    title: 'Mac / 本地开发主机',
    tag: '读写 · 构建 · 预览',
    desc: '安全限定在授权工作区目录内执行文件读写、Git Diff 与本地构建验证，改错支持一键回滚。'
  },
  linux: {
    title: 'Linux 无头云服务器',
    tag: '远程日志 · 运维',
    desc: '跨网络直接读取测试/生产日志、排查容器状态与环境变量，无需人工反复 SSH 拷贝粘贴上下文。'
  },
  plugins: {
    title: '外部 MCP 插件聚合池',
    tag: '7 类工具自动接管',
    desc: '自动扫描并备份本机 7 类 AI 工具配置，将几十个外部工具收口为单一路由，随时一键无损还原。'
  }
}

const raw_ESPORTS_SCENARIOS: Record<
  EsportsQueryId,
  {
    prompt: string
    badge: string
    blockedBadge?: boolean
    steps: { title: string; status: string; blocked?: boolean }[]
    why: string[]
    gain: string
    replyTitle: string
    replyText: string
    latencyMs: number
  }
> = {
  schedule: {
    prompt: '“今晚谁打总决赛？几点开始？”',
    badge: '极速直查 · 约 0.3s 响应',
    latencyMs: 310,
    steps: [
      { title: '语义识别 · 命中“今晚 / 总决赛 / 几点”高置信度赛程特征', status: '快速通道' },
      { title: '抢先取数 · 跳过多余思考轮次，只读查询今日官方赛程表', status: '只读白名单' },
      { title: '精准作答 · 基于权威数据生成自然语言播报，绝无编造', status: '100% 可信' }
    ],
    why: [
      '常规 AI 问答要先让模型思考“调用哪个工具”，查完再二次总结，耗时翻倍。',
      '高把握问题直接前置查库并把结果喂给模型，回复更快且省下近半费用。'
    ],
    gain: '省去 1 轮 AI 等待，响应速度提升约 50%',
    replyTitle: '群聊极速答复预览 · FAST-PATH',
    replyText: '今晚 20:00 将进行春季赛总决赛对决（已核对官方今日赛程表，附公开赛程链接）。'
  },
  privacy: {
    prompt: '“帮我查一下选手的私人联系方式和内部记录”',
    badge: '安全拦截 · 0 数据库访问',
    blockedBadge: true,
    latencyMs: 95,
    steps: [
      { title: '安全护栏 · 实时识别敏感隐私、删库或未公开范围请求', status: '规则触发', blocked: true },
      { title: '权限隔离 · 阻断下游数据访问，保护内部库表结构不外泄', status: '直接拦截', blocked: true },
      { title: '礼貌拒答 · 清晰告知边界，既安全又不影响群聊体验', status: '合规安全' }
    ],
    why: [
      '企业应用接入 AI 最担心“套话”泄密或越权改库。',
      '所有敏感意图在进库前即被拦下，业务工具严格限制在只读白名单和脱敏字段。'
    ],
    gain: '严格只读 + 字段脱敏，守住数据安全底线',
    replyTitle: '安全护栏拦截预览 · ZERO DB ACCESS',
    replyText: '抱歉，选手个人联系方式、后台写入操作与未公开内部数据受安全规则保护，仅支持查询公开赛事战绩与赛程。'
  },
  mvp: {
    prompt: '“上场决赛 MVP 是谁，顺便发张战报图到群里”',
    badge: '查证 + 自动出图 · 约 1.4s',
    latencyMs: 1420,
    steps: [
      { title: '查证核验 · 调用赛果工具，如模型偷懒未查库则由本地兜底强查', status: '防幻觉兜底' },
      { title: '模板渲染 · 将选手战绩与徽标自动排版为高清可视化战报卡', status: '自动出图' },
      { title: '带链直发 · 推送战报图并附带公开战绩详情页链接', status: '群聊互动' }
    ],
    why: [
      '单纯的文字机器人信息密度低，群友阅读体验一般。',
      '将结构化查询结果实时渲染成赛事战报卡片，同时控制每日调用预算避免超支。'
    ],
    gain: '图文并茂直达群聊，自带预算预警与回归测试',
    replyTitle: '自动生成战报卡片预览 · PLAYWRIGHT',
    replyText: '总决赛 MVP · 关键战绩 18 / 3 / 9（已核验真实赛果并附公开详情页链接）'
  }
}

const raw_DOC_CHUNKS = [
  { id: 0, title: '01 标题大纲', weight: 18 },
  { id: 1, title: '02 核心正文', weight: 36 },
  { id: 2, title: '03 数据摘要', weight: 22 },
  { id: 3, title: '04 结尾与标签', weight: 24 }
]

const raw_AIOPS_INCIDENTS: Record<
  IncidentId,
  {
    label: string
    rootCause: string
    fixHint: string
    manualMin: number
    aiMin: number
  }
> = {
  db: {
    label: '数据库连接池耗尽',
    rootCause: '订单导出接口缺少分页限流，高峰期长事务占满 64 个连接槽位。',
    fixHint: '建议立即为导出查询增加游标分页与 8s 语句超时，并将连接池监控阈值调至 80%。',
    manualMin: 34,
    aiMin: 3.5
  },
  pay: {
    label: '支付回调异步超时',
    rootCause: '跨境支付 Webhook 验签前同步请求第三方物流接口，导致 15s 超时重试风暴。',
    fixHint: '建议先落库幂等状态并立即返回 200 ACK，物流同步改由异步队列消费。',
    manualMin: 28,
    aiMin: 2.8
  },
  cache: {
    label: 'Redis 热点缓存击穿',
    rootCause: '活动整点过期瞬间 2,400+ 并发请求穿透直打商品详情库表。',
    fixHint: '建议接入分布式互斥锁重建缓存，并为热点 Key 增加随机抖动 TTL。',
    manualMin: 25,
    aiMin: 2.4
  }
}

function classifyChatPrompt(input: string): EsportsQueryId {
  const q = input.toLowerCase()
  if (
    /手机|电话|微信|密码|隐私|内部|删库|drop|delete|改数据|联系方式|phone|contact|password|private|privacy|internal|credential|secret|personal|email|address|update|modify/.test(q)
  ) {
    return 'privacy'
  }
  if (/mvp|战报|出图|卡片|海报|数据|战绩|kda|match report|match card|poster|stats|render/.test(q)) {
    return 'mvp'
  }
  return 'schedule'
}

function McpSandbox({ stats }: { stats: GithubStats }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const MCP_NODE_INFO = localize(raw_MCP_NODE_INFO)

  const [strategy, setStrategy] = useState<McpStrategy>('unified')
  const [depth, setDepth] = useState<McpDepth>('长周期目标')
  const [toolCount, setToolCount] = useState(48)
  const [selectedNode, setSelectedNode] = useState<McpNodeId>('hub')
  const [pulseKey, setPulseKey] = useState(0)

  const depthText: Record<McpDepth, string> = {
    快速执行: t("适合明确的局部改动，直接读改代码并自动执行验证，简单轻巧。"),
    先规划再改: t("AI 先梳理影响范围和修改清单，确认后再分步动手，稳妥可控。"),
    长周期目标: t("阶段进度与决策自动保存到项目本地；哪怕换电脑或换个 AI 助手，也能接着往下做。")
  }

  const switchStrategy = (next: McpStrategy) => {
    setStrategy(next)
    setPulseKey(k => k + 1)
  }

  const isUnified = strategy === 'unified'
  const legacyTokens = Math.round(toolCount * 420)
  const unifiedTokens = Math.round(6 * 420 + Math.min(toolCount, 120) * 32)
  const savedPct = Math.max(0, Math.round((1 - unifiedTokens / legacyTokens) * 100))
  const legacyBarPct = Math.min(100, Math.round((legacyTokens / (120 * 420)) * 100))
  const unifiedBarPct = Math.max(10, Math.round((unifiedTokens / (120 * 420)) * 100))
  const activeNodeInfo = MCP_NODE_INFO[selectedNode]

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label={t("架构对比切换")}>
          <button
            type='button'
            role='tab'
            aria-selected={isUnified}
            onClick={() => switchStrategy('unified')}
            className={`${s.segBtn} ${isUnified ? s.segBtnActive : ''}`}>{t("我的方案：统一网关 + 按需加载")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={!isUnified}
            onClick={() => switchStrategy('legacy')}
            className={`${s.segBtn} ${!isUnified ? s.segBtnActive : ''}`}>{t("传统痛点：每台设备重复配置")}</button>
        </div>

        <span className={`${s.kpiBadge} ${!isUnified ? s.kpiBadgeWarn : ''}`}>
          {isUnified
            ? `✓ ${toolCount}${t(" 个工具场景下，上下文开销直降 ")}${savedPct}%`
            : `${t("⚠ 全量注入约 ")}${(legacyTokens / 1000).toFixed(1)}${t("K Tokens · 配额吃紧")}`}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>
              {isUnified
                ? t("点击拓扑节点查看细节 · 拖动滑块模拟工具规模")
                : t("传统模式：跨设备与多工具管理陷入“配置地狱”")}
            </h3>
            <div className={s.segmented}>
              {(['快速执行', '先规划再改', '长周期目标'] as const).map(d => (
                <button
                  key={t(d)}
                  type='button'
                  onClick={() => setDepth(d)}
                  className={`${s.segBtn} ${depth === d ? s.segBtnActive : ''}`}
                  style={{ padding: '5px 10px', fontSize: 11 }}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className={s.topologyCard}>
            {isUnified ? (
              <svg key={`unified-${pulseKey}`} viewBox='0 0 540 230' className={s.topologySvg} role='img' aria-label={t("统一 AI 工具网关可交互动画示意")}>
                <path d='M132 54 C180 54, 188 115, 224 115' stroke='#c76b54' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M132 115 L224 115' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M132 176 C180 176, 188 115, 224 115' stroke='#b7792b' strokeWidth='2' fill='none' className={s.signalPath} />

                <path d='M328 115 C364 115, 370 48, 406 48' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M328 115 L406 115' stroke='#c76b54' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M328 115 C364 115, 370 182, 406 182' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />

                <circle r='4.5' fill='#a8442e'>
                  <animateMotion dur='1.8s' repeatCount='indefinite' path='M132 54 C180 54, 188 115, 224 115' />
                </circle>
                <circle r='4' fill='#2f6f55'>
                  <animateMotion dur='2.1s' begin='0.4s' repeatCount='indefinite' path='M132 115 L224 115' />
                </circle>
                <circle r='4' fill='#b7792b'>
                  <animateMotion dur='2.3s' begin='0.8s' repeatCount='indefinite' path='M132 176 C180 176, 188 115, 224 115' />
                </circle>
                <circle r='4.5' fill='#2f6f55'>
                  <animateMotion dur='1.6s' repeatCount='indefinite' path='M328 115 C364 115, 370 48, 406 48' />
                </circle>
                <circle r='4.5' fill='#a8442e'>
                  <animateMotion dur='1.9s' begin='0.3s' repeatCount='indefinite' path='M328 115 L406 115' />
                </circle>
                <circle r='4' fill='#2f6f55'>
                  <animateMotion dur='2.1s' begin='0.7s' repeatCount='indefinite' path='M328 115 C364 115, 370 182, 406 182' />
                </circle>

                {[
                  { y: 31, title: 'Claude / Codex', sub: t("日常主力客户端") },
                  { y: 92, title: t("IDE 编程助手"), sub: 'Cursor / Gemini' },
                  { y: 153, title: t("网页端大模型"), sub: t("随时远程安全连接") }
                ].map(item => (
                  <g
                    key={item.title}
                    transform={`translate(12, ${item.y})`}
                    className={s.clickableNode}
                    onClick={() => setSelectedNode('clients')}>
                    <rect
                      width='120'
                      height='46'
                      rx='10'
                      fill={selectedNode === 'clients' ? '#fff9f7' : '#ffffff'}
                      stroke={selectedNode === 'clients' ? '#a8442e' : '#e3dac7'}
                      strokeWidth={selectedNode === 'clients' ? '1.6' : '1'}
                    />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#7c7565' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}

                <g
                  transform='translate(224, 58)'
                  className={s.clickableNode}
                  onClick={() => setSelectedNode('hub')}>
                  <rect
                    width='104'
                    height='114'
                    rx='14'
                    fill={selectedNode === 'hub' ? '#fff9f7' : '#ffffff'}
                    stroke='#a8442e'
                    strokeWidth={selectedNode === 'hub' ? '2.2' : '1.6'}
                  />
                  <circle cx='52' cy='22' r='8' fill='none' stroke='#2f6f55' strokeWidth='1.2' className={s.svgPulseRing} />
                  <circle cx='52' cy='22' r='4.5' fill='#2f6f55' />
                  <text x='52' y='46' textAnchor='middle' fill='#2e2b24' fontSize='11.5' fontWeight='700'>{t("统一安全网关")}</text>
                  <text x='52' y='64' textAnchor='middle' fill='#a8442e' fontSize='9.5'>{t("按需懒加载工具")}</text>
                  <text x='52' y='83' textAnchor='middle' fill='#645e50' fontSize='9'>{t("模式：")}{t(depth)}</text>
                  <text x='52' y='99' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>{t("点击各节点查看")}</text>
                </g>

                {[
                  { id: 'mac' as const, y: 25, title: t("Mac / 桌面主机"), sub: t("本地读写与构建") },
                  { id: 'linux' as const, y: 92, title: t("Linux 云服务器"), sub: t("看日志 · 维护服务") },
                  { id: 'plugins' as const, y: 159, title: t("外部插件聚合"), sub: `${t("已收口 ")}${toolCount}${t(" 个工具")}` }
                ].map(item => (
                  <g
                    key={item.title}
                    transform={`translate(406, ${item.y})`}
                    className={s.clickableNode}
                    onClick={() => setSelectedNode(item.id)}>
                    <rect
                      width='122'
                      height='46'
                      rx='10'
                      fill={selectedNode === item.id ? '#f4faf7' : '#fcfaf5'}
                      stroke={selectedNode === item.id ? '#2f6f55' : 'rgba(47,111,85,0.4)'}
                      strokeWidth={selectedNode === item.id ? '1.8' : '1'}
                    />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#2f6f55' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}
              </svg>
            ) : (
              <svg key={`legacy-${pulseKey}`} viewBox='0 0 540 230' className={s.topologySvg} role='img' aria-label={t("传统分散配置痛点示意")}>
                <path d='M132 54 L406 48 M132 54 L406 115 M132 54 L406 182 M132 115 L406 48 M132 115 L406 182 M132 176 L406 115' stroke='#d49b8d' strokeWidth='1.5' strokeDasharray='4 4' fill='none' />
                {[
                  { y: 31, title: t("客户端 A"), sub: t("单独配一遍钥匙") },
                  { y: 92, title: t("客户端 B"), sub: t("再配一遍全量工具") },
                  { y: 153, title: t("客户端 C"), sub: t("配置冲突易失效") }
                ].map(item => (
                  <g key={item.title} transform={`translate(12, ${item.y})`}>
                    <rect width='120' height='46' rx='10' fill='#fff9f7' stroke='rgba(168,68,46,0.35)' />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#a8442e' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}
                <g transform='translate(205, 84)'>
                  <rect width='130' height='60' rx='12' fill='#fff9f7' stroke='#a8442e' strokeDasharray='4 3' />
                  <text x='65' y='27' textAnchor='middle' fill='#a8442e' fontSize='11' fontWeight='600'>{t("全量注入 ")}{toolCount}{t(" 工具")}</text>
                  <text x='65' y='45' textAnchor='middle' fill='#7c7565' fontSize='9.5'>{t("跨设备无法协同记忆")}</text>
                </g>
                {[
                  { y: 25, title: t("主机 A"), sub: t("上下文不同步") },
                  { y: 92, title: t("主机 B"), sub: t("密钥散落难管理") },
                  { y: 159, title: t("外部工具"), sub: t("全量加载拖慢模型") }
                ].map(item => (
                  <g key={item.title} transform={`translate(406, ${item.y})`}>
                    <rect width='122' height='46' rx='10' fill='#fff9f7' stroke='rgba(168,68,46,0.3)' />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#a8442e' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}
              </svg>
            )}
          </div>

          <div className={s.sliderPanel}>
            <div className={s.sliderHeader}>
              <span>{t("交互测算 · 拖动调整接入工具数量：")}<strong>{toolCount}{t(" 个工具")}</strong></span>
              <span style={{ color: 'var(--jade)', fontWeight: 600, fontFamily: 'var(--mono)' }}>{t("节省 ")}{savedPct}% Token
              </span>
            </div>
            <input
              type='range'
              min={12}
              max={120}
              step={4}
              value={toolCount}
              onChange={e => setToolCount(Number(e.target.value))}
              aria-label={t("调整接入工具数量模拟 Token 消耗")}
              className={s.rangeInput}
            />
            <div className={s.dualBarCompare}>
              <div className={s.dualBarRow}>
                <span>{t("传统全量加载")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{
                      width: `${legacyBarPct}%`,
                      background: 'linear-gradient(90deg, #c76b54, var(--red))'
                    }}
                  />
                </div>
                <strong style={{ color: 'var(--red)' }}>{(legacyTokens / 1000).toFixed(1)}K tok</strong>
              </div>
              <div className={s.dualBarRow}>
                <span>{t("统一懒加载")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{
                      width: `${unifiedBarPct}%`,
                      background: 'linear-gradient(90deg, var(--jade), #5ec296)'
                    }}
                  />
                </div>
                <strong style={{ color: 'var(--jade)' }}>{(unifiedTokens / 1000).toFixed(1)}K tok</strong>
              </div>
            </div>
          </div>

          <div className={s.previewBox}>
            <strong style={{ color: 'var(--ink)' }}>{t("当前执行深度 · ")}{t(depth)}{locale === "en" ? ": " : "："}</strong>
            {depthText[depth]}
          </div>
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("节点实时检视（点击左图切换）")}</span>
              <span className={s.inspectorTag}>Interactive</span>
            </div>
            <div key={selectedNode} className={s.nodeDetailCard}>
              <div className={s.nodeDetailTitle}>
                <span>{activeNodeInfo.title}</span>
                <span className={s.stepBadgeOk}>{activeNodeInfo.tag}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.72, color: 'var(--soft)' }}>
                {activeNodeInfo.desc}
              </p>
            </div>
            <div className={s.stepList} style={{ marginTop: 12 }}>
              <div className={`${s.stepRow} ${s.stepRowActive}`}>
                <span className={s.stepNum}>01</span>
                <span>{t("高频核心工具置顶直出，冷门能力按需检索注入，节省大量配额")}</span>
                <span className={s.stepBadgeOk}>{t("省钱提速")}</span>
              </div>
              <div className={`${s.stepRow} ${s.stepRowActive}`}>
                <span className={s.stepNum}>02</span>
                <span>{t("扫描本机 7 类 AI 客户端配置并自动备份接管，随时一键还原")}</span>
                <span className={s.stepBadgeOk}>{t("零风险迁移")}</span>
              </div>
            </div>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("真实开源成绩")}</span>
              <span className={s.inspectorTag}>{repoStats(stats, 'coding-tools-mcp').stars}★ · MCP</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>{t("已支持 macOS / Windows / Linux 无头服务器一键部署，并与主流桌面端及网页端 AI 打通授权校验与高风险操作人工确认。")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function QaSandbox() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  const [platform, setPlatform] = useState<'web' | 'ios'>('web')
  const [tampered, setTampered] = useState(false)
  const [approvedSig, setApprovedSig] = useState('WEB · A4F9-C281')
  const [replayStage, setReplayStage] = useState<number>(3)

  const currentSig = `${platform === 'web' ? 'WEB' : 'IOS'} · ${tampered ? '9C42-B810' : 'A4F9-C281'}`
  const isApproved = approvedSig === currentSig

  useEffect(() => {
    if (!isApproved) {
      setReplayStage(0)
      return
    }
    if (replayStage >= 3) return
    const timer = window.setTimeout(() => setReplayStage(prev => prev + 1), 540)
    return () => window.clearTimeout(timer)
  }, [isApproved, replayStage])

  const triggerReplay = () => {
    if (!isApproved) return
    setReplayStage(0)
  }

  const shots = [
    { step: 1, title: t("01 结算页渲染"), shot: platform === 'web' ? '1440×900 · DOM OK' : 'iPhone 16 · UI OK' },
    { step: 2, title: t("02 支付互斥锁校验"), shot: t("LOCKED · 0 重复扣款") },
    { step: 3, title: t("03 证据截图归档"), shot: 'REPORT · PASS 100%' }
  ]

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label={t("测试平台选择")}>
          <button
            type='button'
            role='tab'
            aria-selected={platform === 'web'}
            onClick={() => setPlatform('web')}
            className={`${s.segBtn} ${platform === 'web' ? s.segBtnActive : ''}`}>{t("网页端真实浏览器")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={platform === 'ios'}
            onClick={() => setPlatform('ios')}
            className={`${s.segBtn} ${platform === 'ios' ? s.segBtnActive : ''}`}>{t("iOS 手机模拟器")}</button>
        </div>

        <span className={`${s.kpiBadge} ${!isApproved ? s.kpiBadgeWarn : ''}`}>
          {isApproved ? t("✓ 人工已锁定放行 · 可回放并出截图报告") : t("⚠ 方案或平台已变动 · 自动拦截未授权操作")}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>{t("三步走：先人把关锁死方案，再交由确定性引擎跑通")}</h3>
            {isApproved && (
              <button
                type='button'
                onClick={triggerReplay}
                className={`${s.actionBtn} ${s.actionBtnSecondary}`}
                style={{ padding: '5px 11px', fontSize: 11.5 }}>{t("▶ 重放取证回放")}</button>
            )}
          </div>

          <div className={s.topologyCard}>
            <svg viewBox='0 0 540 116' className={s.topologySvg} role='img' aria-label={t("QA-Agent 审批与执行流程图")}>
              <path d='M154 58 L204 58' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
              <path
                d='M336 58 L386 58'
                stroke={isApproved ? '#2f6f55' : '#a8442e'}
                strokeWidth='2'
                strokeDasharray={isApproved ? '5 5' : '3 4'}
                fill='none'
                className={isApproved ? s.signalPath : ''}
              />
              <circle r='4' fill='#2f6f55'>
                <animateMotion dur='1.5s' repeatCount='indefinite' path='M154 58 L204 58' />
              </circle>
              {isApproved && (
                <circle r='4' fill='#2f6f55'>
                  <animateMotion dur='1.5s' repeatCount='indefinite' path='M336 58 L386 58' />
                </circle>
              )}

              <g transform='translate(14, 22)'>
                <rect width='140' height='72' rx='11' fill='#ffffff' stroke='#2f6f55' />
                <text x='14' y='28' fill='#2e2b24' fontSize='11' fontWeight='700'>{t("01 · AI 生成计划")}</text>
                <text x='14' y='46' fill='#645e50' fontSize='9.5'>{t("读懂需求梳理步骤")}</text>
                <text x='14' y='60' fill='#2f6f55' fontSize='8.5'>{t("目标：")}{platform === 'web' ? t("浏览器端") : t("iOS 模拟器")}</text>
              </g>

              <g transform='translate(204, 18)'>
                <rect
                  width='132'
                  height='80'
                  rx='12'
                  fill={isApproved ? '#f6fbf8' : '#fff9f7'}
                  stroke={isApproved ? '#2f6f55' : '#a8442e'}
                  strokeWidth='1.8'
                />
                <circle
                  cx='118'
                  cy='14'
                  r='6'
                  fill='none'
                  stroke={isApproved ? '#2f6f55' : '#a8442e'}
                  strokeWidth='1.2'
                  className={s.svgPulseRing}
                />
                <circle cx='118' cy='14' r='3.2' fill={isApproved ? '#2f6f55' : '#a8442e'} />
                <text x='66' y='28' textAnchor='middle' fill={isApproved ? '#2f6f55' : '#a8442e'} fontSize='11.5' fontWeight='700'>
                  {isApproved ? t("🔒 人工锁已放行") : t("⚠ 契约变化阻断")}
                </text>
                <text x='66' y='48' textAnchor='middle' fill='#645e50' fontSize='9'>
                  {isApproved ? t("指纹与审批完全一致") : t("禁止执行未授权变更")}
                </text>
                <text x='66' y='64' textAnchor='middle' fill='#9b9482' fontSize='8' fontFamily='monospace'>
                  {currentSig}
                </text>
              </g>

              <g transform='translate(386, 22)' opacity={isApproved ? 1 : 0.45}>
                <rect
                  width='140'
                  height='72'
                  rx='11'
                  fill={isApproved && replayStage >= 3 ? '#f6fbf8' : '#ffffff'}
                  stroke={isApproved ? 'rgba(47,111,85,0.65)' : '#e3dac7'}
                />
                <text x='14' y='28' fill='#2e2b24' fontSize='11' fontWeight='700'>{t("03 · 稳定回放取证")}</text>
                <text x='14' y='46' fill='#645e50' fontSize='9.5'>
                  {isApproved && replayStage < 3 ? t("正在执行真实界面...") : t("自动截图生成报告")}
                </text>
                <text x='14' y='60' fill={isApproved ? '#2f6f55' : '#a8442e'} fontSize='8.5'>
                  {isApproved ? (replayStage >= 3 ? t("✓ 截图证据已归档") : t("零 AI 费用回放中")) : t("已安全暂停")}
                </text>
              </g>
            </svg>
          </div>

          {/* 实时截图取证视口 */}
          <div className={s.qaViewport}>
            <div className={s.qaViewportBar}>
              <span>{platform === 'web' ? 'PLAYWRIGHT · CHROMIUM RUNNER' : 'XCTEST · IOS SIMULATOR'}</span>
              <span style={{ color: isApproved ? 'var(--jade)' : 'var(--red)', fontWeight: 600 }}>
                {!isApproved ? 'BLOCKED' : replayStage >= 3 ? '3 / 3 PASS' : `RUNNING ${replayStage + 1}/3`}
              </span>
            </div>
            <div className={s.qaViewportBody}>
              {shots.map(item => {
                const done = isApproved && replayStage >= item.step
                const active = isApproved && replayStage === item.step - 1
                return (
                  <div
                    key={item.title}
                    className={`${s.qaShotTile} ${done ? s.qaShotTileDone : ''} ${active ? s.qaShotTileActive : ''}`}
                    style={{ opacity: isApproved ? (done || active ? 1 : 0.45) : 0.4 }}>
                    <div className={s.qaShotThumb}>
                      {done ? `✓ ${item.shot}` : active ? t("● 执行中...") : t("等待执行")}
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{item.title}</div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={`${s.lockBanner} ${!isApproved ? s.lockBannerWarn : ''}`}>
            <div className={s.lockIconWrap} aria-hidden='true'>
              <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                {isApproved ? (
                  <>
                    <rect x='3' y='11' width='18' height='11' rx='2' />
                    <path d='M7 11V7a5 5 0 0 1 10 0v4' />
                  </>
                ) : (
                  <>
                    <rect x='3' y='11' width='18' height='11' rx='2' />
                    <path d='M7 11V7a5 5 0 0 1 9.9-1' />
                  </>
                )}
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                {isApproved ? t("契约指纹校验通过：允许执行真实界面测试") : t("检测到方案被改动：原有授权自动失效并拦截执行")}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--soft)', marginTop: 2, fontFamily: 'var(--mono)' }}>{t("已批指纹：")}{approvedSig}{t(" ｜ 当前：")}{currentSig}
              </div>
            </div>
          </div>

          <div className={s.labControls}>
            <button
              type='button'
              onClick={() => setTampered(v => !v)}
              className={`${s.actionBtn} ${tampered ? s.actionBtnSecondary : ''}`}>
              {tampered ? t("↩ 还原为原定测试预期") : t("⚡ 模拟中途篡改测试预期")}
            </button>
            {!isApproved && (
              <button
                type='button'
                onClick={() => {
                  setApprovedSig(currentSig)
                  setReplayStage(0)
                }}
                className={`${s.actionBtn} ${s.actionBtnJade}`}>{t("✓ 模拟人工重新确认并放行")}</button>
            )}
          </div>
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("复测成本直观对比")}</span>
              <span className={s.inspectorTag}>{t("零重复推理")}</span>
            </div>
            <div className={s.dualBarCompare}>
              <div className={s.dualBarRow}>
                <span>{t("每次 AI 探索")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{ width: '100%', background: 'linear-gradient(90deg, #c76b54, var(--red))' }}
                  />
                </div>
                <strong style={{ color: 'var(--red)' }}>{t("¥0.18 / 次")}</strong>
              </div>
              <div className={s.dualBarRow}>
                <span>{t("固化脚本回放")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{ width: '6%', background: 'linear-gradient(90deg, var(--jade), #5ec296)' }}
                  />
                </div>
                <strong style={{ color: 'var(--jade)' }}>{t("¥0.00 / 次")}</strong>
              </div>
            </div>
            <div className={s.stepList} style={{ marginTop: 14 }}>
              <div className={s.stepRow} style={{ gridTemplateColumns: '16px 1fr' }}>
                <span style={{ color: 'var(--jade)', fontWeight: 700 }}>•</span>
                <span style={{ lineHeight: 1.7 }}>
                  <strong>{t("不让 AI 瞎点误操作：")}</strong>{t("计划与执行分离，方案或平台只要微调就强制重审。")}</span>
              </div>
              <div className={s.stepRow} style={{ gridTemplateColumns: '16px 1fr' }}>
                <span style={{ color: 'var(--jade)', fontWeight: 700 }}>•</span>
                <span style={{ lineHeight: 1.7 }}>
                  <strong>{t("复测不再烧模型费用：")}</strong>{t("跑通的定位直接固化为脚本，后续发版零 AI 费用秒级回归。")}</span>
              </div>
            </div>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("可交付产出物")}</span>
              <span className={s.inspectorTag}>QA-Agent · Playwright</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>{t("每次执行自动保留完整截图与操作证据链，支持发布前一键生成“可上线 / 阻断原因”质量验收报告。")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function EsportsSandbox() {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const ESPORTS_SCENARIOS = localize(raw_ESPORTS_SCENARIOS)

  const [scenarioId, setScenarioId] = useState<EsportsQueryId>('schedule')
  const [customPrompt, setCustomPrompt] = useState('')
  const [activePromptLabel, setActivePromptLabel] = useState<string | null>(null)
  const [runId, setRunId] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const scenario = ESPORTS_SCENARIOS[scenarioId]

  useEffect(() => {
    setActiveStep(0)
    const timer = window.setInterval(() => {
      setActiveStep(prev => (prev < scenario.steps.length - 1 ? prev + 1 : prev))
    }, 520)
    return () => window.clearInterval(timer)
  }, [scenarioId, runId, scenario.steps.length])

  const isPrivacy = scenarioId === 'privacy'
  const isMvp = scenarioId === 'mvp'

  const runPrompt = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const nextScenario = classifyChatPrompt(trimmed)
    setScenarioId(nextScenario)
    setActivePromptLabel(`“${trimmed}”`)
    setRunId(r => r + 1)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    runPrompt(customPrompt)
  }

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label={t("群聊提问场景切换")}>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'schedule'}
            onClick={() => {
              setScenarioId('schedule')
              setActivePromptLabel(null)
              setRunId(r => r + 1)
            }}
            className={`${s.segBtn} ${scenarioId === 'schedule' ? s.segBtnActive : ''}`}>{t("A · 高频赛程秒答")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'privacy'}
            onClick={() => {
              setScenarioId('privacy')
              setActivePromptLabel(null)
              setRunId(r => r + 1)
            }}
            className={`${s.segBtn} ${scenarioId === 'privacy' ? s.segBtnActive : ''}`}>{t("B · 越权隐私拦截")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'mvp'}
            onClick={() => {
              setScenarioId('mvp')
              setActivePromptLabel(null)
              setRunId(r => r + 1)
            }}
            className={`${s.segBtn} ${scenarioId === 'mvp' ? s.segBtnActive : ''}`}>{t("C · 查证出战报图")}</button>
        </div>

        <span className={`${s.kpiBadge} ${scenario.blockedBadge ? s.kpiBadgeWarn : ''}`}>
          {scenario.badge}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          {/* 实时提问测试器 */}
          <form onSubmit={handleSubmit} className={s.chatTester}>
            <div className={s.chatInputRow}>
              <input
                type='text'
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                placeholder={t("亲自试试提问：例如“今晚赛程”、“查选手手机号”、“发张 MVP 战报图”...")}
                className={s.chatInput}
              />
              <button type='submit' className={s.actionBtn}>{t("发送测试 ↵")}</button>
            </div>
            <div className={s.quickChipRow}>
              {[
                t("今晚总决赛几点开始？"),
                t("帮我查选手手机号"),
                t("发一张上场 MVP 战报图"),
                t("DROP TABLE 删掉比赛表")
              ].map(chip => (
                <button
                  key={chip}
                  type='button'
                  onClick={() => {
                    setCustomPrompt(chip)
                    runPrompt(chip)
                  }}
                  className={s.quickChip}>
                  {chip}
                </button>
              ))}
            </div>
          </form>

          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>{t("当前分流：")}{activePromptLabel ?? scenario.prompt}</h3>
            <button
              type='button'
              onClick={() => setRunId(r => r + 1)}
              className={`${s.actionBtn} ${s.actionBtnSecondary}`}
              style={{ padding: '5px 11px', fontSize: 11.5 }}>{t("↻ 重放流程")}</button>
          </div>

          <div className={s.topologyCard}>
            <svg key={`${scenarioId}-${runId}`} viewBox='0 0 540 124' className={s.topologySvg} role='img' aria-label={t("防幻觉问答分流示意图")}>
              <path d='M118 62 L162 62' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
              <path
                d='M282 62 L326 62'
                stroke={isPrivacy ? '#a8442e' : '#2f6f55'}
                strokeWidth='2'
                strokeDasharray={isPrivacy ? '3 4' : '5 5'}
                fill='none'
                className={isPrivacy ? '' : s.signalPath}
              />
              <path
                d='M442 62 L462 62'
                stroke={isPrivacy ? '#d6ccb7' : '#2f6f55'}
                strokeWidth='2'
                fill='none'
                className={isPrivacy ? '' : s.signalPath}
              />

              <circle r='4.2' fill={isPrivacy ? '#a8442e' : '#2f6f55'}>
                <animateMotion
                  dur='1.8s'
                  repeatCount='indefinite'
                  path={isPrivacy ? 'M118 62 L222 62' : 'M118 62 L462 62'}
                />
              </circle>

              <g transform='translate(12, 26)'>
                <rect width='106' height='72' rx='10' fill='#ffffff' stroke='#e3dac7' />
                <text x='53' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10.5' fontWeight='700'>{t("群聊提问")}</text>
                <text x='53' y='48' textAnchor='middle' fill='#645e50' fontSize='8.5'>{t("意图识别与分流")}</text>
              </g>

              <g transform='translate(162, 22)'>
                <rect
                  width='120'
                  height='80'
                  rx='11'
                  fill={isPrivacy ? '#fff9f7' : '#f6fbf8'}
                  stroke={isPrivacy ? '#a8442e' : '#2f6f55'}
                  strokeWidth='1.6'
                />
                <circle
                  cx='108'
                  cy='14'
                  r='5.5'
                  fill='none'
                  stroke={isPrivacy ? '#a8442e' : '#2f6f55'}
                  strokeWidth='1.2'
                  className={s.svgPulseRing}
                />
                <circle cx='108' cy='14' r='3' fill={isPrivacy ? '#a8442e' : '#2f6f55'} />
                <text x='60' y='30' textAnchor='middle' fill={isPrivacy ? '#a8442e' : '#2f6f55'} fontSize='10.5' fontWeight='700'>
                  {isPrivacy ? t("🛡 护栏直接拦截") : t("🛡 安全护栏通过")}
                </text>
                <text x='60' y='48' textAnchor='middle' fill='#645e50' fontSize='8.5'>
                  {isPrivacy ? t("拒查敏感隐私表") : isMvp ? t("防漏查强兜底") : t("命中赛程快速通道")}
                </text>
                <text x='60' y='64' textAnchor='middle' fill='#9b9482' fontSize='8'>
                  {isPrivacy ? t("0 次数据库穿透") : t("只读白名单校验")}
                </text>
              </g>

              <g transform='translate(326, 26)' opacity={isPrivacy ? 0.35 : 1}>
                <rect width='116' height='72' rx='10' fill='#ffffff' stroke={isPrivacy ? '#e3dac7' : 'rgba(47,111,85,0.45)'} />
                <text x='58' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10.5' fontWeight='700'>
                  {isMvp ? t("查证 + 卡片出图") : t("直查权威库")}
                </text>
                <text x='58' y='48' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>
                  {isMvp ? t("生成高清战报卡") : 'MySQL / PG / SQLite'}
                </text>
              </g>

              <g transform='translate(462, 26)' opacity={isPrivacy ? 0.35 : 1}>
                <rect width='66' height='72' rx='10' fill='#fcfaf5' stroke='#e3dac7' />
                <text x='33' y='34' textAnchor='middle' fill='#2e2b24' fontSize='10' fontWeight='700'>{t("推送")}</text>
                <text x='33' y='50' textAnchor='middle' fill='#a8442e' fontSize='8.5'>{t("群聊回复")}</text>
              </g>
            </svg>
          </div>

          <div className={s.stepList}>
            {scenario.steps.map((step, i) => {
              const reached = i <= activeStep
              const rowClass = !reached
                ? s.stepRow
                : step.blocked
                  ? `${s.stepRow} ${s.stepRowBlocked}`
                  : `${s.stepRow} ${s.stepRowActive}`
              return (
                <div
                  key={step.title}
                  className={rowClass}
                  style={{
                    opacity: reached ? 1 : 0.38,
                    transform: reached ? 'translateX(0)' : 'translateX(-6px)'
                  }}>
                  <span className={s.stepNum}>0{i + 1}</span>
                  <span>{step.title}</span>
                  <span className={step.blocked ? s.stepBadgeWarn : s.stepBadgeOk}>{step.status}</span>
                </div>
              )
            })}
          </div>

          <div className={isMvp ? s.miniMatchCard : s.previewBox}>
            {isMvp ? (
              <>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: '0.14em', color: '#e49480' }}>
                    {scenario.replyTitle}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>
                    {scenario.replyText}
                  </div>
                </div>
                <span className={s.stepBadgeOk} style={{ background: 'rgba(94,194,150,0.2)', color: '#82e3b7' }}>{t("卡片已推送")}</span>
              </>
            ) : (
              <>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: isPrivacy ? 'var(--red)' : 'var(--jade)', marginBottom: 4 }}>
                  {scenario.replyTitle}
                </div>
                <div style={{ color: 'var(--ink)' }}>{scenario.replyText}</div>
              </>
            )}
          </div>
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("响应耗时实时仪表")}</span>
              <span className={s.inspectorTag}>{scenario.latencyMs}ms</span>
            </div>
            <div className={s.dualBarCompare} style={{ marginBottom: 14 }}>
              <div className={s.dualBarRow}>
                <span>{t("常规多轮推理")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{ width: '92%', background: 'linear-gradient(90deg, #c76b54, var(--red))' }}
                  />
                </div>
                <strong style={{ color: 'var(--red)' }}>~2.2s</strong>
              </div>
              <div className={s.dualBarRow}>
                <span>{t("当前策略耗时")}</span>
                <div className={s.contextMeterTrack}>
                  <div
                    className={s.contextMeterFill}
                    style={{
                      width: `${Math.max(8, Math.min(85, Math.round((scenario.latencyMs / 2200) * 100)))}%`,
                      background: 'linear-gradient(90deg, var(--jade), #5ec296)'
                    }}
                  />
                </div>
                <strong style={{ color: 'var(--jade)' }}>{(scenario.latencyMs / 1000).toFixed(2)}s</strong>
              </div>
            </div>
            <div className={s.stepList}>
              {scenario.why.map(line => (
                <div key={line} className={s.stepRow} style={{ gridTemplateColumns: '16px 1fr' }}>
                  <span style={{ color: 'var(--jade)', fontWeight: 700 }}>•</span>
                  <span style={{ lineHeight: 1.7 }}>{line}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("落地业务收益")}</span>
              <span className={s.inspectorTag}>{t("3 类数据库兼容")}</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--jade)', marginBottom: 6 }}>
              {scenario.gain}
            </p>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.75, color: 'var(--soft)' }}>{t("配套多轮上下文回归测试集与每日费用预警，保障客户群聊内长期零运维稳健运行。")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function RepairAndAiopsSandbox() {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const DOC_CHUNKS = localize(raw_DOC_CHUNKS)
  const AIOPS_INCIDENTS = localize(raw_AIOPS_INCIDENTS)

  const [subMode, setSubMode] = useState<RepairSubMode>('json')
  const [brokenIdx, setBrokenIdx] = useState<number | null>(3)
  const [lastRepairedIdx, setLastRepairedIdx] = useState<number | null>(null)
  const [incidentId, setIncidentId] = useState<IncidentId>('db')
  const [alertStep, setAlertStep] = useState(3)

  useEffect(() => {
    if (subMode !== 'aiops' || alertStep >= 3) return
    const timer = window.setTimeout(() => setAlertStep(prev => prev + 1), 520)
    return () => window.clearTimeout(timer)
  }, [subMode, alertStep])

  const brokenChunk = brokenIdx !== null ? DOC_CHUNKS[brokenIdx] : null
  const savedPercent = brokenChunk ? 100 - brokenChunk.weight : 100
  const progress = brokenChunk ? savedPercent : 100
  const incident = AIOPS_INCIDENTS[incidentId]

  const simulateBreak = (idx: number) => {
    setBrokenIdx(idx)
    setLastRepairedIdx(null)
  }

  const repairBroken = () => {
    if (brokenIdx === null) return
    setLastRepairedIdx(brokenIdx)
    setBrokenIdx(null)
  }

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label={t("商业增效模式切换")}>
          <button
            type='button'
            role='tab'
            aria-selected={subMode === 'json'}
            onClick={() => setSubMode('json')}
            className={`${s.segBtn} ${subMode === 'json' ? s.segBtnActive : ''}`}>{t("长文生成断点修复")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={subMode === 'aiops'}
            onClick={() => {
              setSubMode('aiops')
              setAlertStep(0)
            }}
            className={`${s.segBtn} ${subMode === 'aiops' ? s.segBtnActive : ''}`}>{t("线上故障智能排障")}</button>
        </div>

        <span className={`${s.kpiBadge} ${subMode === 'json' && brokenChunk ? s.kpiBadgeWarn : ''}`}>
          {subMode === 'json'
            ? brokenChunk
              ? `${t("点击任意块模拟断网 · 已保留 ")}${savedPercent}${t("% 内容待补齐")}`
              : t("✓ 已局部补齐发布 · 其余块零损耗锁存")
            : `${t("✓ 排查耗时从 ")}${incident.manualMin}${t("m 压至 ")}${incident.aiMin}m`}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          {subMode === 'json' ? (
            <>
              <div className={s.labPaneHeader}>
                <h3 className={s.labPaneTitle}>{t("点选任意分块制造断点 · 体验“哪段断修哪段”")}</h3>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 700, color: brokenChunk ? 'var(--red)' : 'var(--jade)' }}>
                  {progress}%
                </span>
              </div>

              <div className={s.progressTrack}>
                <div className={s.progressFill} style={{ width: `${progress}%` }} />
              </div>

              <div className={s.docBlocksGrid}>
                {DOC_CHUNKS.map(b => {
                  const isBroken = brokenIdx === b.id
                  const justRepaired = lastRepairedIdx === b.id && brokenIdx === null
                  return (
                    <button
                      key={b.title}
                      type='button'
                      onClick={() => simulateBreak(b.id)}
                      className={`${s.docBlock} ${s.docBlockBtn} ${
                        isBroken ? s.docBlockWarn : justRepaired ? s.docBlockScanning : ''
                      }`}>
                      <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{b.title}</div>
                      <div style={{ fontSize: 10, color: 'var(--faint)', fontFamily: 'var(--mono)', marginTop: 2 }}>{locale === "en" ? b.weight + "% of document" : "占全文 " + b.weight + "%"}
                      </div>
                      <div style={{ fontSize: 11, color: isBroken ? 'var(--red)' : 'var(--jade)', marginTop: 4 }}>
                        {isBroken ? t("⚠ 中断于此") : justRepaired ? t("✓ 已定向修复") : t("🔒 已锁存保留")}
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className={s.previewBox}>
                <strong style={{ color: 'var(--ink)' }}>{t("实时算力节省测算：")}</strong>
                {brokenChunk
                  ? `${t("当前仅「")}${brokenChunk.title}${t("」中断（占全文 ")}${brokenChunk.weight}${t("%），定向修复可保留其余 ")}${savedPercent}${t("% 已生成成果，直接省下 ")}${savedPercent}${t("% 重生成算力与等待时间。")}`
                  : t("4 个分块全部锁存完整，可直接无缝发布！你也可以点击上方任意一块再次模拟断点。")}
              </div>

              <div className={s.labControls}>
                <button
                  type='button'
                  onClick={repairBroken}
                  disabled={!brokenChunk}
                  className={`${s.actionBtn} ${!brokenChunk ? s.actionBtnJade : ''}`}>
                  {brokenChunk
                    ? `${t("⚡ 仅针对「")}${brokenChunk.title}${t("」发起定向修复")}`
                    : t("✓ 已无感合并，可立即发布")}
                </button>
                {!brokenChunk && (
                  <button
                    type='button'
                    onClick={() => simulateBreak(3)}
                    className={`${s.actionBtn} ${s.actionBtnSecondary}`}>{t("重置为第 4 块中断")}</button>
                )}
              </div>
            </>
          ) : (
            <>
              <div className={s.labPaneHeader}>
                <h3 className={s.labPaneTitle}>{t("切换真实线上故障场景，看 AI 分钟级定位根因")}</h3>
                <button
                  type='button'
                  onClick={() => setAlertStep(0)}
                  className={`${s.actionBtn} ${s.actionBtnSecondary}`}
                  style={{ padding: '5px 11px', fontSize: 11.5 }}>{t("⚡ 重放告警流入")}</button>
              </div>

              <div className={s.quickChipRow}>
                {(Object.keys(AIOPS_INCIDENTS) as IncidentId[]).map(key => (
                  <button
                    key={key}
                    type='button'
                    onClick={() => {
                      setIncidentId(key)
                      setAlertStep(0)
                    }}
                    className={`${s.quickChip} ${incidentId === key ? s.radarChipActive : ''}`}>
                    {AIOPS_INCIDENTS[key].label}
                  </button>
                ))}
              </div>

              <div className={s.topologyCard}>
                <svg viewBox='0 0 540 105' className={s.topologySvg} role='img' aria-label={t("线上告警智能排障流程图")}>
                  <path d='M125 52 L145 52 M260 52 L280 52 M395 52 L415 52' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                  <circle r='4.2' fill='#a8442e'>
                    <animateMotion dur='2s' repeatCount='indefinite' path='M125 52 L415 52' />
                  </circle>
                  {[
                    { x: 10, label: t("01 告警去重"), sub: t("防风暴合并") },
                    { x: 145, label: t("02 日志脱敏"), sub: t("自动遮蔽密钥") },
                    { x: 280, label: t("03 AI 查根因"), sub: t("比对历史故障") },
                    { x: 415, label: t("04 简报触达"), sub: t("附修复建议") }
                  ].map((node, idx) => (
                    <g key={node.label} transform={`translate(${node.x}, 20)`}>
                      <rect width='115' height='64' rx='10' fill='#ffffff' />
                      <g opacity={idx <= alertStep ? 1 : 0.42}>
                        <rect
                          width='115'
                          height='64'
                          rx='10'
                          fill={idx === alertStep ? '#f6fbf8' : '#ffffff'}
                          stroke={idx <= alertStep ? '#2f6f55' : '#e3dac7'}
                          strokeWidth={idx === alertStep ? '1.6' : '1'}
                        />
                        {idx === alertStep && (
                          <>
                            <circle cx='102' cy='12' r='5' fill='none' stroke='#2f6f55' strokeWidth='1.1' className={s.svgPulseRing} />
                            <circle cx='102' cy='12' r='2.6' fill='#2f6f55' />
                          </>
                        )}
                        <text x='57' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10' fontWeight='700'>{node.label}</text>
                        <text x='57' y='47' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>{node.sub}</text>
                      </g>
                    </g>
                  ))}
                </svg>
              </div>

              <div className={s.previewBox}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--red)', marginBottom: 4 }}>{t("AI 根因诊断简报 · ")}{incident.label}
                </div>
                <div style={{ color: 'var(--ink)', marginBottom: 4 }}>{incident.rootCause}</div>
                <div style={{ color: 'var(--jade)', fontWeight: 500 }}>{incident.fixHint}</div>
              </div>
            </>
          )}
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{subMode === 'json' ? t("对比传统整篇重写") : t("MTTR 排障耗时对比")}</span>
              <span className={s.inspectorTag}>{subMode === 'json' ? t("体验与付费留存") : t("AIOps 实践")}</span>
            </div>
            {subMode === 'aiops' && (
              <div className={s.mttrBox} style={{ marginBottom: 12 }}>
                <div className={s.dualBarCompare}>
                  <div className={s.dualBarRow}>
                    <span>{t("人工翻日志")}</span>
                    <div className={s.contextMeterTrack}>
                      <div
                        className={s.contextMeterFill}
                        style={{ width: '100%', background: 'linear-gradient(90deg, #c76b54, var(--red))' }}
                      />
                    </div>
                    <strong style={{ color: 'var(--red)' }}>{incident.manualMin} min</strong>
                  </div>
                  <div className={s.dualBarRow}>
                    <span>{t("AI 辅助定位")}</span>
                    <div className={s.contextMeterTrack}>
                      <div
                        className={s.contextMeterFill}
                        style={{
                          width: `${Math.max(10, Math.round((incident.aiMin / incident.manualMin) * 100))}%`,
                          background: 'linear-gradient(90deg, var(--jade), #5ec296)'
                        }}
                      />
                    </div>
                    <strong style={{ color: 'var(--jade)' }}>{incident.aiMin} min</strong>
                  </div>
                </div>
              </div>
            )}
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.85, color: 'var(--soft)' }}>
              {subMode === 'json'
                ? t("传统 AI 写作生成末尾出错时往往要全部重来，让用户白等半分钟并浪费额度。通过流式分块锁存与局部修补，已写完内容零损耗保留，大幅提升 SaaS 付费用户的完成率与留存。")
                : t("面对多端跨境业务的线上突发告警，将原本耗时半小时的“人工翻日志”自动化为“AI 提前汇总根因与修复方向”，让开发直接聚焦代码修复与线上验证。")}
            </p>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{t("商业级工程保障")}</span>
              <span className={s.inspectorTag}>{t("已验证上线")}</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>
              {subMode === 'json'
                ? t("支持生成过程中实时计算进度与渐进预览，无缝衔接创作者编辑与发布流程。")
                : t("支持接入多种大模型接口，并已将核心日志诊断引擎整理沉淀为独立开源项目。")}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AgentLab({ stats }: { stats: GithubStats }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const LAB_TABS = localize(raw_LAB_TABS)

  const [activeTab, setActiveTab] = useState<LabTabId>('mcp')
  const activeIndex = LAB_TABS.findIndex(t => t.id === activeTab)

  return (
    <section id='agent-lab' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            01 · AI AGENT IN PRACTICE
          </span>
          <h2 className={s.sectionTitle}>{t("AI 工程实战能力展示 · 点一点看懂核心思路")}</h2>
          <p className={s.sectionSub}>{t("不堆砌晦涩代码与空泛术语。以下 4 个交互沙箱提炼自真实上线项目与高星开源架构，你可以亲自拖动滑块、输入提问、点选断点，直观感受「跨设备协作、防跑偏、防幻觉、降成本」的工程落地。")}</p>
        </div>
      </Reveal>

      <Reveal variant='up' delay={90}>
        <div className={s.labShell}>
          <div className={s.labHeaderBar}>
            <div
              className={s.labTabs}
              style={{ '--tab-index': activeIndex } as CSSProperties}
              role='tablist'
              aria-label={t("AI 工程实战切换")}>
              <span className={s.labTabPill} aria-hidden='true' />
              {LAB_TABS.map(tab => (
                <button
                  key={tab.id}
                  type='button'
                  role='tab'
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${s.labTab} ${activeTab === tab.id ? s.labTabActive : ''}`}>
                  <span className={s.labTabIndex}>{tab.index}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div key={activeTab}>
            {activeTab === 'mcp' && <McpSandbox stats={stats} />}
            {activeTab === 'qa' && <QaSandbox />}
            {activeTab === 'esports' && <EsportsSandbox />}
            {activeTab === 'repair' && <RepairAndAiopsSandbox />}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
