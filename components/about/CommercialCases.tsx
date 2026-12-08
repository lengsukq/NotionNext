import { useState } from 'react'
import Reveal from '@/components/Reveal'
import { commercialCases, type CommercialCase } from '@/lib/profile'
import s from '@/styles/about.module.css'

type AspectKey = 'challenges' | 'architecture' | 'outcomes'

const ASPECT_LABELS: { key: AspectKey; label: string }[] = [
  { key: 'architecture', label: '核心架构' },
  { key: 'challenges', label: '难点拆解' },
  { key: 'outcomes', label: '交付成果' }
]

function CaseCard({ item }: { item: CommercialCase }) {
  const [aspect, setAspect] = useState<AspectKey>('architecture')

  return (
    <article className={s.caseCard}>
      <div className={s.caseTop}>
        <span className={s.caseIndex}>CASE / {item.index}</span>
        <span className={s.caseHighlight}>{item.highlightBadge}</span>
      </div>

      <h3 className={s.caseTitle}>{item.title}</h3>
      <p className={s.caseSub}>{item.subtitle}</p>
      <div className={s.caseRole}>角色：{item.role}</div>
      <p className={s.caseSummary}>{item.summary}</p>

      <div className={s.caseSwitch} role='tablist' aria-label={`${item.title} 维度切换`}>
        {ASPECT_LABELS.map(tab => (
          <button
            key={tab.key}
            type='button'
            role='tab'
            aria-selected={aspect === tab.key}
            onClick={() => setAspect(tab.key)}
            className={`${s.caseSwitchBtn} ${aspect === tab.key ? s.caseSwitchBtnActive : ''}`}>
            {tab.label}
          </button>
        ))}
      </div>

      <ul className={s.caseList}>
        {item[aspect].map(point => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className={s.stackRow}>
        {item.stack.map(tech => (
          <span key={tech} className={s.stackPill}>
            {tech}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function CommercialCases() {
  return (
    <section id='commercial' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            02 · PRODUCTION &amp; COMMERCIAL DELIVERY
          </span>
          <h2 className={s.sectionTitle}>商业项目落地 · 从客户需求到生产闭环</h2>
          <p className={s.sectionSub}>
            不仅能做 AI 原型验证，更具备直接面向海内外客户沟通需求、搭建多端 Monorepo / Clean Architecture 服务并负责线上商业化、支付安全与运维闭环的完整交付履历。
          </p>
        </div>
      </Reveal>

      <div className={s.commercialGrid}>
        {commercialCases.map((item, i) => (
          <Reveal key={item.id} variant='up' delay={i * 90}>
            <CaseCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
