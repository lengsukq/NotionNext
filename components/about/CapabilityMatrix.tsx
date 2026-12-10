import { useAboutTranslation } from '@/lib/about-i18n'
import Link from 'next/link'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import Reveal from '@/components/Reveal'
import {
  candidateProfile as raw_candidateProfile,
  engineeringPrinciples as raw_engineeringPrinciples,
  skillDomains as raw_skillDomains,
  type SkillDomain
} from '@/lib/profile'
import s from '@/styles/about.module.css'

interface RadarAxis {
  id: string
  label: string
  score: number
  domainId: string
  proof: string
  highlight: string
}

const raw_RADAR_AXES: RadarAxis[] = [
  {
    id: 'agent-orch',
    label: 'Agent 工具编排',
    score: 96,
    domainId: 'agent',
    highlight: 'Coding Tools MCP · 懒加载网关',
    proof: '统一聚合 7 类客户端与多机工作区，上下文 Token 开销直降 ~78%，支持跨会话状态记忆。'
  },
  {
    id: 'guardrail',
    label: '防幻觉与安全锁',
    score: 95,
    domainId: 'agent',
    highlight: 'QA-Agent + 电竞数据护栏',
    proof: '契约指纹人工审批锁 + 只读白名单脱敏 + 兜底强查机制，守住企业级 AI 落地安全底线。'
  },
  {
    id: 'fullstack',
    label: '全栈商业交付',
    score: 94,
    domainId: 'fullstack',
    highlight: 'AI SaaS + 跨境多端交易',
    proof: '独立打通创作者端/商家端/运营后台与订阅支付回调，直接对齐海内外客户至线上交付。'
  },
  {
    id: 'perf',
    label: '高并发与性能优化',
    score: 92,
    domainId: 'quality',
    highlight: '接口 -84% · 内存 -80%',
    proof: '核心接口响应从 500ms 压至 80ms，4万+设备海量拓扑渲染内存从 1500MB 降至 300MB。'
  },
  {
    id: 'native',
    label: '原生桌面与跨端',
    score: 90,
    domainId: 'native',
    highlight: 'OpalDesk 208★ · Lucent 10MB',
    proof: '覆盖 SwiftUI / macOS 原生、Android 多屏工作站与 Flutter 全平台，兼顾低内存与流畅质感。'
  },
  {
    id: 'aiops',
    label: '可观测与 AIOps',
    score: 91,
    domainId: 'quality',
    highlight: '智能告警排障 + 回归测试',
    proof: '自动脱敏采样错误链路并由 AI 定位根因，配套预算预警与自动化回归测试集保障零运维。'
  }
]

