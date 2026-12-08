import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Reveal from '@/components/Reveal'
import {
  candidateProfile,
  engineeringPrinciples,
  skillDomains,
  type SkillDomain
} from '@/lib/profile'
import s from '@/styles/about.module.css'

function SkillCard({ domain }: { domain: SkillDomain }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <article ref={ref} className={s.skillCard}>
      <div className={s.skillCardTop}>
        <h3>{domain.title}</h3>
        <span>{domain.english}</span>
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
  onCopyEmail
}: {
  onCopyEmail: () => void
}) {
  return (
    <section id='capabilities' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            04 · TECHNICAL STACK &amp; PRINCIPLES
          </span>
          <h2 className={s.sectionTitle}>全栈技术图谱与工程原则</h2>
          <p className={s.sectionSub}>
            跨足 AI Agent 协议栈、服务端高并发调优、Web 复杂可视化渲染以及 macOS / Android 原生开发，以清晰边界与可观测验证驱动每一次交付。
          </p>
        </div>
      </Reveal>

      <div className={s.skillsGrid}>
        {skillDomains.map((domain, i) => (
          <Reveal key={domain.id} variant='up' delay={i * 80}>
            <SkillCard domain={domain} />
          </Reveal>
        ))}
      </div>

      <Reveal variant='up' delay={80}>
        <div className={s.commercialGrid} style={{ marginBottom: 18 }}>
          {engineeringPrinciples.map(item => (
            <article key={item.number} className={s.caseCard}>
              <div className={s.caseTop}>
                <span className={s.caseIndex}>PRINCIPLE / {item.number}</span>
                <span className={s.caseHighlight}>{item.english}</span>
              </div>
              <h3 className={s.caseTitle} style={{ fontSize: 20 }}>
                {item.title}
              </h3>
              <p className={s.caseSummary} style={{ marginBottom: 0 }}>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal variant='zoom' delay={100}>
        <div id='contact' className={s.contactCard}>
          <div>
            <span className={s.chapterBadge} style={{ color: '#e49480', marginBottom: 10 }}>
              OPEN TO OPPORTUNITIES · 求职与技术交流
            </span>
            <h3 className={s.contactTitle}>期待加入专注 AI Agent 与工程化落地的团队</h3>
            <p className={s.contactDesc}>
              意向方向：{candidateProfile.targetRoles.join(' / ')}。如果您正在寻找既熟悉大模型工具编排与工程可靠性，又能兼顾全栈与多端快速落地的工程师，欢迎随时邮件沟通或查阅代码仓库。
            </p>
            <div className={s.tagStrip}>
              <span>AI Agent 基建</span>
              <span>·</span>
              <span>全栈商业化交付</span>
              <span>·</span>
              <span>多端开源维护者</span>
            </div>
          </div>

          <div className={s.contactActions}>
            <button type='button' onClick={onCopyEmail} className={s.contactRow}>
              <span>✉ {candidateProfile.email}</span>
              <small>点击复制邮箱</small>
            </button>
            <a
              href={candidateProfile.githubUrl}
              target='_blank'
              rel='noreferrer'
              className={s.contactRow}>
              <span>⌘ github.com/lengsukq</span>
              <small>代表作 &amp; 11.5K+ 贡献 ↗</small>
            </a>
            <Link href='/posts' className={s.contactRow}>
              <span>❧ 浏览全部技术手记</span>
              <small>技术博客 ⟶</small>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
