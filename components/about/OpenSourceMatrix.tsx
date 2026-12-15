import { useAboutTranslation } from '@/lib/about-i18n'
import { useRef, useState, type PointerEvent } from 'react'
import Reveal from '@/components/Reveal'
import {
  ecosystemExtras as raw_ecosystemExtras,
  projectsWithStats,
  type PortfolioProject,
  type ProjectCategory
} from '@/lib/portfolio'
import s from '@/styles/about.module.css'
import { compactStars, statsDate, type GithubStats } from '@/lib/github-stats'

type FilterKey = 'all' | ProjectCategory
type ViewMode = 'cards' | 'matrix'

const raw_FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: '全部重点作品' },
  { key: 'agent', label: 'AI Agent 与智能体' },
  { key: 'systems', label: '原生桌面与跨端' },
  { key: 'fullstack', label: '全栈产品应用' }
]

const raw_CATEGORY_COLORS: Record<ProjectCategory, { color: string; label: string }> = {
  agent: { color: '#a8442e', label: 'AI Agent 与智能体' },
  systems: { color: '#2f6f55', label: '原生桌面与跨端' },
  fullstack: { color: '#b7792b', label: '全栈产品应用' }
}

function WeChatBotIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("WeChat Bot 多平台智能对话示意")}>
      <rect x='14' y='12' width='292' height='160' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='14' y='12' width='64' height='160' rx='12' fill='#faf6ec' />
      <line x1='78' y1='12' x2='78' y2='172' stroke='#e8e0cf' />
      {[
        { y: 30, label: 'WeChat', color: '#2f6f55' },
        { y: 64, label: 'TG', color: '#3b7a9e' },
        { y: 98, label: 'Lark', color: '#5c6bc0' },
        { y: 132, label: 'WhatsApp', color: '#458b67' }
      ].map(item => (
        <g key={item.label} transform={`translate(24, ${item.y})`}>
          <rect width='44' height='22' rx='6' fill='#ffffff' stroke='#e3dac7' />
          <circle cx='10' cy='11' r='3.5' fill={item.color} />
          <text x='17' y='14' fill='#2e2b24' fontSize='7.2' fontWeight='600'>{item.label.slice(0, 5)}</text>
        </g>
      ))}
      <text x='92' y='32' fill='#2e2b24' fontSize='10' fontWeight='700'>{t("技术交流群 · AI Bot")}</text>
      <rect x='228' y='21' width='66' height='16' rx='8' fill='rgba(47,111,85,0.1)' />
      <circle cx='237' cy='29' r='4.2' fill='none' stroke='#2f6f55' strokeWidth='1' className={s.svgPulseRing} />
      <circle cx='237' cy='29' r='2.4' fill='#2f6f55' />
      <text x='266' y='32' textAnchor='middle' fill='#2f6f55' fontSize='7.5' fontWeight='600'>LLM Online</text>
      <rect x='92' y='46' width='146' height='28' rx='8' fill='#f6f2e9' />
      <text x='102' y='63' fill='#645e50' fontSize='8.5'>{t("@Bot 总结一下今天讨论的技术方案")}</text>
      <g className={s.svgFloatSlow}>
        <rect x='108' y='84' width='186' height='54' rx='9' fill='#2f6f55' />
        <text x='119' y='101' fill='#fcfaf4' fontSize='8.5' fontWeight='600'>{t("AI 助手 · 自动归纳回复")}</text>
        <rect x='119' y='109' width='154' height='5' rx='2.5' fill='rgba(252,250,244,0.45)' />
        <rect x='119' y='119' width='118' height='5' rx='2.5' fill='rgba(252,250,244,0.3)' />
      </g>
      <rect x='92' y='147' width='50' height='15' rx='5' fill='#f6f2e9' />
      <text x='117' y='157' textAnchor='middle' fill='#a8442e' fontSize='7.5'>ChatGPT</text>
      <rect x='147' y='147' width='44' height='15' rx='5' fill='#f6f2e9' />
      <text x='169' y='157' textAnchor='middle' fill='#645e50' fontSize='7.5'>Claude</text>
      <rect x='196' y='147' width='52' height='15' rx='5' fill='#f6f2e9' />
      <text x='222' y='157' textAnchor='middle' fill='#645e50' fontSize='7.5'>DeepSeek</text>
    </svg>
  )
}

function CodingToolsIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("Coding Tools MCP 跨设备连接示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <path d='M92 64 C118 64, 120 92, 138 92' stroke='#c76b54' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <path d='M92 122 C118 122, 120 94, 138 94' stroke='#2f6f55' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <path d='M182 92 C202 92, 204 54, 226 54' stroke='#2f6f55' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <path d='M182 93 L226 93' stroke='#c76b54' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <path d='M182 94 C202 94, 204 132, 226 132' stroke='#2f6f55' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <circle r='3' fill='#a8442e'>
        <animateMotion dur='2s' repeatCount='indefinite' path='M92 64 C118 64, 120 92, 138 92' />
      </circle>
      <circle r='3' fill='#2f6f55'>
        <animateMotion dur='2.2s' repeatCount='indefinite' path='M182 92 C202 92, 204 54, 226 54' />
      </circle>
      <circle r='3' fill='#a8442e'>
        <animateMotion dur='1.9s' begin='0.5s' repeatCount='indefinite' path='M182 93 L226 93' />
      </circle>
      <rect x='26' y='44' width='66' height='38' rx='8' fill='#faf6ec' stroke='#e3dac7' />
      <text x='59' y='62' textAnchor='middle' fill='#2e2b24' fontSize='8.5' fontWeight='600'>{t("AI 助手")}</text>
      <text x='59' y='74' textAnchor='middle' fill='#7c7565' fontSize='7'>{t("桌面 / IDE")}</text>
      <rect x='26' y='103' width='66' height='38' rx='8' fill='#faf6ec' stroke='#e3dac7' />
      <text x='59' y='121' textAnchor='middle' fill='#2e2b24' fontSize='8.5' fontWeight='600'>{t("网页 AI")}</text>
      <text x='59' y='133' textAnchor='middle' fill='#7c7565' fontSize='7'>{t("远程授权")}</text>
      <rect x='138' y='64' width='44' height='58' rx='11' fill='#2e2b24' />
      <text x='160' y='88' textAnchor='middle' fill='#fcfaf4' fontSize='12' fontWeight='700'>&gt;_</text>
      <text x='160' y='106' textAnchor='middle' fill='#e49480' fontSize='7.5' fontWeight='600'>MCP Hub</text>
      {[
        { y: 36, title: t("Mac 开发机"), sub: t("本地构建验证") },
        { y: 76, title: t("Linux 服务器"), sub: t("日志与运维") },
        { y: 116, title: t("外部工具聚合"), sub: t("懒加载省配额") }
      ].map(node => (
        <g key={node.title} transform={`translate(226, ${node.y})`}>
          <rect width='68' height='34' rx='7' fill='#ffffff' stroke='rgba(47,111,85,0.4)' />
          <text x='8' y='15' fill='#2e2b24' fontSize='8' fontWeight='600'>{node.title}</text>
          <text x='8' y='26' fill='#2f6f55' fontSize='6.8'>{node.sub}</text>
        </g>
      ))}
    </svg>
  )
}

function QaAgentIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("QA-Agent 人工确认锁与自动测试示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='26' y='26' width='186' height='134' rx='9' fill='#faf6ec' stroke='#e3dac7' />
      <circle cx='38' cy='37' r='3' fill='#d96348' />
      <circle cx='48' cy='37' r='3' fill='#d9a048' />
      <circle cx='58' cy='37' r='3' fill='#5ec296' />
      <rect x='36' y='50' width='166' height='26' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='46' y='66' fill='#2e2b24' fontSize='8'>{t("01. 打开结算页并验证状态")}</text>
      <circle cx='188' cy='63' r='6' fill='rgba(47,111,85,0.14)' />
      <text x='188' y='66' textAnchor='middle' fill='#2f6f55' fontSize='8' fontWeight='700'>✓</text>
      <rect x='36' y='83' width='166' height='26' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='46' y='99' fill='#2e2b24' fontSize='8'>{t("02. 点击支付并校验互斥锁")}</text>
      <circle cx='188' cy='96' r='6' fill='rgba(47,111,85,0.14)' />
      <text x='188' y='99' textAnchor='middle' fill='#2f6f55' fontSize='8' fontWeight='700'>✓</text>
      <rect x='36' y='116' width='166' height='32' rx='6' fill='#ffffff' stroke='rgba(47,111,85,0.4)' />
      <text x='46' y='135' fill='#2f6f55' fontSize='8' fontWeight='600'>{t("03. 沉淀为标准回归脚本")}</text>
      <rect x='224' y='34' width='70' height='118' rx='10' fill='#ffffff' stroke='#a8442e' strokeWidth='1.3' />
      <circle cx='259' cy='64' r='16' fill='none' stroke='#2f6f55' strokeWidth='1.1' className={s.svgPulseRing} />
      <circle cx='259' cy='64' r='14' fill='rgba(47,111,85,0.12)' />
      <text x='259' y='68' textAnchor='middle' fill='#2f6f55' fontSize='12' fontWeight='700'>🔒</text>
      <text x='259' y='93' textAnchor='middle' fill='#2e2b24' fontSize='8.5' fontWeight='700'>{t("方案已锁定")}</text>
      <text x='259' y='107' textAnchor='middle' fill='#7c7565' fontSize='7'>{t("人工审批后执行")}</text>
      <rect x='234' y='120' width='50' height='18' rx='6' fill='#a8442e' />
      <text x='259' y='132' textAnchor='middle' fill='#fcfaf4' fontSize='7.5' fontWeight='600'>{t("截图留证")}</text>
    </svg>
  )
}

function LightIsleIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("LightIsle 轻屿 Mac 私有云示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='26' y='26' width='120' height='134' rx='9' fill='#faf6ec' stroke='#e3dac7' />
      <text x='38' y='46' fill='#2e2b24' fontSize='9.5' fontWeight='700'>{t("LightIsle 轻屿")}</text>
      <text x='38' y='59' fill='#7c7565' fontSize='7.5'>{t("Mac 原生家庭私有云")}</text>
      <rect x='38' y='74' width='96' height='20' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='46' y='87' fill='#2e2b24' fontSize='7.5'>{t("📸 时光相册 · 原图")}</text>
      <rect x='38' y='100' width='96' height='20' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='46' y='113' fill='#2e2b24' fontSize='7.5'>{t("🎬 家庭影院 · 海报墙")}</text>
      <rect x='38' y='126' width='96' height='20' rx='6' fill='rgba(47,111,85,0.1)' />
      <text x='46' y='139' fill='#2f6f55' fontSize='7.5' fontWeight='600'>{t("⚡ 插件 0MB 按需唤醒")}</text>
      <g className={s.svgFloatSlow}>
        {[
          { x: 160, y: 28, c: '#d9c5a3' },
          { x: 204, y: 28, c: '#c76b54' },
          { x: 248, y: 28, c: '#7fa18f' },
          { x: 160, y: 94, c: '#8b99ab' },
          { x: 204, y: 94, c: '#d8b4a0' },
          { x: 248, y: 94, c: '#9db19e' }
        ].map((tile, idx) => (
          <g key={idx} transform={`translate(${tile.x}, ${tile.y})`}>
            <rect width='38' height='56' rx='6' fill={tile.c} opacity='0.38' stroke='#e3dac7' />
            <rect x='6' y='40' width='26' height='4' rx='2' fill='#2e2b24' opacity='0.45' />
          </g>
        ))}
      </g>
    </svg>
  )
}

function ParaphrasingIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("Paraphrasing Tool 文本对比改写示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='26' y='28' width='122' height='130' rx='8' fill='#fff9f7' stroke='rgba(168,68,46,0.28)' />
      <text x='36' y='46' fill='#a8442e' fontSize='8.5' fontWeight='700'>{t("原始查重片段")}</text>
      <rect x='36' y='58' width='100' height='7' rx='3.5' fill='rgba(168,68,46,0.22)' />
      <rect x='36' y='72' width='84' height='7' rx='3.5' fill='rgba(168,68,46,0.22)' />
      <rect x='36' y='86' width='92' height='7' rx='3.5' fill='rgba(168,68,46,0.14)' />
      <rect x='36' y='114' width='68' height='18' rx='6' fill='#a8442e' />
      <text x='70' y='126' textAnchor='middle' fill='#fcfaf4' fontSize='7.5'>{t("高重复标记")}</text>
      <path d='M148 93 L172 93' stroke='#a8442e' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <circle r='3' fill='#2f6f55'>
        <animateMotion dur='1.6s' repeatCount='indefinite' path='M148 93 L172 93' />
      </circle>
      <rect x='172' y='28' width='122' height='130' rx='8' fill='#f6fbf8' stroke='rgba(47,111,85,0.34)' />
      <text x='182' y='46' fill='#2f6f55' fontSize='8.5' fontWeight='700'>{t("AI 语义润色结果")}</text>
      <rect x='182' y='58' width='102' height='7' rx='3.5' fill='rgba(47,111,85,0.26)' />
      <rect x='182' y='72' width='88' height='7' rx='3.5' fill='rgba(47,111,85,0.26)' />
      <rect x='182' y='86' width='96' height='7' rx='3.5' fill='rgba(47,111,85,0.16)' />
      <rect x='182' y='114' width='78' height='18' rx='6' fill='#2f6f55' />
      <text x='221' y='126' textAnchor='middle' fill='#fcfaf4' fontSize='7.5'>{t("保留原意对比")}</text>
    </svg>
  )
}

function RomanceHubIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("锦书跨端协作应用示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='26' y='28' width='170' height='130' rx='9' fill='#faf6ec' stroke='#e3dac7' />
      <text x='38' y='47' fill='#2e2b24' fontSize='9.5' fontWeight='700'>{t("锦书 · 云阁任务板")}</text>
      <rect x='38' y='58' width='146' height='26' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='48' y='74' fill='#2e2b24' fontSize='8'>{t("✦ 今日心诺任务 · +20 积分")}</text>
      <rect x='38' y='90' width='146' height='26' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='48' y='106' fill='#2e2b24' fontSize='8'>{t("🎁 心愿赠礼兑换记录")}</text>
      <rect x='38' y='122' width='146' height='24' rx='6' fill='rgba(168,68,46,0.08)' />
      <text x='48' y='137' fill='#a8442e' fontSize='8' fontWeight='600'>{t("✉ 私语留言 · 实时多端同步")}</text>
      <path d='M196 93 L214 93' stroke='#2f6f55' strokeWidth='1.8' fill='none' className={s.signalPath} />
      <circle r='2.8' fill='#a8442e'>
        <animateMotion dur='1.5s' repeatCount='indefinite' path='M196 93 L214 93' />
      </circle>
      <rect x='214' y='26' width='78' height='134' rx='12' fill='#ffffff' stroke='#2e2b24' strokeWidth='1.4' />
      <rect x='241' y='32' width='24' height='3' rx='1.5' fill='#d4cab4' />
      <rect x='222' y='44' width='62' height='34' rx='6' fill='#f6f2e9' />
      <text x='253' y='63' textAnchor='middle' fill='#a8442e' fontSize='8.5' fontWeight='700'>{t("Flutter 端")}</text>
      <rect x='222' y='84' width='62' height='26' rx='6' fill='rgba(47,111,85,0.1)' />
      <text x='253' y='100' textAnchor='middle' fill='#2f6f55' fontSize='7.5'>iOS / Android</text>
      <rect x='222' y='116' width='62' height='30' rx='6' fill='#faf6ec' />
      <text x='253' y='134' textAnchor='middle' fill='#645e50' fontSize='7'>{t("桌面同步就绪")}</text>
    </svg>
  )
}

