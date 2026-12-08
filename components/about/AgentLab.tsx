import { useEffect, useState, type CSSProperties } from 'react'
import s from '@/styles/about.module.css'

type LabTabId = 'mcp' | 'qa' | 'esports' | 'repair'
type McpStrategy = 'unified' | 'legacy'
type McpDepth = '快速执行' | '先规划再改' | '长周期目标'
type EsportsQueryId = 'schedule' | 'privacy' | 'mvp'
type RepairSubMode = 'json' | 'aiops'

interface LabTab {
  id: LabTabId
  index: string
  label: string
}

const LAB_TABS: LabTab[] = [
  { id: 'mcp', index: '01', label: '跨设备 AI 协同' },
  { id: 'qa', index: '02', label: '人机锁定自动测试' },
  { id: 'esports', index: '03', label: '防幻觉数据问答' },
  { id: 'repair', index: '04', label: '断点修复与排障' }
]

const ESPORTS_SCENARIOS: Record<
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
  }
> = {
  schedule: {
    prompt: '“今晚谁打总决赛？几点开始？”',
    badge: '极速直查 · 约 0.3s 响应',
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
    steps: [
      { title: '安全护栏 · 实时识别敏感隐私与未公开范围请求', status: '规则触发', blocked: true },
      { title: '权限隔离 · 阻断下游数据访问，保护内部库表结构不外泄', status: '直接拦截', blocked: true },
      { title: '礼貌拒答 · 清晰告知边界，既安全又不影响群聊体验', status: '合规安全' }
    ],
    why: [
      '企业应用接入 AI 最担心“套话”泄密或越权改库。',
      '所有敏感意图在进库前即被拦下，业务工具严格限制在只读白名单和脱敏字段。'
    ],
    gain: '严格只读 + 字段脱敏，守住数据安全底线',
    replyTitle: '安全护栏拦截预览 · ZERO DB ACCESS',
    replyText: '抱歉，选手个人联系方式与未公开内部数据受隐私规则保护，仅支持查询公开赛事战绩与赛程。'
  },
  mvp: {
    prompt: '“上场决赛 MVP 是谁，顺便发张战报图到群里”',
    badge: '查证 + 自动出图 · 约 1.4s',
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

function McpSandbox() {
  const [strategy, setStrategy] = useState<McpStrategy>('unified')
  const [depth, setDepth] = useState<McpDepth>('长周期目标')
  const [pulseKey, setPulseKey] = useState(0)

  const depthText: Record<McpDepth, string> = {
    快速执行: '适合明确的局部改动，直接读改代码并自动执行验证，简单轻巧。',
    先规划再改: 'AI 先梳理影响范围和修改清单，确认后再分步动手，稳妥可控。',
    长周期目标: '阶段进度与决策自动保存到项目本地；哪怕换电脑或换个 AI 助手，也能接着往下做。'
  }

  const switchStrategy = (next: McpStrategy) => {
    setStrategy(next)
    setPulseKey(k => k + 1)
  }

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label='架构对比切换'>
          <button
            type='button'
            role='tab'
            aria-selected={strategy === 'unified'}
            onClick={() => switchStrategy('unified')}
            className={`${s.segBtn} ${strategy === 'unified' ? s.segBtnActive : ''}`}>
            我的方案：统一网关 + 按需加载
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={strategy === 'legacy'}
            onClick={() => switchStrategy('legacy')}
            className={`${s.segBtn} ${strategy === 'legacy' ? s.segBtnActive : ''}`}>
            传统痛点：每台设备重复配置
          </button>
        </div>

        <span className={`${s.kpiBadge} ${strategy === 'legacy' ? s.kpiBadgeWarn : ''}`}>
          {strategy === 'unified' ? '✓ 对话上下文开销直降 ~78%' : '⚠ 多端钥匙分散 · 列表冗长耗费配额'}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>
              {strategy === 'unified'
                ? '一次接入，让 AI 安全调度多台电脑与工具'
                : '传统模式：跨设备与多工具管理陷入“配置地狱”'}
            </h3>
            <div className={s.segmented}>
              {(['快速执行', '先规划再改', '长周期目标'] as const).map(d => (
                <button
                  key={d}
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
            {strategy === 'unified' ? (
              <svg key={`unified-${pulseKey}`} viewBox='0 0 540 230' className={s.topologySvg} role='img' aria-label='统一 AI 工具网关动画示意'>
                <path d='M132 54 C180 54, 188 115, 224 115' stroke='#c76b54' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M132 115 L224 115' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M132 176 C180 176, 188 115, 224 115' stroke='#b7792b' strokeWidth='2' fill='none' className={s.signalPath} />

                <path d='M328 115 C364 115, 370 48, 406 48' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M328 115 L406 115' stroke='#c76b54' strokeWidth='2' fill='none' className={s.signalPath} />
                <path d='M328 115 C364 115, 370 182, 406 182' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />

                <circle r='4.5' fill='#a8442e'>
                  <animateMotion dur='1.8s' repeatCount='indefinite' path='M132 54 C180 54, 188 115, 224 115' />
                </circle>
                <circle r='4.5' fill='#2f6f55'>
                  <animateMotion dur='1.6s' repeatCount='indefinite' path='M328 115 C364 115, 370 48, 406 48' />
                </circle>
                <circle r='4.5' fill='#a8442e'>
                  <animateMotion dur='2s' repeatCount='indefinite' path='M328 115 L406 115' />
                </circle>

                {[
                  { y: 31, title: 'Claude / Codex', sub: '日常主力客户端' },
                  { y: 92, title: 'IDE 编程助手', sub: 'Cursor / Gemini' },
                  { y: 153, title: '网页端大模型', sub: '随时远程安全连接' }
                ].map(item => (
                  <g key={item.title} transform={`translate(12, ${item.y})`}>
                    <rect width='120' height='46' rx='10' fill='#ffffff' stroke='#e3dac7' />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#7c7565' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}

                <g transform='translate(224, 58)'>
                  <rect width='104' height='114' rx='14' fill='#ffffff' stroke='#a8442e' strokeWidth='1.8' />
                  <circle cx='52' cy='22' r='4.5' fill='#2f6f55' />
                  <text x='52' y='46' textAnchor='middle' fill='#2e2b24' fontSize='11.5' fontWeight='700'>统一安全网关</text>
                  <text x='52' y='64' textAnchor='middle' fill='#a8442e' fontSize='9.5'>按需懒加载工具</text>
                  <text x='52' y='83' textAnchor='middle' fill='#645e50' fontSize='9'>模式：{depth}</text>
                  <text x='52' y='99' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>自动备份 · 一键还原</text>
                </g>

                {[
                  { y: 25, title: 'Mac / 桌面主机', sub: '本地读写与构建' },
                  { y: 92, title: 'Linux 云服务器', sub: '看日志 · 维护服务' },
                  { y: 159, title: '外部插件聚合', sub: '统一收口 7 类工具' }
                ].map(item => (
                  <g key={item.title} transform={`translate(406, ${item.y})`}>
                    <rect width='122' height='46' rx='10' fill='#fcfaf5' stroke='rgba(47,111,85,0.4)' />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#2f6f55' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}
              </svg>
            ) : (
              <svg key={`legacy-${pulseKey}`} viewBox='0 0 540 230' className={s.topologySvg} role='img' aria-label='传统分散配置痛点示意'>
                <path d='M132 54 L406 48 M132 54 L406 115 M132 54 L406 182 M132 115 L406 48 M132 115 L406 182 M132 176 L406 115' stroke='#d49b8d' strokeWidth='1.5' strokeDasharray='4 4' fill='none' />
                {[
                  { y: 31, title: '客户端 A', sub: '单独配一遍钥匙' },
                  { y: 92, title: '客户端 B', sub: '再配一遍全量工具' },
                  { y: 153, title: '客户端 C', sub: '配置冲突易失效' }
                ].map(item => (
                  <g key={item.title} transform={`translate(12, ${item.y})`}>
                    <rect width='120' height='46' rx='10' fill='#fff9f7' stroke='rgba(168,68,46,0.35)' />
                    <text x='12' y='20' fill='#2e2b24' fontSize='11' fontWeight='600'>{item.title}</text>
                    <text x='12' y='35' fill='#a8442e' fontSize='9.5'>{item.sub}</text>
                  </g>
                ))}
                <g transform='translate(205, 84)'>
                  <rect width='130' height='60' rx='12' fill='#fff9f7' stroke='#a8442e' strokeDasharray='4 3' />
                  <text x='65' y='27' textAnchor='middle' fill='#a8442e' fontSize='11' fontWeight='600'>大量工具塞满上下文</text>
                  <text x='65' y='45' textAnchor='middle' fill='#7c7565' fontSize='9.5'>跨设备无法协同记忆</text>
                </g>
                {[
                  { y: 25, title: '主机 A', sub: '上下文不同步' },
                  { y: 92, title: '主机 B', sub: '密钥散落难管理' },
                  { y: 159, title: '外部工具', sub: '全量加载拖慢模型' }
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

          <div className={s.previewBox}>
            <strong style={{ color: 'var(--ink)' }}>当前执行深度 · {depth}：</strong>
            {depthText[depth]}
          </div>
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>为什么这样设计？</span>
              <span className={s.inspectorTag}>Coding Tools MCP</span>
            </div>
            <div className={s.stepList}>
              <div className={`${s.stepRow} ${s.stepRowActive}`}>
                <span className={s.stepNum}>01</span>
                <span>把常用能力置顶直出，冷门工具按需检索再调用，节省大量模型配额</span>
                <span className={s.stepBadgeOk}>省钱提速</span>
              </div>
              <div className={`${s.stepRow} ${s.stepRowActive}`}>
                <span className={s.stepNum}>02</span>
                <span>扫描本机 7 类 AI 客户端配置并自动备份接管，改坏随时一键还原</span>
                <span className={s.stepBadgeOk}>零风险迁移</span>
              </div>
              <div className={`${s.stepRow} ${s.stepRowActive}`}>
                <span className={s.stepNum}>03</span>
                <span>阶段进度存在项目本地，随时切换电脑或更换模型继续开发</span>
                <span className={s.stepBadgeOk}>记忆不断档</span>
              </div>
            </div>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>真实开源成绩</span>
              <span className={s.inspectorTag}>191 Commits · 38★</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>
              已支持 macOS / Windows / Linux 无头服务器一键部署，并与主流桌面端及网页端 AI 打通授权校验与高风险操作人工确认。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function QaSandbox() {
  const [platform, setPlatform] = useState<'web' | 'ios'>('web')
  const [tampered, setTampered] = useState(false)
  const [approvedSig, setApprovedSig] = useState('WEB · A4F9-C281')

  const currentSig = `${platform === 'web' ? 'WEB' : 'IOS'} · ${tampered ? '9C42-B810' : 'A4F9-C281'}`
  const isApproved = approvedSig === currentSig

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label='测试平台选择'>
          <button
            type='button'
            role='tab'
            aria-selected={platform === 'web'}
            onClick={() => setPlatform('web')}
            className={`${s.segBtn} ${platform === 'web' ? s.segBtnActive : ''}`}>
            网页端真实浏览器
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={platform === 'ios'}
            onClick={() => setPlatform('ios')}
            className={`${s.segBtn} ${platform === 'ios' ? s.segBtnActive : ''}`}>
            iOS 手机模拟器
          </button>
        </div>

        <span className={`${s.kpiBadge} ${!isApproved ? s.kpiBadgeWarn : ''}`}>
          {isApproved ? '✓ 人工已锁定放行 · 可回放并出截图报告' : '⚠ 方案或平台已变动 · 自动拦截未授权操作'}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>三步走：先人把关锁死方案，再交由确定性引擎跑通</h3>
          </div>

          {/* 动态流程图示意 */}
          <div className={s.topologyCard}>
            <svg viewBox='0 0 540 120' className={s.topologySvg} role='img' aria-label='QA-Agent 审批与执行流程图'>
              <path d='M154 60 L204 60' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
              <path
                d='M336 60 L386 60'
                stroke={isApproved ? '#2f6f55' : '#a8442e'}
                strokeWidth='2'
                strokeDasharray={isApproved ? '5 5' : '3 4'}
                fill='none'
                className={isApproved ? s.signalPath : ''}
              />
              <circle r='4' fill='#2f6f55'>
                <animateMotion dur='1.5s' repeatCount='indefinite' path='M154 60 L204 60' />
              </circle>
              {isApproved && (
                <circle r='4' fill='#2f6f55'>
                  <animateMotion dur='1.5s' repeatCount='indefinite' path='M336 60 L386 60' />
                </circle>
              )}

              <g transform='translate(14, 24)'>
                <rect width='140' height='72' rx='11' fill='#ffffff' stroke='#e3dac7' />
                <text x='14' y='28' fill='#2e2b24' fontSize='11' fontWeight='700'>01 · AI 生成计划</text>
                <text x='14' y='46' fill='#645e50' fontSize='9.5'>读懂需求梳理步骤</text>
                <text x='14' y='60' fill='#2f6f55' fontSize='8.5'>目标：{platform === 'web' ? '浏览器端' : 'iOS 模拟器'}</text>
              </g>

              <g transform='translate(204, 20)'>
                <rect
                  width='132'
                  height='80'
                  rx='12'
                  fill={isApproved ? '#f6fbf8' : '#fff9f7'}
                  stroke={isApproved ? '#2f6f55' : '#a8442e'}
                  strokeWidth='1.8'
                />
                <text x='66' y='28' textAnchor='middle' fill={isApproved ? '#2f6f55' : '#a8442e'} fontSize='11.5' fontWeight='700'>
                  {isApproved ? '🔒 人工锁已放行' : '⚠ 契约变化阻断'}
                </text>
                <text x='66' y='48' textAnchor='middle' fill='#645e50' fontSize='9'>
                  {isApproved ? '指纹与审批完全一致' : '禁止执行未授权变更'}
                </text>
                <text x='66' y='64' textAnchor='middle' fill='#9b9482' fontSize='8' fontFamily='monospace'>
                  {currentSig}
                </text>
              </g>

              <g transform='translate(386, 24)' opacity={isApproved ? 1 : 0.45}>
                <rect width='140' height='72' rx='11' fill='#ffffff' stroke={isApproved ? 'rgba(47,111,85,0.45)' : '#e3dac7'} />
                <text x='14' y='28' fill='#2e2b24' fontSize='11' fontWeight='700'>03 · 稳定回放取证</text>
                <text x='14' y='46' fill='#645e50' fontSize='9.5'>自动截图生成报告</text>
                <text x='14' y='60' fill={isApproved ? '#2f6f55' : '#a8442e'} fontSize='8.5'>
                  {isApproved ? '下次零 AI 费用复测' : '已安全暂停'}
                </text>
              </g>
            </svg>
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
                {isApproved ? '契约指纹校验通过：允许执行真实界面测试' : '检测到方案被改动：原有授权自动失效并拦截执行'}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--soft)', marginTop: 2, fontFamily: 'var(--mono)' }}>
                已批指纹：{approvedSig} ｜ 当前：{currentSig}
              </div>
            </div>
          </div>

          <div className={s.labControls}>
            <button
              type='button'
              onClick={() => setTampered(v => !v)}
              className={`${s.actionBtn} ${tampered ? s.actionBtnSecondary : ''}`}>
              {tampered ? '↩ 还原为原定测试预期' : '⚡ 模拟中途篡改测试预期'}
            </button>
            {!isApproved && (
              <button
                type='button'
                onClick={() => setApprovedSig(currentSig)}
                className={`${s.actionBtn} ${s.actionBtnJade}`}>
                ✓ 模拟人工重新确认并放行
              </button>
            )}
          </div>
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>解决什么核心痛点？</span>
              <span className={s.inspectorTag}>QA-Agent</span>
            </div>
            <div className={s.stepList}>
              <div className={s.stepRow} style={{ gridTemplateColumns: '16px 1fr' }}>
                <span style={{ color: 'var(--jade)', fontWeight: 700 }}>•</span>
                <span style={{ lineHeight: 1.7 }}>
                  <strong>不让 AI 瞎点误操作：</strong>计划与执行分离，方案或平台只要微调就强制重审。
                </span>
              </div>
              <div className={s.stepRow} style={{ gridTemplateColumns: '16px 1fr' }}>
                <span style={{ color: 'var(--jade)', fontWeight: 700 }}>•</span>
                <span style={{ lineHeight: 1.7 }}>
                  <strong>复测不再烧模型费用：</strong>跑通的定位直接固化为脚本，后续发版零 AI 费用秒级回归。
                </span>
              </div>
            </div>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>可交付产出物</span>
              <span className={s.inspectorTag}>71 Commits · v4.0.1</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>
              每次执行自动保留完整截图与操作证据链，支持发布前一键生成“可上线 / 阻断原因”质量验收报告。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function EsportsSandbox() {
  const [scenarioId, setScenarioId] = useState<EsportsQueryId>('schedule')
  const [activeStep, setActiveStep] = useState(0)
  const scenario = ESPORTS_SCENARIOS[scenarioId]

  useEffect(() => {
    setActiveStep(0)
    const timer = window.setInterval(() => {
      setActiveStep(prev => (prev < scenario.steps.length - 1 ? prev + 1 : prev))
    }, 500)
    return () => window.clearInterval(timer)
  }, [scenarioId, scenario.steps.length])

  const isPrivacy = scenarioId === 'privacy'
  const isMvp = scenarioId === 'mvp'

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label='群聊提问场景切换'>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'schedule'}
            onClick={() => setScenarioId('schedule')}
            className={`${s.segBtn} ${scenarioId === 'schedule' ? s.segBtnActive : ''}`}>
            A · 高频赛程秒答
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'privacy'}
            onClick={() => setScenarioId('privacy')}
            className={`${s.segBtn} ${scenarioId === 'privacy' ? s.segBtnActive : ''}`}>
            B · 越权隐私拦截
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={scenarioId === 'mvp'}
            onClick={() => setScenarioId('mvp')}
            className={`${s.segBtn} ${scenarioId === 'mvp' ? s.segBtnActive : ''}`}>
            C · 查证出战报图
          </button>
        </div>

        <span className={`${s.kpiBadge} ${scenario.blockedBadge ? s.kpiBadgeWarn : ''}`}>
          {scenario.badge}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          <div className={s.labPaneHeader}>
            <h3 className={s.labPaneTitle}>群友提问：{scenario.prompt}</h3>
            <button
              type='button'
              onClick={() => setActiveStep(0)}
              className={`${s.actionBtn} ${s.actionBtnSecondary}`}
              style={{ padding: '5px 11px', fontSize: 11.5 }}>
              ↻ 重放流程
            </button>
          </div>

          {/* 场景路由动态示意图 */}
          <div className={s.topologyCard}>
            <svg key={scenarioId} viewBox='0 0 540 124' className={s.topologySvg} role='img' aria-label='防幻觉问答分流示意图'>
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

              <circle r='4' fill={isPrivacy ? '#a8442e' : '#2f6f55'}>
                <animateMotion
                  dur='1.8s'
                  repeatCount='indefinite'
                  path={isPrivacy ? 'M118 62 L222 62' : 'M118 62 L462 62'}
                />
              </circle>

              <g transform='translate(12, 26)'>
                <rect width='106' height='72' rx='10' fill='#ffffff' stroke='#e3dac7' />
                <text x='53' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10.5' fontWeight='700'>群聊提问</text>
                <text x='53' y='48' textAnchor='middle' fill='#645e50' fontSize='8.5'>意图识别与分流</text>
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
                <text x='60' y='30' textAnchor='middle' fill={isPrivacy ? '#a8442e' : '#2f6f55'} fontSize='10.5' fontWeight='700'>
                  {isPrivacy ? '🛡 护栏直接拦截' : '🛡 安全护栏通过'}
                </text>
                <text x='60' y='48' textAnchor='middle' fill='#645e50' fontSize='8.5'>
                  {isPrivacy ? '拒查敏感隐私表' : isMvp ? '防漏查强兜底' : '命中赛程快速通道'}
                </text>
                <text x='60' y='64' textAnchor='middle' fill='#9b9482' fontSize='8'>
                  {isPrivacy ? '0 次数据库穿透' : '只读白名单校验'}
                </text>
              </g>

              <g transform='translate(326, 26)' opacity={isPrivacy ? 0.35 : 1}>
                <rect width='116' height='72' rx='10' fill='#ffffff' stroke={isPrivacy ? '#e3dac7' : 'rgba(47,111,85,0.45)'} />
                <text x='58' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10.5' fontWeight='700'>
                  {isMvp ? '查证 + 卡片出图' : '直查权威库'}
                </text>
                <text x='58' y='48' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>
                  {isMvp ? '生成高清战报卡' : 'MySQL / PG / SQLite'}
                </text>
              </g>

              <g transform='translate(462, 26)' opacity={isPrivacy ? 0.35 : 1}>
                <rect width='66' height='72' rx='10' fill='#fcfaf5' stroke='#e3dac7' />
                <text x='33' y='34' textAnchor='middle' fill='#2e2b24' fontSize='10' fontWeight='700'>推送</text>
                <text x='33' y='50' textAnchor='middle' fill='#a8442e' fontSize='8.5'>群聊回复</text>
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
                <div key={step.title} className={rowClass} style={{ opacity: reached ? 1 : 0.42 }}>
                  <span className={s.stepNum}>0{i + 1}</span>
                  <span>{step.title}</span>
                  <span className={step.blocked ? s.stepBadgeWarn : s.stepBadgeOk}>{step.status}</span>
                </div>
              )
            })}
          </div>

          {/* 3 个场景均提供直观结果预览，无任何空白 */}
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
                <span className={s.stepBadgeOk} style={{ background: 'rgba(94,194,150,0.2)', color: '#82e3b7' }}>
                  卡片已推送
                </span>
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
              <span>为什么这样设计？</span>
              <span className={s.inspectorTag}>商业交付实战</span>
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
              <span>落地业务收益</span>
              <span className={s.inspectorTag}>3 类数据库兼容</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--jade)', marginBottom: 6 }}>
              {scenario.gain}
            </p>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.75, color: 'var(--soft)' }}>
              配套多轮上下文回归测试集与每日费用预警，保障客户群聊内长期零运维稳健运行。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function RepairAndAiopsSandbox() {
  const [subMode, setSubMode] = useState<RepairSubMode>('json')
  const [repaired, setRepaired] = useState(false)
  const [alertStep, setAlertStep] = useState(3)

  useEffect(() => {
    if (subMode !== 'aiops' || alertStep >= 3) return
    const timer = window.setTimeout(() => setAlertStep(prev => prev + 1), 500)
    return () => window.clearTimeout(timer)
  }, [subMode, alertStep])

  const progress = repaired ? 100 : 68

  return (
    <div className={s.labStage}>
      <div className={s.labToolbar}>
        <div className={s.segmented} role='tablist' aria-label='商业增效模式切换'>
          <button
            type='button'
            role='tab'
            aria-selected={subMode === 'json'}
            onClick={() => setSubMode('json')}
            className={`${s.segBtn} ${subMode === 'json' ? s.segBtnActive : ''}`}>
            长文生成断点修复
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={subMode === 'aiops'}
            onClick={() => {
              setSubMode('aiops')
              setAlertStep(0)
            }}
            className={`${s.segBtn} ${subMode === 'aiops' ? s.segBtnActive : ''}`}>
            线上故障智能排障
          </button>
        </div>

        <span className={`${s.kpiBadge} ${subMode === 'json' && !repaired ? s.kpiBadgeWarn : ''}`}>
          {subMode === 'json'
            ? repaired
              ? '✓ 已局部补齐发布 · 省下 ~72% 重生成成本'
              : '断点保留 68% 已生成内容 · 等待局部补全'
            : '✓ 告警触发 → AI 定位根因 → 排查简报直达开发'}
        </span>
      </div>

      <div className={s.labBody}>
        <div className={s.labVisualPane}>
          {subMode === 'json' ? (
            <>
              <div className={s.labPaneHeader}>
                <h3 className={s.labPaneTitle}>分块增量保存 · 哪段断掉只修哪一段</h3>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 700, color: repaired ? 'var(--jade)' : 'var(--red)' }}>
                  {progress}%
                </span>
              </div>

              <div className={s.progressTrack}>
                <div className={s.progressFill} style={{ width: `${progress}%` }} />
              </div>

              <div className={s.docBlocksGrid}>
                {[
                  { title: '01 标题大纲', state: '已锁存保留' },
                  { title: '02 核心正文', state: '已锁存保留' },
                  { title: '03 数据摘要', state: '已锁存保留' }
                ].map(b => (
                  <div key={b.title} className={s.docBlock}>
                    <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{b.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--jade)', marginTop: 4 }}>🔒 {b.state}</div>
                  </div>
                ))}
                <div className={`${s.docBlock} ${repaired ? s.docBlockScanning : s.docBlockWarn}`}>
                  <div style={{ fontWeight: 600, color: 'var(--ink)' }}>04 结尾与标签</div>
                  <div style={{ fontSize: 11, color: repaired ? 'var(--jade)' : 'var(--red)', marginTop: 4 }}>
                    {repaired ? '✓ 已局部修复合并' : '⚠ 中断于此'}
                  </div>
                </div>
              </div>

              <div className={s.previewBox}>
                <strong style={{ color: 'var(--ink)' }}>耗时与开销直观对比：</strong>
                传统方案报错需要 100% 推倒重来；局部修补只补第 4 块缺失内容，既保留前 3 块成果又将修复等待时间压到原来的约 1/4。
              </div>

              <div className={s.labControls}>
                <button
                  type='button'
                  onClick={() => setRepaired(true)}
                  className={`${s.actionBtn} ${repaired ? s.actionBtnJade : ''}`}>
                  {repaired ? '✓ 已无感合并，可立即发布' : '⚡ 仅针对第 4 块发起定向修复'}
                </button>
                {repaired && (
                  <button
                    type='button'
                    onClick={() => setRepaired(false)}
                    className={`${s.actionBtn} ${s.actionBtnSecondary}`}>
                    重置至 68% 断点
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <div className={s.labPaneHeader}>
                <h3 className={s.labPaneTitle}>线上突发告警，分钟级定位根因</h3>
                <button
                  type='button'
                  onClick={() => setAlertStep(0)}
                  className={`${s.actionBtn} ${s.actionBtnSecondary}`}
                  style={{ padding: '5px 11px', fontSize: 11.5 }}>
                  ⚡ 模拟新告警流入
                </button>
              </div>

              <div className={s.topologyCard}>
                <svg viewBox='0 0 540 105' className={s.topologySvg} role='img' aria-label='线上告警智能排障流程图'>
                  <path d='M125 52 L145 52 M260 52 L280 52 M395 52 L415 52' stroke='#2f6f55' strokeWidth='2' fill='none' className={s.signalPath} />
                  <circle r='4' fill='#a8442e'>
                    <animateMotion dur='2s' repeatCount='indefinite' path='M125 52 L415 52' />
                  </circle>
                  {[
                    { x: 10, label: '01 告警去重', sub: '防风暴合并' },
                    { x: 145, label: '02 日志脱敏', sub: '自动遮蔽密钥' },
                    { x: 280, label: '03 AI 查根因', sub: '比对历史故障' },
                    { x: 415, label: '04 简报触达', sub: '附修复建议' }
                  ].map((node, idx) => (
                    <g key={node.label} transform={`translate(${node.x}, 20)`}>
                      <rect width='115' height='64' rx='10' fill='#ffffff' />
                      <g opacity={idx <= alertStep ? 1 : 0.45}>
                        <rect
                          width='115'
                          height='64'
                          rx='10'
                          fill={idx === alertStep ? '#f6fbf8' : '#ffffff'}
                          stroke={idx <= alertStep ? '#2f6f55' : '#e3dac7'}
                          strokeWidth={idx === alertStep ? '1.6' : '1'}
                        />
                        <text x='57' y='30' textAnchor='middle' fill='#2e2b24' fontSize='10' fontWeight='700'>{node.label}</text>
                        <text x='57' y='47' textAnchor='middle' fill='#2f6f55' fontSize='8.5'>{node.sub}</text>
                      </g>
                    </g>
                  ))}
                </svg>
              </div>

              <div className={s.stepList}>
                {[
                  { tag: '去重接入', text: '收到线上报错告警，自动合并同类高频异常，防止消息轰炸' },
                  { tag: '脱敏采样', text: '跨日志拉取完整错误链路，自动遮蔽密码与密钥等敏感信息' },
                  { tag: 'AI 诊断', text: '先比对历史已知故障，未知问题由 AI 结合相关代码推理根因' },
                  { tag: '快速闭环', text: '生成带问题级别与修复建议的简报直达团队，辅助快速验证上线' }
                ].map((item, i) => (
                  <div
                    key={item.tag}
                    className={`${s.stepRow} ${i <= alertStep ? s.stepRowActive : ''}`}
                    style={{ opacity: i <= alertStep ? 1 : 0.4 }}>
                    <span className={s.stepNum}>0{i + 1}</span>
                    <span>{item.text}</span>
                    <span className={s.stepBadgeOk}>{item.tag}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className={s.labInspectorPane}>
          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>{subMode === 'json' ? '对比传统整篇重写' : '运维效率提升'}</span>
              <span className={s.inspectorTag}>{subMode === 'json' ? '体验与付费留存' : 'AIOps 实践'}</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.85, color: 'var(--soft)' }}>
              {subMode === 'json'
                ? '传统 AI 写作生成末尾出错时往往要全部重来，让用户白等半分钟并浪费额度。通过流式分块锁存与局部修补，已写完的 68% 内容零损耗保留，大幅提升 SaaS 付费用户的完成率与留存。'
                : '面对多端跨境业务的线上突发告警，将原本耗时半小时的“人工翻日志”自动化为“AI 提前汇总根因与修复方向”，让开发直接聚焦代码修复与线上验证。'}
            </p>
          </div>

          <div className={s.inspectorCard}>
            <div className={s.inspectorTitle}>
              <span>商业级工程保障</span>
              <span className={s.inspectorTag}>已验证上线</span>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.8, color: 'var(--soft)' }}>
              {subMode === 'json'
                ? '支持生成过程中实时计算进度与渐进预览，无缝衔接创作者编辑与发布流程。'
                : '支持接入多种大模型接口，并已将核心日志诊断引擎整理沉淀为独立开源项目。'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AgentLab() {
  const [activeTab, setActiveTab] = useState<LabTabId>('mcp')
  const activeIndex = LAB_TABS.findIndex(t => t.id === activeTab)

  return (
    <section id='agent-lab' className={s.section}>
      <div className={s.sectionHead}>
        <span className={s.chapterBadge}>
          <span className={s.chapterDot} />
          01 · AI AGENT IN PRACTICE
        </span>
        <h2 className={s.sectionTitle}>AI 工程实战能力展示 · 点一点看懂核心思路</h2>
        <p className={s.sectionSub}>
          不堆砌晦涩代码与空泛术语。以下 4 个交互演示提炼自真实上线项目与高星开源架构，你可以直观体验我如何解决 AI 落地中最棘手的「跨设备协作、防跑偏、防幻觉、降成本」问题。
        </p>
      </div>

      <div className={s.labShell}>
        <div className={s.labHeaderBar}>
          <div
            className={s.labTabs}
            style={{ '--tab-index': activeIndex } as CSSProperties}
            role='tablist'
            aria-label='AI 工程实战切换'>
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

        {activeTab === 'mcp' && <McpSandbox />}
        {activeTab === 'qa' && <QaSandbox />}
        {activeTab === 'esports' && <EsportsSandbox />}
        {activeTab === 'repair' && <RepairAndAiopsSandbox />}
      </div>
    </section>
  )
}
