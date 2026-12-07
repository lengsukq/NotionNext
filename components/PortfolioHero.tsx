import BLOG from '@/blog.config'
import { useState } from 'react'
import Reveal from '@/components/Reveal'
import { projects, snapshotDate } from '@/lib/portfolio'
import s from '@/styles/portfolio.module.css'

const names: Record<string,string> = {'coding-tools-mcp':'Coding Tools MCP','romance-hub':'锦书','ParaphrasingToolClient':'Paraphrasing Tool','edgeflow':'EdgeFlow','cloudwatch-ai-alert':'CloudWatch AI Alert'}
type Project = typeof projects[number]
const name = (p:Project) => names[p.repo] || p.repo
const github = BLOG.GITHUB || 'https://github.com/lengsukq'

function Heading({chapter,title,subtitle}:{chapter:string;title:string;subtitle:string}) {
  return <Reveal variant='blur'><div className={s.heading}><span className={s.chapter}>{chapter}</span><div><i/><h2>{title}</h2><i/></div><p>{subtitle}</p></div></Reveal>
}
function RepoLink({p}:{p:Project}) {
  return <a className={s.link} href={p.url} target='_blank' rel='noreferrer'>观其详情 <span aria-hidden='true'>⟶</span></a>
}
function OpalFeature() {
  const [mode,setMode]=useState<'dark'|'light'>('light')
  const p=projects[0]
  return <article className={s.feature}>
    <div className={s.featureVisual}>
      <img key={mode} src={mode==='dark'?'/opal-workstation.jpg':'/opal-light.jpg'} alt={'OpalDesk '+(mode==='dark'?'深色':'浅色')+'桌面工作站真实界面'} width={1680} height={1052} loading='lazy'/>
      <div className={s.imageTop}><span>卷一 · 桌面与移动</span><div className={s.switch} aria-label='预览界面主题'>{(['light','dark'] as const).map(m=><button key={m} type='button' aria-pressed={m===mode} onClick={()=>setMode(m)}>{m==='light'?'浅色':'深色'}</button>)}</div></div>
    </div>
    <div className={s.featureCopy}><div className={s.meta}><span>精选作品 / 01</span><span title={'GitHub Stars · '+snapshotDate}>☆ {p.stars}</span></div><h3>OpalDesk</h3><p className={s.tagline}>方寸之间，亦有广阔天地。</p><p className={s.description}>免 Root 的 Android 多显示器工作站，让手机与平板拥有多窗口桌面、独立输入与跨设备投屏体验。</p><div className={s.bottom}><span>{p.stack} · Android</span><RepoLink p={p}/></div></div>
  </article>
}
function Product({p,index}:{p:Project;index:number}) {
  return <article className={s.product}>
    <div className={s.visual+' '+s[p.kind]}>
      {p.kind==='search'?<img src='/lucent-launcher.webp' alt='Lucent macOS 启动器真实界面' width={1760} height={1088} loading='lazy'/>:p.kind==='storage'?<div className={s.storageArt}><img src='/lightisle-icon.png' alt='LightIsle 应用图标' width={512} height={512} loading='lazy'/><span>轻屿<small>LightIsle · Personal Cloud</small></span></div>:<div className={s.terminalArt} aria-hidden='true'><div><i/><i/><i/><small>workspace</small></div><p>$ connect device<br/><span>✓ Workspace connected</span><br/><span>✓ MCP ready</span><br/>$ agent.execute<span className={s.cursor}>▌</span></p><small>交互示意 · MCP</small></div>}
      <span className={s.visualLabel}>卷{['','二','三','四'][index]}</span>
    </div>
    <div className={s.productCopy}><div className={s.meta}><span>{p.fork?'开源二次开发':p.stack}</span><span>☆ {p.stars}</span></div><h3>{name(p)}</h3><p className={s.productTitle}>{p.title}</p><p className={s.description}>{p.description}</p><div className={s.bottom}><RepoLink p={p}/></div></div>
  </article>
}
export function PortfolioHero() {
  return <div className={s.shell}>
    <section id='about' className={s.about}>
      <Heading chapter='壹 · ABOUT' title='自序' subtitle='以技为笔，以产品为卷。'/>
      <div className={s.aboutGrid}>
        <Reveal variant='left'><div className={s.signature}><div className={s.seal} aria-hidden='true'>冷苏</div><span className={s.signatureName}>{BLOG.AUTHOR}</span><small>独立开发者 · LENGSU</small><span className={s.signatureLine}/><p>编程铸就思维<br/>思维成就编程</p></div></Reveal>
        <Reveal variant='right' delay={100}><div className={s.bio}><p className={s.eyebrow}>全栈开发 / 独立产品 / 开源实践</p><h3>以所学，造所用。</h3><p>我是一名全栈开发者，也是一名独立产品创作者。喜欢探索技术与日常生活的交集，将复杂的技术变成自然、实用的软件。</p><p>从移动应用、桌面工具到个人云与 AI 自动化，我在持续实践，也在这本手记中记录所得所思。</p><div className={s.skills}>{['Swift','Kotlin','Flutter','TypeScript','Java','Go','Python','MCP'].map(t=><span key={t}>{t}</span>)}</div><a className={s.link} href={github} target='_blank' rel='noreferrer'>访我的 GitHub <span>⟶</span></a></div></Reveal>
      </div>
    </section>
    <section id='projects' className={s.section}>
      <Heading chapter='贰 · WORKS' title='所作' subtitle='一件作品，便是一段探索的足迹。'/>
      <Reveal variant='up'><OpalFeature/></Reveal>
      <div className={s.grid}>{projects.slice(1,4).map((p,i)=><Reveal key={p.repo} variant='up' delay={i*100}><Product p={p} index={i+1}/></Reveal>)}</div>
      <Reveal><div className={s.moreHeading}><h3>其他作品</h3><a className={s.link} href={github+'?tab=repositories'} target='_blank' rel='noreferrer'>全部仓库 <span>⟶</span></a></div></Reveal>
      <div className={s.list}>{projects.slice(4).map((p,i)=><Reveal key={p.repo} variant='up' delay={i*60}><a className={s.row} href={p.url} target='_blank' rel='noreferrer'><span className={s.rowIndex}>0{i+5}</span><div><h4>{name(p)}</h4><p>{p.description}</p></div><span className={s.rowStack}>{p.stack}</span><span className={s.rowStar}>☆ {p.stars}</span><span className={s.rowArrow}>⟶</span></a></Reveal>)}</div>
      <p className={s.snapshot}>GitHub Stars 数据快照 · {snapshotDate} · 含二次开发仓库</p>
    </section>
    <div className={s.division} aria-hidden='true'><span/>❧<span/></div>
  </div>
}
