import { useEffect, useState } from 'react'
import { selectedProjects } from './data/selected'
import { profile } from './data/profile'
import { skillGroups, aboutFacts } from './data/content'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function ThemeIcon({ dark }) {
  return <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
}
function ProjectCard({ project }) {
  return (
    <article className="project" id={'case-' + project.id}>
      <div className="project__meta"><span>{project.category}</span><span className="status">{project.status}</span></div>
      <h3>{project.name}</h3>
      <p className="project__subtitle">{project.subtitle}</p>
      <p className="project__description">{project.tagline}</p>
      <ul className="technologies" aria-label={project.name + ' technologies'}>
        {project.tech.slice(0, 5).map(tech => <li key={tech}>{tech}</li>)}
      </ul>
      <div className="project__links">
        {project.demo && <a className="button primary small" href={project.demo} {...external}>{project.demoLabel || 'Open demo'} <span aria-hidden="true">↗</span></a>}
        {project.guide && <a className="button small" href={project.guide} {...external}>Replay guide <span aria-hidden="true">↗</span></a>}
        <a className="button small" href={project.repo} {...external}>Source code <span aria-hidden="true">↗</span></a>
      </div>
      <details className="project__details">
        <summary>Engineering details <span className="plus" aria-hidden="true">+</span></summary>
        <div className="details__body">
          {project.evaluation?.length > 0 && <><h4>Evidence &amp; evaluation</h4><ul>{project.evaluation.map(item => <li key={item}>{item}</li>)}</ul></>}
          {project.contribution?.length > 0 && <><h4>My contribution</h4><ul>{project.contribution.map(item => <li key={item}>{item}</li>)}</ul></>}
          {project.architecture?.length > 0 && <><h4>Architecture</h4><p>{project.architecture.join(' → ')}</p></>}
          {project.disclaimer && <p className="scope"><strong>Scope</strong> {project.disclaimer}</p>}
        </div>
      </details>
      {project.id === 'h2s-dosimeter' && <p className="scope short">Synthetic evaluation only; not safety-certified.</p>}
      {project.id === 'seriesweave' && <p className="scope short">Hosted statistics are live; AI traces are recorded.</p>}
      {project.id === 'vendorproof-ai' && <p className="scope short">Hosted supplier intake is disabled.</p>}
      {project.id === 'is-copilot' && <p className="scope short">Demo dataset; verify recommendations against official BIS sources.</p>}
    </article>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('raj-portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171717' : '#ffffff')
    try { localStorage.setItem('raj-portfolio-theme', theme) } catch {}
  }, [theme])
  const dark = theme === 'dark'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="header__inner">
          <a className="wordmark" href="#top" aria-label="Raj Aryan, home"><span className="monogram">RA</span><span>Raj Aryan</span></a>
          <nav aria-label="Main navigation">
            <a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a>
          </nav>
          <div className="header__actions"><a className="header-resume" href={profile.resume} {...external}>Résumé <span aria-hidden="true">↗</span></a><button className="theme-toggle" type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')}><ThemeIcon dark={dark}/></button></div>
        </div>
      </header>
      <main className="shell" id="main">
        <section className="intro" id="top" aria-labelledby="intro-title">
          <div className="intro__main">
            <p className="eyebrow">Applied AI &amp; software engineering</p>
            <h1 id="intro-title">Hi, I’m Raj.<br/>I build reliable AI systems.</h1>
            <p className="intro__copy">Electronics engineering student in Bengaluru. I work across retrieval, agentic systems, statistical intelligence and backend engineering—turning models into software people can inspect and use.</p>
            <div className="intro__actions"><a className="button primary" href="#work">Explore projects <span aria-hidden="true">↓</span></a><a className="button" href={profile.resume} {...external}>Résumé <span aria-hidden="true">↗</span></a><a className="button" href={profile.github} {...external}>GitHub <span aria-hidden="true">↗</span></a><a className="button" href={profile.linkedin} {...external}>LinkedIn <span aria-hidden="true">↗</span></a></div>
          </div>
          <aside className="intro__aside" aria-label="Profile">
            <span className="availability"><span aria-hidden="true" className="dot" />Open to paid internships</span>
            <dl><div><dt>Based in</dt><dd>{profile.location}</dd></div><div><dt>Focus</dt><dd>Applied AI · Backend · ML</dd></div><div><dt>Education</dt><dd>B.E. Electronics</dd></div></dl>
          </aside>
        </section>
        <section className="work" id="work" aria-labelledby="work-title">
          <div className="section-head"><div><h2 id="work-title">Selected work</h2><p>Six projects, from research to working applications.</p></div><a className="text-link" href={profile.github} {...external}>GitHub profile ↗</a></div>
          <div className="project-grid">{selectedProjects.map(project => <ProjectCard key={project.id} project={project}/>)}</div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about__bio"><h2 id="about-title">About me</h2><p>I’m interested in the engineering around AI: retrieval, evaluation, practical interfaces, and making failures visible. I build systems that expose their evidence and keep humans in control.</p><dl>{aboutFacts.filter(item => ['Education','Experience','Achievement'].includes(item.label)).map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div>
          <div id="skills"><h2>Technical toolkit</h2><div className="skills">{skillGroups.map(group => <section key={group.title}><h3>{group.title}</h3><p>{group.skills.join(' · ')}</p></section>)}</div></div>
        </section>
        <section className="contact" id="contact"><div><h2>Let’s work together.</h2><p>Open to applied AI, ML and software engineering internship opportunities.</p></div><a className="button primary" href={'mailto:' + profile.email}>Email me <span aria-hidden="true">↗</span></a></section>
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} Raj Aryan</span><div><a href={profile.github} {...external}>GitHub</a><a href={profile.linkedin} {...external}>LinkedIn</a><a href="#top">Back to top ↑</a></div></footer>
    </>
  )
}
