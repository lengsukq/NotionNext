import { useAboutTranslation } from '@/lib/about-i18n'
import { Fragment, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Reveal from '@/components/Reveal'
import { commercialCases as raw_commercialCases, type CommercialCase } from '@/lib/profile'
import s from '@/styles/about.module.css'

type AspectKey = 'challenges' | 'architecture' | 'outcomes'

const raw_ASPECT_LABELS: { key: AspectKey; label: string }[] = [
  { key: 'architecture', label: '核心架构' },
  { key: 'challenges', label: '难点拆解' },
  { key: 'outcomes', label: '交付成果' }
]

const raw_CASE_VISUAL_META: Record<
  string,
  {
    flow: { label: string; tip: string }[]
    impactLabel: string
    impactValue: string
    impactPercent: number
  }
> = {
  'ai-saas': {
    flow: [
      { label: '流式生成', tip: '结构化模板边生成边计算进度，降低等待焦虑' },
      { label: '分块锁存', tip: '已完成模块实时落库，中断不丢失前序成果' },
      { label: '局部修复', tip: '仅针对缺失字段定向补全，省去整篇重写成本' },
      { label: '订阅计费', tip: '联动额度扣减、套餐升降级与支付回调核验' }
    ],
    impactLabel: '局部修复节省重生成开销',
    impactValue: '~72% 成本降幅',
    impactPercent: 72
  },
  'esports-bot': {
    flow: [
      { label: '意图分流', tip: '识别高频赛程问题走快速通道，跳过多余思考' },
      { label: '只读护栏', tip: '白名单字段脱敏，拦截隐私与越权查询' },
      { label: '兜底强查', tip: '检测模型偷懒未查库时自动触发本地兜底重查' },
      { label: '战报出图', tip: '结构化数据实时渲染为高清赛事战报卡发群' }
    ],
    impactLabel: '高频问答提速 & 幻觉率控制',
    impactValue: '+50% 提速 · 0 编造',
    impactPercent: 94
  },
  'cross-border-ops': {
    flow: [
      { label: '多方议价', tip: '支持买家与商家并发报价与状态机流转' },
      { label: '支付互斥', tip: '锁死并发扣款冲突，超时自动释放订单状态' },
      { label: '跨境履约', tip: '稳定集成身份核验、国际支付、物流与鉴定链路' },
      { label: 'AI 排障', tip: '异常告警自动采样日志与代码定位根因' }
    ],
    impactLabel: '线上突发故障定位提效',
    impactValue: '-85% 排查耗时',
    impactPercent: 85
  }
}

function CaseCard({ item }: { item: CommercialCase }) {
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const ASPECT_LABELS = localize(raw_ASPECT_LABELS)
  const CASE_VISUAL_META = localize(raw_CASE_VISUAL_META)

  const [aspect, setAspect] = useState<AspectKey>('architecture')
  const [activeNode, setActiveNode] = useState(0)
  const cardRef = useRef<HTMLElement>(null)
  const rafRef = useRef(0)
  const activeIdx = ASPECT_LABELS.findIndex(tab => tab.key === aspect)
  const meta = CASE_VISUAL_META[item.id]

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = cardRef.current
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
    <article ref={cardRef} onPointerMove={handleMove} className={s.caseCard}>
      <div className={s.caseTop}>
        <span className={s.caseIndex}>CASE / {item.index}</span>
        <span className={s.caseHighlight}>{item.highlightBadge}</span>
      </div>

      <h3 className={s.caseTitle}>{item.title}</h3>
      <p className={s.caseSub}>{item.subtitle}</p>
      <div className={s.caseRole}>{t("角色：")}{item.role}</div>
      <p className={s.caseSummary}>{item.summary}</p>

      {meta && (
        <>
          <div className={s.caseFlowStrip} aria-label={`${item.title}${t(" 核心数据流")}`}>
            {meta.flow.map((node, idx) => (
              <Fragment key={node.label}>
                <button
                  type='button'
                  onClick={() => setActiveNode(idx)}
                  onMouseEnter={() => setActiveNode(idx)}
                  className={`${s.caseFlowNode} ${activeNode === idx ? s.caseFlowNodeActive : ''}`}>
                  {node.label}
                </button>
                {idx < meta.flow.length - 1 && (
                  <span className={s.caseFlowArrow} aria-hidden='true'>
                    →
                  </span>
                )}
              </Fragment>
            ))}
          </div>
          <div
            style={{
              fontSize: 11.5,
              color: 'var(--soft)',
              marginTop: -8,
              marginBottom: 14,
              padding: '0 2px',
              minHeight: 34,
              lineHeight: 1.55
            }}>
            <strong style={{ color: 'var(--red)', fontWeight: 600 }}>
              {meta.flow[activeNode]?.label}：
            </strong>
            {meta.flow[activeNode]?.tip}
          </div>
        </>
      )}

      <div
        className={s.caseSwitch}
        style={{ '--switch-index': activeIdx } as CSSProperties}
        role='tablist'
        aria-label={`${item.title}${t(" 维度切换")}`}>
        <span className={s.caseSwitchPill} aria-hidden='true' />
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
        {item[aspect].map((point, idx) => (
          <li
            key={`${aspect}-${point}`}
            style={{ animationDelay: `${idx * 55}ms` }}>
            {point}
          </li>
        ))}
      </ul>

      {meta && (
        <div className={s.caseImpactBox}>
          <div className={s.caseImpactHead}>
            <span>{meta.impactLabel}</span>
            <span style={{ fontFamily: 'var(--mono)' }}>{meta.impactValue}</span>
          </div>
          <div className={s.caseImpactTrack}>
            <div className={s.caseImpactFill} style={{ width: `${meta.impactPercent}%` }} />
          </div>
        </div>
      )}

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
  const { t, localize, locale, setLocale } = useAboutTranslation()
  const commercialCases = localize(raw_commercialCases)

  return (
    <section id='commercial' className={s.section}>
      <Reveal variant='blur'>
        <div className={s.sectionHead}>
          <span className={s.chapterBadge}>
            <span className={s.chapterDot} />
            02 · PRODUCTION &amp; COMMERCIAL DELIVERY
          </span>
          <h2 className={s.sectionTitle}>{t("商业项目落地 · 从客户需求到生产闭环")}</h2>
          <p className={s.sectionSub}>{t("不仅能做 AI 原型验证，更具备直接面向海内外客户沟通需求、搭建多端 Monorepo / Clean Architecture 服务并负责线上商业化、支付安全与运维闭环的完整交付履历。")}</p>
        </div>
      </Reveal>

      <div className={s.commercialGrid}>
        {commercialCases.map((item, i) => (
          <Reveal key={item.id} variant='up' delay={i * 95}>
            <CaseCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
