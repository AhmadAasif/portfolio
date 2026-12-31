import Scene from '@/components/scene'

const projects = [
  {
    number: '01', name: 'PhishShield', category: 'Security · Machine learning',
    description: 'A web-based phishing URL detection system combining a Random Forest model with rule-based analysis.',
    stack: ['Python', 'Flask', 'scikit-learn', 'SQLite'],
    detail: '27 URL features', href: 'https://github.com/AhmadAasif/PhishShield', mark: 'PS',
  },
  {
    number: '02', name: 'NEXORA ERP', category: 'Mobile · Enterprise UI',
    description: 'A Flutter-based ERP mobile interface prototype, built around a clear, considered dashboard experience.',
    stack: ['Flutter', 'Dart'],
    detail: 'Frontend prototype · local/sample data', href: 'https://github.com/AhmadAasif/Nexora_ERP', mark: 'NX',
  },
]

const skills = ['Python', 'JavaScript', 'React', 'Flutter', 'Dart', 'Flask', 'scikit-learn', 'SQL', 'Git & GitHub']

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Ahmad Aasif S, home">A<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#work">Work</a><a href="#journey">Journey</a>
        </nav>
        <a className="nav-contact" href="#contact">Let&apos;s connect <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" /> DEVELOPER PORTFOLIO <span className="eyebrow-year">· 2026</span></p>
          <h1 id="hero-title">Making ideas<br />feel <span className="accent-word">real.</span></h1>
          <p className="hero-intro">I&apos;m Ahmad Aasif S — a developer drawn to thoughtful interfaces, useful software, and the details that make both feel right.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="text-link" href="#about">A little about me <span aria-hidden="true">↓</span></a></div>
          <div className="hero-meta"><span>OPEN TO CONNECTIONS</span><span className="meta-line" /><span>BUILDING WITH INTENTION</span></div>
        </div>
        <div className="hero-art" aria-label="An abstract, softly glowing blue 3D form" role="img">
          <div className="art-halo" /><div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" />
          <Scene />
          <div className="art-label"><span>FIG. 01</span><span>FORM IN MOTION</span></div>
          <div className="art-caption">Curiosity<br />in every layer.</div>
          <div className="art-crosshair" aria-hidden="true">+</div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-rule" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-band" id="about">
        <div className="section-wrap intro-grid">
          <p className="eyebrow section-index">01 / A LITTLE ABOUT ME</p>
          <div className="intro-content"><h2>Curious by nature.<br /><span className="muted">Intentional by design.</span></h2><p>I&apos;m an Information Technology student who enjoys taking a problem apart, finding the useful idea inside it, and shaping that into software people can actually use. Lately, that curiosity has taken me into web security and mobile product design.</p><a className="text-link" href="https://github.com/AhmadAasif" target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a></div>
          <div className="about-index"><span>IT</span><small>INFORMATION<br />TECHNOLOGY</small></div>
        </div>
      </section>

      <section className="skills-section section-wrap" aria-labelledby="skills-heading">
        <div className="section-head"><p className="eyebrow section-index">02 / MY TOOLKIT</p><h2 id="skills-heading">Tools I reach for<span className="accent-word">.</span></h2><p className="section-description">A growing toolkit shaped by the things I&apos;ve been building.</p></div>
        <div className="skills-list">{skills.map((skill, i) => <span className="skill-pill" key={skill}><span className="skill-number">0{i + 1}</span>{skill}<span className="skill-arrow" aria-hidden="true">↗</span></span>)}</div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-heading">
        <div className="section-wrap">
          <div className="section-head work-heading-row"><div><p className="eyebrow section-index">03 / SELECTED WORK</p><h2 id="work-heading">A couple of things<br />I&apos;ve been building<span className="accent-word">.</span></h2></div><p className="section-description">Two projects, each a chance to learn by making.</p></div>
          <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}>
            <div className={`project-visual project-visual-${project.number}`}><div className="project-grid-lines" /><span className="project-mark">{project.mark}</span><span className="project-visual-index">{project.number} — FEATURED</span><span className="project-visual-corner" aria-hidden="true">↗</span></div>
            <div className="project-info"><div className="project-topline"><span>{project.number} / {project.category}</span><span className="project-detail">{project.detail}</span></div><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-bottom"><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>View on GitHub <span aria-hidden="true">↗</span></a></div></div>
          </article>)}</div>
        </div>
      </section>

      <section className="journey-section section-wrap" id="journey" aria-labelledby="journey-heading">
        <div className="section-head"><p className="eyebrow section-index">04 / THE JOURNEY SO FAR</p><h2 id="journey-heading">Learning as I go<span className="accent-word">.</span></h2></div>
        <div className="timeline">
          <article className="timeline-entry"><span className="timeline-year">JUL 2026</span><span className="timeline-marker" /><div><h3>Technology Internship</h3><p className="timeline-place">Mumillion Digitech Private Limited</p><p className="timeline-copy">Internship · 15–30 July 2026</p></div><span className="timeline-count">01</span></article>
          <article className="timeline-entry"><span className="timeline-year">B.TECH</span><span className="timeline-marker" /><div><h3>Information Technology</h3><p className="timeline-place">B. S. Abdur Rahman Crescent Institute of Science and Technology</p><p className="timeline-copy">Undergraduate studies</p></div><span className="timeline-count">02</span></article>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-heading"><div className="section-wrap contact-inner"><p className="eyebrow section-index">05 / YOUR TURN</p><div className="contact-main"><h2 id="contact-heading">Have something<br />in mind<span className="accent-word">?</span></h2><p>I&apos;m always glad to meet thoughtful people and talk about what they&apos;re making.</p><a className="button button-primary" href="https://github.com/AhmadAasif" target="_blank" rel="noreferrer">Connect on GitHub <span aria-hidden="true">↗</span></a></div><div className="contact-side"><span className="contact-side-label">ELSEWHERE</span><a href="https://github.com/AhmadAasif" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><span className="contact-note">Email and other contact details coming soon.</span></div></div></section>

      <footer className="footer section-wrap"><a className="wordmark" href="#home" aria-label="Back to top">A<span>.</span></a><p>Designed with care. Built by Ahmad Aasif S.</p><a href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a></footer>
    </main>
  )
}
