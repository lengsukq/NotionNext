import { AboutLocaleProvider, resolveAboutLocale, useAboutTranslation, type AboutLocale } from '@/lib/about-i18n'
import type { GetServerSideProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import AgentLab from '@/components/about/AgentLab'
import CapabilityMatrix from '@/components/about/CapabilityMatrix'
import CommercialCases from '@/components/about/CommercialCases'
import OpenSourceMatrix from '@/components/about/OpenSourceMatrix'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import { compactStars, repoStats } from '@/lib/github-stats'
import { useGithubStats } from '@/lib/use-github-stats'
import { candidateProfile as raw_candidateProfile, heroMetrics as raw_heroMetrics, type CoreMetric } from '@/lib/profile'
import s from '@/styles/about.module.css'

const raw_HIGHLIGHTS_FEED = [
  {
    tag: '开源贡献',
    text: '多平台 AI 机器人 WeChat Bot 核心第二贡献者',
    href: '#opensource',
    cta: '看开源 ↓'
  },
  {
    tag: 'AI 测试',
    text: 'QA-Agent · 人工确认锁 + 真实执行 + 完整截图报告，零重复推理',
    href: '#agent-lab',
    cta: '试沙箱 ↓'
  },
  {
    tag: '多机协同',
    text: 'Coding Tools MCP · 一次配置即可跨多设备安全开发并聚合外部工具',
    href: '#agent-lab',
    cta: '算开销 ↓'
  },
  {
    tag: '商业交付',
    text: '独立完成 AI 内容 SaaS 商业闭环、数据护栏问答与智能故障排障',
    href: '#commercial',
    cta: '看案例 ↓'
  }
]

const raw_NAV_ITEMS = [
  { id: 'agent-lab', href: '#agent-lab', label: 'AI 实战能力' },
  { id: 'commercial', href: '#commercial', label: '商业落地' },
  { id: 'opensource', href: '#opensource', label: '开源代表作' },
  { id: 'capabilities', href: '#capabilities', label: '能力图谱' },
  { id: 'contact', href: '#contact', label: '联系交流' }
]

function ChapterDivider() {
  return (
    <div className={s.chapterDivider} aria-hidden='true'>
      <span className={s.chapterDividerLine} />
      <span className={s.chapterDividerOrnament}>❖</span>
      <span className={s.chapterDividerLine} />
    </div>
  )
}

function MetricMiniChart({ index, visible }: { index: number; visible: boolean }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()

  if (index === 0) {
    return (
      <div className={s.metricViz} aria-hidden='true'>
        <svg viewBox='0 0 180 26' className={s.metricSparkSvg}>
          <path
            d='M2 22 C35 21, 58 19, 88 15 C118 11, 146 7, 174 3'
            fill='none'
            stroke='rgba(168,68,46,0.22)'
            strokeWidth='2'
          />
          <path
            d='M2 22 C35 21, 58 19, 88 15 C118 11, 146 7, 174 3'
            fill='none'
            stroke='#a8442e'
            strokeWidth='2'
            strokeLinecap='round'
            className={s.svgDrawLine}
          />
          <circle cx='174' cy='3' r='4.5' fill='none' stroke='#a8442e' strokeWidth='1' className={s.svgPulseRing} />
          <circle cx='174' cy='3' r='2.6' fill='#a8442e' />
        </svg>
      </div>
    )
  }

  if (index === 1) {
    const heights = [26, 38, 48, 60, 76, 100]
    return (
      <div className={s.metricViz} aria-hidden='true'>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, alignItems: 'end', height: 26 }}>
          {heights.map((h, i) => (
            <div
              key={h}
              style={{
                height: visible ? `${h}%` : '10%',
                borderRadius: 3,
                background: i === heights.length - 1 ? '#2f6f55' : 'rgba(47,111,85,0.28)',
                transition: `height 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${i * 70}ms`
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (index === 2) {
    return (
      <div className={s.metricViz} aria-hidden='true'>
        <div className={s.metricCompareRow}>
          <div className={s.metricCompareItem}>
            <span>{t("优化前")}</span>
            <div className={s.metricMiniTrack}>
              <div className={s.metricMiniFillOld} style={{ width: visible ? '100%' : '0%' }} />
            </div>
            <span>500ms</span>
          </div>
          <div className={s.metricCompareItem}>
            <span style={{ color: 'var(--jade)', fontWeight: 600 }}>{t("优化后")}</span>
            <div className={s.metricMiniTrack}>
              <div className={s.metricMiniFillNew} style={{ width: visible ? '16%' : '0%' }} />
            </div>
            <span style={{ color: 'var(--jade)', fontWeight: 600 }}>80ms</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={s.metricViz} aria-hidden='true'>
      <div className={s.metricCompareRow}>
        <div className={s.metricCompareItem}>
          <span>{t("优化前")}</span>
          <div className={s.metricMiniTrack}>
            <div className={s.metricMiniFillOld} style={{ width: visible ? '100%' : '0%' }} />
          </div>
          <span>1500MB</span>
        </div>
        <div className={s.metricCompareItem}>
          <span style={{ color: 'var(--jade)', fontWeight: 600 }}>{t("优化后")}</span>
          <div className={s.metricMiniTrack}>
            <div className={s.metricMiniFillNew} style={{ width: visible ? '20%' : '0%' }} />
          </div>
          <span style={{ color: 'var(--jade)', fontWeight: 600 }}>300MB</span>
        </div>
      </div>
    </div>
  )
}

function AnimatedMetric({ metric, index }: { metric: CoreMetric; index: number }) {
  const [display, setDisplay] = useState(metric.value)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const animatedRef = useRef(false)
  const countRaf = useRef(0)
  const rafRef = useRef(0)
  const isDecimal = !Number.isInteger(metric.value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animatedRef.current) return
        animatedRef.current = true
        setVisible(true)
        const start = performance.now()
        const duration = 1200
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const next = eased * metric.value
          setDisplay(isDecimal ? Number(next.toFixed(1)) : Math.round(next))
          if (progress < 1) countRaf.current = requestAnimationFrame(tick)
        }
        countRaf.current = requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(countRaf.current) }
  }, [metric.value, isDecimal])

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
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
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={`${s.metricCard} ${visible ? s.metricCardVisible : ''}`}>
      <span className={s.metricIndex} aria-hidden='true'>
        0{index + 1}
      </span>
      <div className={s.metricValue}>
        {isDecimal ? display.toFixed(1) : display}
        {metric.suffix && <span>{metric.suffix}</span>}
      </div>
      <div className={s.metricLabel}>{metric.label}</div>
      <div className={s.metricDetail}>{metric.detail}</div>
      <MetricMiniChart index={index} visible={visible} />
    </div>
  )
}

function AboutPageContent() {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const HIGHLIGHTS_FEED = localize(raw_HIGHLIGHTS_FEED)
  const NAV_ITEMS = localize(raw_NAV_ITEMS)
  const candidateProfile = localize(raw_candidateProfile)
  const stats = useGithubStats()
  const wechatStars = repoStats(stats, 'wangrongding/wechat-bot').stars
  const opalStars = repoStats(stats, 'OpalDesk').stars
  const heroMetrics = localize(raw_heroMetrics).map((metric, index) => index === 0
    ? { ...metric, value: wechatStars }
    : index === 1 ? { ...metric, value: opalStars } : metric)

  const [activeFeed, setActiveFeed] = useState(0)
  const [feedCycle, setFeedCycle] = useState(0)
  const [feedPaused, setFeedPaused] = useState(false)
  const [activeNav, setActiveNav] = useState<string>('')
  const [scrolled, setScrolled] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const heroCardRef = useRef<HTMLDivElement>(null)
  const spotlightRaf = useRef(0)

  useEffect(() => {
    if (feedPaused) return
    const timer = window.setInterval(() => {
      setActiveFeed(prev => (prev + 1) % HIGHLIGHTS_FEED.length)
      setFeedCycle(c => c + 1)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [feedCycle, feedPaused])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map(item => item.id)
    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!elements.length) return

    const io = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    elements.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const selectFeed = (index: number) => {
    setActiveFeed(index)
    setFeedCycle(c => c + 1)
  }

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
      setCopied(true)
      setToast(`${t("已复制联系邮箱：")}${candidateProfile.email}`)
    } catch {
      setToast(`${t("联系邮箱：")}${candidateProfile.email}`)
    }
    window.setTimeout(() => {
      setToast(null)
      setCopied(false)
    }, 2600)
  }

  return (
    <div id='top' lang={locale === 'zh' ? 'zh-CN' : 'en'} className={s.page}>
      <Head>
        <title>{`${candidateProfile.alias}${t(" · AI 应用与 Agent 工程主页")}`}</title>
        <meta
          name='description'
          content={t("lengsukq 个人工程介绍页：专注 AI 应用开发、Agent 工程实践、高星开源贡献与商业化全栈落地。")}
        />
      </Head>

      <div className={s.backdrop} aria-hidden='true' />
      <div className={s.paperGrain} aria-hidden='true' />
      <div className={s.orbA} aria-hidden='true' />
      <div className={s.orbB} aria-hidden='true' />
      <div className={s.orbC} aria-hidden='true' />

      <header className={`${s.topNav} ${scrolled ? s.topNavScrolled : ''}`}>
        <div className={s.topNavInner}>
          <Link href='/' className={s.brandMark}>
            <img src='/logo.png' alt={t("lengsukq 印章")} className={s.brandSeal} />
            <span>
              lengsukq<em className={s.brandSub}> · AI AGENT ENGINEER</em>
            </span>
          </Link>

          <nav aria-label={t("个人介绍页导航")} className={s.navLinks}>
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                className={`${s.navLink} ${activeNav === item.id ? s.navLinkActive : ''}`}>
                {item.label}
              </a>
            ))}
            <Link href='/posts' className={s.navLink}>{t("技术手记")}</Link>
            <a
              href={candidateProfile.githubUrl}
              target='_blank'
              rel='noreferrer'
              className={s.navPrimary}>
              GitHub ↗
            </a>
          </nav>
          <div className={s.languageSwitch} role='group' aria-label={locale === 'zh' ? '页面语言' : 'Page language'}>
            <button type='button' lang='zh-CN' aria-pressed={locale === 'zh'} onClick={() => setLocale('zh')}>中文</button>
            <button type='button' lang='en' aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
          </div>
        </div>
      </header>

      <main className={s.container}>
        <section className={s.hero}>
          <div ref={heroCardRef} onPointerMove={handleHeroMove} className={s.heroCard}>
            <span className={s.cornerMarkTL} aria-hidden='true' />
            <span className={s.cornerMarkBR} aria-hidden='true' />

            <div>
              <div className={`${s.heroStatusRow} ${s.heroStagger1}`}>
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

              <div className={`${s.heroNameRow} ${s.heroStagger2}`}>
                <h1 className={s.heroName}>{candidateProfile.alias}</h1>
                <span className={s.heroSeal}>{candidateProfile.handle}</span>
              </div>

              <p className={`${s.heroHeadline} ${s.heroStagger3}`}>{t("让大模型能力不止于“能聊”，而是")}{locale === "en" ? " " : ""}<em>{t("可验证、可控成本、可商业交付")}</em>{locale === "en" ? " " : ""}{t("的真实产品。")}</p>

              <p className={`${s.heroSummary} ${s.heroStagger4}`}>{candidateProfile.summary}</p>

              <div className={`${s.heroActions} ${s.heroStagger5}`}>
                <a href='#agent-lab' className={s.btnPrimary}>{t("体验 AI 实战能力演示 ")}<span className={s.btnArrowBounce} aria-hidden='true'>↓</span>
                </a>
                <button type='button' onClick={copyEmail} className={s.btnSecondary}>
                  {copied ? t("✓ 已复制邮箱") : t("✉ 复制邮箱")}
                </button>
                <a
                  href={candidateProfile.githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className={s.btnSecondary}>{t("GitHub 主页 ↗")}</a>
              </div>
            </div>

            <aside className={s.telemetryPanel} aria-label={t("核心亮点概览")}>
              <div className={s.telemetryScanline} aria-hidden='true' />

              <div className={s.telemetryHeader}>
                <div className={s.windowDots} aria-hidden='true'>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={s.telemetryCtrl}>
                  <span>
                    HIGHLIGHTS
                    <span className={s.telemetryCursor} aria-hidden='true' />
                  </span>
                  <button
                    type='button'
                    onClick={() => setFeedPaused(p => !p)}
                    className={s.telemetryPlayBtn}
                    aria-label={feedPaused ? t("恢复自动轮播") : t("暂停自动轮播")}>
                    {feedPaused ? t("▶ 播放") : t("⏸ 暂停")}
                  </button>
                </div>
              </div>

              <div className={s.telemetryFeed}>
                {HIGHLIGHTS_FEED.map((line, i) => {
                  const isActive = i === activeFeed
                  return (
                    <div
                      key={line.tag}
                      role='button'
                      tabIndex={0}
                      onClick={() => selectFeed(i)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          selectFeed(i)
                        }
                      }}
                      className={`${s.feedLine} ${isActive ? s.feedLineActive : ''}`}>
                      <span className={`${s.feedTag} ${i === 0 ? s.feedTagWarn : ''}`}>
                        [{line.tag}]
                      </span>
                      <span style={{ flex: 1 }}>{line.text}</span>
                      {isActive && (
                        <a
                          href={line.href}
                          onClick={e => e.stopPropagation()}
                          className={s.feedJumpLink}>
                          {line.cta}
                        </a>
                      )}
                      {isActive && !feedPaused && (
                        <span
                          key={`${activeFeed}-${feedCycle}`}
                          className={s.feedProgress}
                          aria-hidden='true'
                        />
                      )}
                    </div>
                  )
                })}
              </div>

              <div className={s.telemetryFooter}>
                <div className={s.miniStat}>
                  <strong>{compactStars(wechatStars)}</strong>
                  <span>WeChat Bot (#2)</span>
                </div>
                <div className={s.miniStat}>
                  <strong>{stats.totalStars}</strong>
                  <span>{t("个人库 Stars")}</span>
                </div>
                <div className={s.miniStat}>
                  <strong>{opalStars}</strong>
                  <span>OpalDesk Stars</span>
                </div>
              </div>
            </aside>
          </div>

          <Reveal variant='up' delay={120}>
            <div className={s.metricsStrip}>
              {heroMetrics.map((item, idx) => (
                <AnimatedMetric key={item.label + '-' + item.value} metric={item} index={idx} />
              ))}
            </div>
          </Reveal>
        </section>

        <ChapterDivider />
        <AgentLab stats={stats} />

        <ChapterDivider />
        <CommercialCases />

        <ChapterDivider />
        <OpenSourceMatrix stats={stats} />

        <ChapterDivider />
        <CapabilityMatrix onCopyEmail={copyEmail} emailCopied={copied} />
      </main>

      <Footer locale={locale} />

      {toast && (
        <div role='status' aria-live='polite' className={s.toast}>
          {toast}
        </div>
      )}
    </div>
  )
}

export default function AboutPage({ initialLocale }: { initialLocale: AboutLocale }) {
  return <AboutLocaleProvider initialLocale={initialLocale}><AboutPageContent /></AboutLocaleProvider>
}

export const getServerSideProps: GetServerSideProps<{ initialLocale: AboutLocale }> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('Vary', 'Accept-Language, Cookie')
  return { props: { initialLocale: resolveAboutLocale(req.cookies.about_locale, req.headers['accept-language']) } }
}