function LexiLoopIllustration() {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  return (
    <svg viewBox='0 0 320 185' className={s.projectArtSvg} role='img' aria-label={t("LexiLoop 词环记忆曲线与词卡示意")}>
      <rect x='14' y='14' width='292' height='158' rx='12' fill='#ffffff' stroke='#e3dac7' />
      <rect x='26' y='28' width='134' height='130' rx='9' fill='#faf6ec' stroke='#e3dac7' />
      <text x='38' y='48' fill='#a8442e' fontSize='8' fontWeight='600'>{t("AI 结构化词条卡")}</text>
      <text x='38' y='72' fill='#2e2b24' fontSize='15' fontWeight='700'>Resilient</text>
      <rect x='38' y='84' width='108' height='5' rx='2.5' fill='#d6ccb7' />
      <rect x='38' y='95' width='86' height='5' rx='2.5' fill='#e3dac7' />
      <rect x='38' y='118' width='50' height='22' rx='6' fill='#2f6f55' />
      <text x='63' y='132' textAnchor='middle' fill='#fcfaf4' fontSize='7.5' fontWeight='600'>{t("已掌握")}</text>
      <rect x='94' y='118' width='52' height='22' rx='6' fill='#ffffff' stroke='#e3dac7' />
      <text x='120' y='132' textAnchor='middle' fill='#645e50' fontSize='7.5'>{t("再巩固")}</text>
      <rect x='172' y='28' width='122' height='130' rx='9' fill='#ffffff' stroke='#e3dac7' />
      <text x='184' y='47' fill='#2e2b24' fontSize='8.5' fontWeight='700'>{t("智能间隔复习曲线")}</text>
      <path d='M184 132 Q210 68 232 95 T282 54' stroke='rgba(47,111,85,0.2)' strokeWidth='2.2' fill='none' />
      <path d='M184 132 Q210 68 232 95 T282 54' stroke='#2f6f55' strokeWidth='2.2' fill='none' className={s.svgDrawLine} />
      <circle r='3.5' fill='#a8442e'>
        <animateMotion dur='3.2s' repeatCount='indefinite' path='M184 132 Q210 68 232 95 T282 54' />
      </circle>
      <circle cx='282' cy='54' r='5.5' fill='none' stroke='#2f6f55' strokeWidth='1.1' className={s.svgPulseRing} />
      <circle cx='282' cy='54' r='3.2' fill='#2f6f55' />
      <text x='184' y='147' fill='#7c7565' fontSize='7'>{t("本地离线存储 · 云端同步")}</text>
    </svg>
  )
}

function ProjectVisual({ project }: { project: PortfolioProject }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  if (project.repo === 'OpalDesk') {
    return (
      <div className={s.projectMedia}>
        <img
          src='/opal-light.jpg'
          alt={t("OpalDesk 多屏桌面工作站实拍界面")}
          className={s.screenshot}
        />
        <span className={s.projectBadge}>{project.badge}</span>
      </div>
    )
  }

  if (project.repo === 'Lucent') {
    return (
      <div className={s.projectMedia}>
        <img
          src='/lucent-launcher.webp'
          alt={t("Lucent macOS 原生启动器界面")}
          className={s.screenshot}
        />
        <span className={s.projectBadge}>{project.badge}</span>
      </div>
    )
  }

  return (
    <div className={s.projectMedia}>
      {project.kind === 'wechat' && <WeChatBotIllustration />}
      {project.kind === 'terminal' && <CodingToolsIllustration />}
      {project.kind === 'qa' && <QaAgentIllustration />}
      {project.kind === 'storage' && <LightIsleIllustration />}
      {project.kind === 'text' && <ParaphrasingIllustration />}
      {project.kind === 'heart' && <RomanceHubIllustration />}
      {project.kind === 'lexi' && <LexiLoopIllustration />}
      {project.badge && <span className={s.projectBadge}>{project.badge}</span>}
    </div>
  )
}