function CapabilityRadar({
  activeAxisId,
  onSelectAxis
}: {
  activeAxisId: string
  onSelectAxis: (axis: RadarAxis) => void
}) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const RADAR_AXES = localize(raw_RADAR_AXES)

  const cx = 160
  const cy = 148
  const maxR = 96
  const levels = [0.25, 0.5, 0.75, 1]

  const getPoint = (idx: number, ratio: number) => {
    const angle = (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio
    }
  }

  const polygonPoints = RADAR_AXES.map((axis, idx) => {
    const pt = getPoint(idx, axis.score / 100)
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
  }).join(' ')

  const activeAxis = RADAR_AXES.find(a => a.id === activeAxisId) ?? RADAR_AXES[0]

  return (
    <div className={s.radarPanel}>
      <div className={s.radarSvgWrap}>
        <svg viewBox='0 0 320 296' className={s.radarSvg} role='img' aria-label={t("六维工程能力交互雷达图")}>
          {levels.map(lv => {
            const pts = RADAR_AXES.map((_, idx) => {
              const p = getPoint(idx, lv)
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
            }).join(' ')
            return (
              <polygon
                key={lv}
                points={pts}
                fill='none'
                stroke={lv === 1 ? '#d4c8b0' : 'rgba(212,200,176,0.55)'}
                strokeDasharray={lv === 1 ? undefined : '3 3'}
                strokeWidth='1'
              />
            )
          })}

          {RADAR_AXES.map((axis, idx) => {
            const edge = getPoint(idx, 1)
            const isSelected = axis.id === activeAxis.id
            return (
              <line
                key={axis.id}
                x1={cx}
                y1={cy}
                x2={edge.x}
                y2={edge.y}
                stroke={isSelected ? '#a8442e' : 'rgba(212,200,176,0.7)'}
                strokeWidth={isSelected ? '1.5' : '1'}
              />
            )
          })}

          <polygon points={polygonPoints} className={s.radarPolygon} />

          {RADAR_AXES.map((axis, idx) => {
            const pt = getPoint(idx, axis.score / 100)
            const labelPt = getPoint(idx, 1.24)
            const isSelected = axis.id === activeAxis.id
            return (
              <g
                key={axis.id}
                className={s.radarAxisBtn}
                onClick={() => onSelectAxis(axis)}
                onMouseEnter={() => onSelectAxis(axis)}>
                {isSelected && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r='10'
                    fill='none'
                    stroke='#a8442e'
                    strokeWidth='1.2'
                    className={s.svgPulseRing}
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 5.5 : 4}
                  fill={isSelected ? '#a8442e' : '#2f6f55'}
                  stroke='#fcfaf4'
                  strokeWidth='1.8'
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor='middle'
                  dominantBaseline='middle'
                  fill={isSelected ? '#a8442e' : '#645e50'}
                  fontSize={isSelected ? '11' : '10'}
                  fontWeight={isSelected ? '700' : '500'}>
                  {axis.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className={s.radarInspector}>
        <div>
          <span className={s.chapterBadge} style={{ marginBottom: 6 }}>{t("INTERACTIVE CAPABILITY RADAR · 悬停或点击维度查看佐证")}</span>
          <div className={s.radarChipGrid}>
            {RADAR_AXES.map(axis => (
              <button
                key={axis.id}
                type='button'
                onClick={() => onSelectAxis(axis)}
                className={`${s.radarChip} ${activeAxis.id === axis.id ? s.radarChipActive : ''}`}>
                {axis.label} · {axis.score}
              </button>
            ))}
          </div>
        </div>

        <div key={activeAxis.id} className={s.radarDetailBox}>
          <div className={s.skillCardTop} style={{ marginBottom: 8 }}>
            <h3 style={{ fontSize: 19 }}>{activeAxis.label}</h3>
            <span className={s.skillScore}>{activeAxis.score} / 100</span>
          </div>
          <div className={s.inspectorTag} style={{ display: 'inline-block', marginBottom: 10 }}>{t("代表验证：")}{activeAxis.highlight}
          </div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.8, color: 'var(--soft)' }}>
            {activeAxis.proof}
          </p>
        </div>
      </div>
    </div>
  )
}

function SkillCard({
  domain,
  highlighted,
  onFocusDomain
}: {
  domain: SkillDomain
  highlighted: boolean
  onFocusDomain: (domainId: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)
  const [visible, setVisible] = useState(false)
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        const start = performance.now()
        const duration = 1050
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplayScore(Math.round(eased * domain.score))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [domain.score])

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', x)
      el.style.setProperty('--my', y)
    })
  }

  return (
    <article
      ref={ref}
      onPointerMove={handleMove}
      onMouseEnter={() => onFocusDomain(domain.id)}
      className={`${s.skillCard} ${highlighted ? s.skillCardHighlighted : ''}`}>
      <div className={s.skillCardTop}>
        <h3>{domain.title}</h3>
        <div className={s.skillMetaRight}>
          <span className={s.skillEnglish}>{domain.english}</span>
          <span className={s.skillScore}>{displayScore}%</span>
        </div>
      </div>
      <div className={s.skillBarTrack} aria-hidden='true'>
        <div
          className={s.skillBarFill}
          style={{ width: visible ? `${domain.score}%` : '0%' }}
        />
      </div>
      <p className={s.skillDesc}>{domain.summary}</p>
      <div className={s.skillTags}>
        {domain.items.map(tag => (
          <span key={tag} className={s.skillTag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function CapabilityMatrix({
  onCopyEmail,
  emailCopied = false
}: {
  onCopyEmail: () => void
  emailCopied?: boolean
}) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const RADAR_AXES = localize(raw_RADAR_AXES)
  const candidateProfile = localize(raw_candidateProfile)
  const engineeringPrinciples = localize(raw_engineeringPrinciples)
  const skillDomains = localize(raw_skillDomains)

  const [activeAxisId, setActiveAxisId] = useState<string>(RADAR_AXES[0].id)
  const contactRef = useRef<HTMLDivElement>(null)
  const contactRaf = useRef(0)

  const activeAxis = RADAR_AXES.find(a => a.id === activeAxisId) ?? RADAR_AXES[0]

  const handleFocusDomain = (domainId: string) => {
    const matched = RADAR_AXES.find(a => a.domainId === domainId)
    if (matched) setActiveAxisId(matched.id)
  }

  const handleContactMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = contactRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
    cancelAnimationFrame(contactRaf.current)
    contactRaf.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', x)
      el.style.setProperty('--my', y)
    })
  }

  return (
    <section id='capabilities' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            04 · TECHNICAL STACK &amp; PRINCIPLES
          </span>
          <h2 className={s.sectionTitle}>{t("全栈技术图谱与工程原则")}</h2>
          <p className={s.sectionSub}>{t("跨足 AI Agent 协议栈、服务端高并发调优、Web 复杂可视化渲染以及 macOS / Android 原生开发，以清晰边界与可观测验证驱动每一次交付。")}</p>
        </div>
      </Reveal>

      <Reveal variant='up' delay={60}>
        <CapabilityRadar
          activeAxisId={activeAxisId}
          onSelectAxis={axis => setActiveAxisId(axis.id)}
        />
      </Reveal>

      <div className={s.skillsGrid}>
        {skillDomains.map((domain, i) => (
          <Reveal key={domain.id} variant='up' delay={i * 85}>
            <SkillCard
              domain={domain}
              highlighted={activeAxis.domainId === domain.id}
              onFocusDomain={handleFocusDomain}
            />
          </Reveal>
        ))}
      </div>

      <div className={s.principlesGrid}>
        {engineeringPrinciples.map((item, i) => (
          <Reveal key={item.number} variant='up' delay={i * 90}>
            <article className={s.principleCard}>
              <span className={s.principleWatermark} aria-hidden='true'>
                {item.number}
              </span>
              <div className={s.principleMeta}>
                PRINCIPLE {item.number} · {item.english}
              </div>
              <h3 className={s.principleTitle}>{item.title}</h3>
              <p className={s.principleDesc}>{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal variant='zoom' delay={100}>
        <div
          id='contact'
          ref={contactRef}
          onPointerMove={handleContactMove}
          className={s.contactCard}>
          <div>
            <span className={s.chapterBadge} style={{ color: '#e49480', marginBottom: 10 }}>
              <span className={s.liveDot} />{t("OPEN TO OPPORTUNITIES · 求职与技术交流")}</span>
            <h3 className={s.contactTitle}>{t("期待加入专注 AI Agent 与工程化落地的团队")}</h3>
            <p className={s.contactDesc}>{t("意向方向：")}{candidateProfile.targetRoles.join(' / ')}{t("。如果您正在寻找既熟悉大模型工具编排与工程可靠性，又能兼顾全栈与多端快速落地的工程师，欢迎随时邮件沟通或查阅代码仓库。")}</p>
            <div className={s.tagStrip}>
              <span>{t("AI Agent 基建")}</span>
              <span>·</span>
              <span>{t("全栈商业化交付")}</span>
              <span>·</span>
              <span>{t("多端开源维护者")}</span>
            </div>
          </div>

          <div className={s.contactActions}>
            <button
              type='button'
              onClick={onCopyEmail}
              className={`${s.contactRow} ${emailCopied ? s.contactRowCopied : ''}`}>
              <span>✉ {candidateProfile.email}</span>
              <small>{emailCopied ? t("✓ 已复制到剪贴板") : t("点击复制邮箱")}</small>
            </button>
            <a
              href={candidateProfile.githubUrl}
              target='_blank'
              rel='noreferrer'
              className={s.contactRow}>
              <span>⌘ github.com/lengsukq</span>
              <small>{t("代表作 &amp; 11.5K+ 贡献 ↗")}</small>
            </a>
            <Link href='/posts' className={s.contactRow}>
              <span>{t("❧ 浏览全部技术手记")}</span>
              <small>{t("技术博客 ⟶")}</small>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
