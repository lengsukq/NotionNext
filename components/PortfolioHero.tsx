import BLOG from '@/blog.config'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { projectsWithStats, type PortfolioProject } from '@/lib/portfolio'
import { statsDate, type GithubStats } from '@/lib/github-stats'
import s from '@/styles/portfolio.module.css'

const github = BLOG.GITHUB || 'https://github.com/lengsukq'

function Heading({ chapter, title, subtitle }: { chapter: string; title: string; subtitle: string }) {
  return (
    <Reveal variant='blur'>
      <div className={s.heading}>
        <span className={s.chapter}>{chapter}</span>
        <div>
          <i />
          <h2>{title}</h2>
          <i />
        </div>
        <p>{subtitle}</p>
      </div>
    </Reveal>
  )
}

function RepoLink({ p }: { p: PortfolioProject }) {
  return (
    <a className={s.link} href={p.url} target='_blank' rel='noreferrer'>
      观其详情 <span aria-hidden='true'>⟶</span>
    </a>
  )
}

function OpalFeature({ project, date }: { project: PortfolioProject; date: string }) {
  return (
    <article className={s.feature}>
      <div className={s.featureVisual}>
        <img
          src='/opal-light.jpg'
          alt='OpalDesk 多屏桌面工作站真实界面'
          width={1680}
          height={1052}
        />
        <div className={s.imageTop}>
          <span>卷一 · 桌面与移动</span>
        </div>
      </div>
      <div className={s.featureCopy}>
        <div className={s.meta}>
          <span>精选作品 / 01</span>
          <span title={`GitHub Stars · ${date}`}>☆ {project.stars}</span>
        </div>
        <h3>{project.displayName}</h3>
        <p className={s.tagline}>方寸之间，亦有广阔天地。</p>
        <p className={s.description}>{project.description}</p>
        <div className={s.bottom}>
          <span>{project.stack} · Android</span>
          <RepoLink p={project} />
        </div>
      </div>
    </article>
  )
}

function Product({ p, index }: { p: PortfolioProject; index: number }) {
  return (
    <article className={s.product}>
      <div className={`${s.visual} ${s[p.kind] || ''}`}>
        {p.kind === 'search' ? (
          <img
            src='/lucent-launcher.webp'
            alt='Lucent macOS 启动器真实界面'
            width={1760}
            height={1088}
            loading='lazy'
          />
        ) : p.kind === 'storage' ? (
          <div className={s.storageArt}>
            <img src='/lightisle-icon.png' alt='LightIsle 应用图标' width={512} height={512} loading='lazy' />
            <span>
              轻屿
              <small>LightIsle · Personal Cloud</small>
            </span>
          </div>
        ) : (
          <div className={s.terminalArt} aria-hidden='true'>
            <div>
              <i />
              <i />
              <i />
              <small>workspace</small>
            </div>
            <p>
              $ connect device
              <br />
              <span>✓ Workspace connected</span>
              <br />
              <span>✓ MCP ready</span>
              <br />
              $ agent.execute<span className={s.cursor}>▌</span>
            </p>
            <small>交互示意 · MCP</small>
          </div>
        )}
        <span className={s.visualLabel}>卷{['', '二', '三', '四'][index]}</span>
      </div>
      <div className={s.productCopy}>
        <div className={s.meta}>
          <span>{p.fork ? '开源二次开发' : p.stack}</span>
          <span>☆ {p.stars}</span>
        </div>
        <h3>{p.displayName}</h3>
        <p className={s.productTitle}>{p.title}</p>
        <p className={s.description}>{p.description}</p>
        <div className={s.bottom}>
          <RepoLink p={p} />
        </div>
      </div>
    </article>
  )
}

export function PortfolioHero({ stats }: { stats: GithubStats }) {
  const projects = projectsWithStats(stats)
  const opal = projects.find(p => p.repo === 'OpalDesk') || projects[0]
  const featuredCards = ['Lucent', 'LightIsle', 'coding-tools-mcp']
    .map(repo => projects.find(p => p.repo === repo))
    .filter((p): p is PortfolioProject => Boolean(p))
  const featuredSet = new Set([opal.repo, ...featuredCards.map(p => p.repo)])
  const otherProjects = projects.filter(p => !featuredSet.has(p.repo))

  return (
    <div className={s.shell}>
      <section id='about' className={s.about}>
        <Heading chapter='壹 · ABOUT' title='自序' subtitle='以技为笔，以产品为卷。' />
        <div className={s.aboutGrid}>
          <Reveal variant='left'>
            <div className={s.signature}>
              <div className={s.seal} aria-hidden='true'>
                LQ
              </div>
              <span className={s.signatureName}>lengsukq</span>
              <small>AI AGENT ENGINEER</small>
              <span className={s.signatureLine} />
              <p>
                编程铸就思维
                <br />
                思维成就编程
              </p>
            </div>
          </Reveal>
          <Reveal variant='right' delay={100}>
            <div className={s.bio}>
              <p className={s.eyebrow}>AI 应用开发 / Agent 工程 / 全栈开源实践</p>
              <h3>以所学，造所用。</h3>
              <p>
                我是 lengsukq，专注 AI 应用与 Agent 工程实践的全栈开发者，也是 开源项目 WeChat Bot 的核心第二贡献者。
              </p>
              <p>
                从跨设备 AI 开发网关、人工把关的自动化测试工作流，到 macOS / Android 原生效率工具与云端商业化 SaaS，我在持续打磨能真实落地的产品。
              </p>
              <div className={s.skills}>
                {['AI Agent', 'MCP', 'Python', 'TypeScript', 'Rust', 'Swift', 'Kotlin', 'Flutter'].map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
                <Link className={s.link} href='/about'>
                  进入 AI Agent 实力与介绍主页 <span>⟶</span>
                </Link>
                <a className={s.link} href={github} target='_blank' rel='noreferrer'>
                  访我的 GitHub <span>⟶</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id='projects' className={s.section}>
        <Heading chapter='贰 · WORKS' title='所作' subtitle='一件作品，便是一段探索的足迹。' />
        <Reveal variant='up'>
          <OpalFeature project={opal} date={statsDate(stats)} />
        </Reveal>
        <div className={s.grid}>
          {featuredCards.map((p, i) => (
            <Reveal key={p.repo} variant='up' delay={i * 100}>
              <Product p={p} index={i + 1} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className={s.moreHeading}>
            <h3>重点开源作品</h3>
            <a className={s.link} href={`${github}?tab=repositories`} target='_blank' rel='noreferrer'>
              全部仓库 <span>⟶</span>
            </a>
          </div>
        </Reveal>
        <div className={s.list}>
          {otherProjects.map((p, i) => (
            <Reveal key={p.repo} variant='up' delay={i * 60}>
              <a className={s.row} href={p.url} target='_blank' rel='noreferrer'>
                <span className={s.rowIndex}>{String(i + 5).padStart(2, '0')}</span>
                <div>
                  <h4>{p.displayName}</h4>
                  <p>{p.description}</p>
                </div>
                <span className={s.rowStack}>{p.stack}</span>
                <span className={s.rowStar}>☆ {p.stars >= 1000 ? `${Math.floor(p.stars / 100) / 10}K+` : p.stars}</span>
                <span className={s.rowArrow}>⟶</span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className={s.snapshot}>GitHub Stars 数据快照 · {statsDate(stats)} · 含核心贡献与二次开发仓库</p>
      </section>
      <div className={s.division} aria-hidden='true'>
        <span />
        ❧
        <span />
      </div>
    </div>
  )
}