function TiltProjectCard({ project }: { project: PortfolioProject }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  const cardRef = useRef<HTMLElement>(null)
  const rafRef = useRef(0)

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const rx = (e.clientX - rect.left) / rect.width
    const ry = (e.clientY - rect.top) / rect.height
    const px = rx - 0.5
    const py = ry - 0.5
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--gx', `${(rx * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(ry * 100).toFixed(1)}%`)
      el.style.transform = `perspective(900px) rotateX(${(-py * 4.2).toFixed(2)}deg) rotateY(${(px * 4.2).toFixed(2)}deg) translateY(-4px)`
    })
  }

  const handleLeave = () => {
    cancelAnimationFrame(rafRef.current)
    if (cardRef.current) {
      cardRef.current.style.transform = ''
    }
  }

  return (
    <article
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={s.projectCard}>
      <ProjectVisual project={project} />
      <div className={s.projectBody}>
        <div className={s.projectMeta}>
          <span>{project.stack}</span>
          <span className={s.starCount}>
            {project.stars >= 1000
              ? `★ ${compactStars(project.stars)}`
              : project.stars > 0
                ? `★ ${project.stars}`
                : 'Open Source'}
            {project.forks > 0 ? ` · ⑂ ${project.forks}` : ''}
          </span>
        </div>

        <h3 className={s.projectName}>{project.displayName}</h3>
        <p className={s.projectSubtitle}>{project.title}</p>
        <p className={s.projectDesc}>{project.description}</p>

        <ul className={s.highlightList}>
          {project.highlights.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className={s.projectFoot}>
          <a href={project.url} target='_blank' rel='noreferrer' className={s.projectLink}>{t("GitHub 主页 ")}<span aria-hidden='true'>⟶</span>
          </a>
          {project.homepage && (
            <a href={project.homepage} target='_blank' rel='noreferrer' className={s.projectLink} style={{ color: '#2f6f55' }}>{t("在线体验 ")}<span aria-hidden='true'>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function OpenSourceMatrix({ stats }: { stats: GithubStats }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const FILTER_OPTIONS = localize(raw_FILTER_OPTIONS)
  const CATEGORY_COLORS = localize(raw_CATEGORY_COLORS)
  const projects = localize(projectsWithStats(stats))
  const ecosystemExtras = localize(raw_ecosystemExtras)

  const [filter, setFilter] = useState<FilterKey>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('cards')

  const filtered =
    filter === 'all' ? projects : projects.filter(item => item.category === filter)

  const counts: Record<ProjectCategory, number> = {
    agent: projects.filter(p => p.category === 'agent').length,
    systems: projects.filter(p => p.category === 'systems').length,
    fullstack: projects.filter(p => p.category === 'fullstack').length
  }

  const maxLog = Math.log10(Math.max(...projects.map(project => project.stars)) + 10)

  return (
    <section id='opensource' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            03 · OPEN-SOURCE HIGHLIGHTS
          </span>
          <h2 className={s.sectionTitle}>{t("GitHub 重点开源项目 · 长期打磨的硬核作品")}</h2>
          <p className={s.sectionSub}>{t("精选持续维护的开源代表作：多平台 AI 机器人（第二贡献者）、原创跨端桌面工作站、AI Agent 基础设施与原生效率工具。")}</p>
        </div>
      </Reveal>

      {/* 可点击开源领域分布堆叠条 */}
      <div className={s.distBarWrap}>
        <div className={s.distBarTop}>
          <span>{t("开源作品领域分布（点击色块可快速筛选） · 共 ")}{stats.totalRepos}{t(" 个仓库 / ")}{stats.originalRepos}{t(" 个原创")}</span>
          <span className={s.repoSnapshot}>GitHub · {statsDate(stats)}</span>
        </div>
        <div className={s.distBarTrack}>
          {(['agent', 'systems', 'fullstack'] as ProjectCategory[]).map(cat => (
            <button
              key={cat}
              type='button'
              onClick={() => setFilter(prev => (prev === cat ? 'all' : cat))}
              title={`${t("筛选：")}${CATEGORY_COLORS[cat].label}`}
              className={s.distSegment}
              style={{
                flex: counts[cat],
                background: CATEGORY_COLORS[cat].color,
                opacity: filter === 'all' || filter === cat ? 1 : 0.28
              }}
            />
          ))}
        </div>
        <div className={s.distLegend}>
          {(['agent', 'systems', 'fullstack'] as ProjectCategory[]).map(cat => (
            <button
              key={cat}
              type='button'
              onClick={() => setFilter(prev => (prev === cat ? 'all' : cat))}
              className={s.distLegendBtn}
              style={{ fontWeight: filter === cat ? 700 : 400, color: filter === cat ? 'var(--red)' : undefined }}>
              <span className={s.distDot} style={{ background: CATEGORY_COLORS[cat].color }} />
              {CATEGORY_COLORS[cat].label} ({counts[cat]})
            </button>
          ))}
        </div>
      </div>

      <div className={s.filterBar}>
        <div className={s.filterGroup} role='tablist' aria-label={t("按项目方向筛选")}>
          {FILTER_OPTIONS.map(opt => (
            <button
              key={opt.key}
              type='button'
              role='tab'
              aria-selected={filter === opt.key}
              onClick={() => setFilter(opt.key)}
              className={`${s.filterBtn} ${filter === opt.key ? s.filterBtnActive : ''}`}>
              {opt.label}
            </button>
          ))}
        </div>

        <div className={s.segmented} role='tablist' aria-label={t("视图模式切换")}>
          <button
            type='button'
            role='tab'
            aria-selected={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
            className={`${s.segBtn} ${viewMode === 'cards' ? s.segBtnActive : ''}`}>{t("卡片视图")}</button>
          <button
            type='button'
            role='tab'
            aria-selected={viewMode === 'matrix'}
            onClick={() => setViewMode('matrix')}
            className={`${s.segBtn} ${viewMode === 'matrix' ? s.segBtnActive : ''}`}>{t("数据对比图")}</button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className={s.projectGrid}>
          {filtered.map((project, i) => (
            <div
              key={`${filter}-${project.repo}`}
              className={s.projectCardEnter}
              style={{ animationDelay: `${Math.min(i * 50, 240)}ms` }}>
              <TiltProjectCard project={project} />
            </div>
          ))}
        </div>
      ) : (
        <div key={`matrix-${filter}`} className={s.matrixChartCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 18 }}>{t("社区影响力与迭代深度对比（对数刻度 · 点击直达仓库）")}</strong>
            <span className={s.repoSnapshot}>{filtered.length}{t(" 件重点作品")}</span>
          </div>
          {filtered.map(project => {
            const metricScore = project.stars > 0 ? Math.log10(project.stars + 10) / maxLog : 0.22
            const barWidth = Math.max(16, Math.min(100, Math.round(metricScore * 100)))
            return (
              <a
                key={project.repo}
                href={project.url}
                target='_blank'
                rel='noreferrer'
                className={s.matrixChartRow}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>
                    {project.displayName}
                  </div>
                  <div style={{ fontSize: 10.5, fontFamily: 'var(--mono)', color: 'var(--faint)' }}>
                    {project.stack}
                  </div>
                </div>
                <div className={s.matrixBarTrack}>
                  <div
                    className={s.matrixBarFill}
                    style={{
                      width: `${barWidth}%`,
                      background: `linear-gradient(90deg, ${CATEGORY_COLORS[project.category].color}, var(--jade))`
                    }}
                  />
                </div>
                <div style={{ textAlign: 'right', fontFamily: 'var(--mono)', fontSize: 11.5 }}>
                  <span style={{ color: 'var(--red)', fontWeight: 700 }}>
                    {project.stars >= 1000
                      ? `★ ${compactStars(project.stars)}`
                      : project.stars > 0
                        ? `★ ${project.stars}`
                        : project.badge ?? 'Active'}
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      )}

      <Reveal variant='fade' delay={120}>
        <div className={s.extrasWrap}>
          <div className={s.extrasHead}>
            <h3>{t("其他持续维护的代表项目")}</h3>
            <a
              href={`https://github.com/lengsukq?tab=repositories`}
              target='_blank'
              rel='noreferrer'
              className={s.projectLink}>{t("访问我的 GitHub 全部仓库 ")}<span>⟶</span>
            </a>
          </div>
          <div className={s.extrasGrid}>
            {ecosystemExtras.map(item => (
              <a
                key={item.name}
                href={item.url}
                target='_blank'
                rel='noreferrer'
                className={s.extraItem}>
                <div className={s.extraItemTop}>
                  <strong>{item.name}</strong>
                  <span>{item.stack} ↗</span>
                </div>
                <p>{item.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
