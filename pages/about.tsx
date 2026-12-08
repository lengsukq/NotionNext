import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import AgentLab from '@/components/about/AgentLab'
import CapabilityMatrix from '@/components/about/CapabilityMatrix'
import CommercialCases from '@/components/about/CommercialCases'
import OpenSourceMatrix from '@/components/about/OpenSourceMatrix'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { githubTelemetry } from '@/lib/portfolio'
import { candidateProfile, heroMetrics, type CoreMetric } from '@/lib/profile'
import s from '@/styles/about.module.css'

const HIGHLIGHTS_FEED = [
  { tag: '开源贡献', text: '11.5K+ Stars 多平台 AI 机器人 WeChat Bot 核心第二贡献者' },
  { tag: 'AI 测试', text: 'QA-Agent · 人工确认锁 + 真实执行 + 完整截图报告，零重复推理' },
  { tag: '多机协同', text: 'Coding Tools MCP · 一次配置即可跨多设备安全开发并聚合外部工具' },
  { tag: '商业交付', text: '独立完成 AI 内容 SaaS 商业闭环、数据护栏问答与智能故障排障' }
]

const NAV_ITEMS = [
  { href: '#agent-lab', label: 'AI 实战能力' },
  { href: '#commercial', label: '商业落地' },
  { href: '#opensource', label: '开源代表作' },
  { href: '#capabilities', label: '能力图谱' },
  { href: '#contact', label: '联系交流' }
]

function AnimatedMetric({ metric }: { metric: CoreMetric }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const animatedRef = useRef(false)
  const isDecimal = !Number.isInteger(metric.value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animatedRef.current) return
        animatedRef.current = true
        const start = performance.now()
        const duration = 1100
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const next = eased * metric.value
          setDisplay(isDecimal ? Number(next.toFixed(1)) : Math.round(next))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [metric.value, isDecimal])

  return (
    <div ref={ref} className={s.metricCard}>
      <div className={s.metricValue}>
        {isDecimal ? display.toFixed(1) : display}
        {metric.suffix && <span>{metric.suffix}</span>}
      </div>
      <div className={s.metricLabel}>{metric.label}</div>
      <div className={s.metricDetail}>{metric.detail}</div>
    </div>
  )
}

export default function AboutPage() {
  const [activeFeed, setActiveFeed] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const heroCardRef = useRef<HTMLDivElement>(null)
  const spotlightRaf = useRef(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveFeed(prev => (prev + 1) % HIGHLIGHTS_FEED.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [])

  const handleHeroMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const card = heroCardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
    cancelAnimationFrame(spotlightRaf.current)
    spotlightRaf.current = requestAnimationFrame(() => {
      card.style.setProperty('--mx', x)
      card.style.setProperty('--my', y)
    })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(candidateProfile.email)
      setToast(`已复制联系邮箱：${candidateProfile.email}`)
    } catch {
      setToast(`联系邮箱：${candidateProfile.email}`)
    }
    window.setTimeout(() => setToast(null), 2600)
  }

  return (
    <div id='top' className={s.page}>
      <Head>
        <title>{`${candidateProfile.alias} · AI 应用与 Agent 工程主页`}</title>
        <meta
          name='description'
          content='lengsukq 个人工程介绍页：专注 AI 应用开发、Agent 工程实践、高星开源贡献与商业化全栈落地。'
        />
      </Head>

      <div className={s.backdrop} aria-hidden='true' />
      <div className={s.orbA} aria-hidden='true' />
      <div className={s.orbB} aria-hidden='true' />

      <header className={s.topNav}>
        <div className={s.topNavInner}>
          <Link href='/' className={s.brandMark}>
            <img src='/logo.png' alt='lengsukq 印章' className={s.brandSeal} />
            <span>
              lengsukq<em className={s.brandSub}> · AI AGENT ENGINEER</em>
            </span>
          </Link>

          <nav aria-label='个人介绍页导航' className={s.navLinks}>
            {NAV_ITEMS.map(item => (
              <a key={item.href} href={item.href} className={s.navLink}>
                {item.label}
              </a>
            ))}
            <Link href='/posts' className={s.navLink}>
              技术手记
            </Link>
            <a
              href={candidateProfile.githubUrl}
              target='_blank'
              rel='noreferrer'
              className={s.navPrimary}>
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main className={s.container}>
        <section className={s.hero}>
          <div ref={heroCardRef} onPointerMove={handleHeroMove} className={s.heroCard}>
            <div>
              <div className={s.heroStatusRow}>
                <span className={s.livePill}>
                  <span className={s.liveDot} />
                  {candidateProfile.availability}
                </span>
                {candidateProfile.targetRoles.map(role => (
                  <span key={role} className={s.roleTag}>
                    {role}
                  </span>
                ))}
              </div>

              <div className={s.heroNameRow}>
                <h1 className={s.heroName}>{candidateProfile.alias}</h1>
                <span className={s.heroSeal}>{candidateProfile.handle}</span>
              </div>

              <p className={s.heroHeadline}>
                让大模型能力不止于“能聊”，而是<em>可验证、可控成本、可商业交付</em>的真实产品。
              </p>

              <p className={s.heroSummary}>{candidateProfile.summary}</p>

              <div className={s.heroActions}>
                <a href='#agent-lab' className={s.btnPrimary}>
                  体验 AI 实战能力演示 <span aria-hidden='true'>↓</span>
                </a>
                <button type='button' onClick={copyEmail} className={s.btnSecondary}>
                  ✉ 复制邮箱
                </button>
                <a
                  href={candidateProfile.githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className={s.btnSecondary}>
                  GitHub 主页 ↗
                </a>
              </div>
            </div>

            <aside className={s.telemetryPanel} aria-label='核心亮点概览'>
              <div className={s.telemetryHeader}>
                <div className={s.windowDots} aria-hidden='true'>
                  <span />
                  <span />
                  <span />
                </div>
                <span>AI 工程实战亮点 · HIGHLIGHTS</span>
              </div>

              <div className={s.telemetryFeed}>
                {HIGHLIGHTS_FEED.map((line, i) => (
                  <div
                    key={line.tag}
                    className={`${s.feedLine} ${i === activeFeed ? s.feedLineActive : ''}`}>
                    <span className={`${s.feedTag} ${i === 0 ? s.feedTagWarn : ''}`}>
                      [{line.tag}]
                    </span>
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>

              <div className={s.telemetryFooter}>
                <div className={s.miniStat}>
                  <strong>11.5K+</strong>
                  <span>WeChat Bot (#2)</span>
                </div>
                <div className={s.miniStat}>
                  <strong>{githubTelemetry.totalStars}</strong>
                  <span>个人库 Stars</span>
                </div>
                <div className={s.miniStat}>
                  <strong>208</strong>
                  <span>OpalDesk Stars</span>
                </div>
              </div>
            </aside>
          </div>

          <Reveal variant='up' delay={100}>
            <div className={s.metricsStrip}>
              {heroMetrics.map(item => (
                <AnimatedMetric key={item.label} metric={item} />
              ))}
            </div>
          </Reveal>
        </section>

        <AgentLab />
        <CommercialCases />
        <OpenSourceMatrix />
        <CapabilityMatrix onCopyEmail={copyEmail} />
      </main>

      <Footer />

      {toast && (
        <div role='status' aria-live='polite' className={s.toast}>
          {toast}
        </div>
      )}
    </div>
  )
}
