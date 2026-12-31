import HeroOrb from '@/components/hero-orb'

const skills = ['Python', 'JavaScript', 'HTML', 'CSS', 'React', 'Flutter', 'Flask', 'Machine Learning', 'SQL', 'Git', 'GitHub']

const projects = [
  {
    number: '01', name: 'PhishShield', category: 'Security · Machine Learning', icon: '◈',
    description: 'A web-based phishing URL detection system combining a scikit-learn Random Forest model, rule-based analysis, and 27 URL features backed by SQLite.',
    stack: ['Python', 'Flask', 'scikit-learn', 'SQLite', '27 URL features'],
    href: 'https://github.com/AhmadAasif/PhishShield',
  },
  {
    number: '02', name: 'NEXORA ERP', category: 'Mobile · Frontend Prototype', icon: '▣',
    description: 'A Flutter-based enterprise ERP mobile UI prototype built around a clear dashboard experience using local/sample data; frontend only.',
    stack: ['Flutter', 'Local/sample data', 'Frontend only'],
    href: 'https://github.com/AhmadAasif/Nexora_ERP',
  },
]

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Ahmad Aasif S, home">A<span>.</span></a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Journey</a>
        </nav>
        <a className="nav-contact" href="#contact">Let&apos;s connect <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="live-dot" /> DEVELOPER PORTFOLIO <span className="eyebrow-year">· 2026</span></p>
              <span className="role-chip"><span aria-hidden="true">⌘</span> Full-Stack Developer <i /> AI &amp; ML Enthusiast</span>
              <h1 id="hero-title">Ahmad Aasif S<span className="accent-word">.</span></h1>
              <p className="hero-intro">I&apos;m a developer drawn to thoughtful interfaces, useful software, and the details that make both feel right.</p>
              <div className="hero-actions"><a className="button button-primary" href="#projects">Explore Projects <span aria-hidden="true">↘</span></a><a className="button button-secondary" href="#contact">Contact Me <span aria-hidden="true">↗</span></a></div>
              <div className="hero-meta"><span>BUILDING WITH INTENTION</span><span className="meta-line" /><span>BASED IN INDIA</span></div>
            </div>
            <div className="hero-art"><div className="art-halo" /><div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" /><HeroOrb /><span className="art-label">FIG. 01 <span>FORM IN MOTION</span></span><span className="art-caption">Curiosity<br />in every layer.</span><span className="art-crosshair" aria-hidden="true">+</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-rule" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-copy"><p className="eyebrow section-index">01 / ABOUT</p><h2>Curious by nature.<br /><span className="muted">Intentional by design.</span></h2><p>I&apos;m an Information Technology student who enjoys taking a problem apart, finding the useful idea inside it, and shaping that into software people can actually use. Lately, that curiosity has taken me into web security and mobile product design.</p><a className="inline-link" href="https://github.com/AhmadAasif" target="_blank" rel="noopener noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a></div>
          <aside className="skills-card" id="skills"><p className="eyebrow section-index">02 / SKILLS</p><h2>Technologies &amp; tools</h2><ul className="skill-list" aria-label="Known technologies">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></aside>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-heading">
          <div className="section-wrap">
            <div className="section-heading"><div><p className="eyebrow section-index">03 / SELECTED WORK</p><h2 id="projects-heading">Projects I&apos;ve been building<span className="accent-word">.</span></h2></div><p>Two projects, each a chance to learn by making.</p></div>
            <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className={`project-art project-art-${project.number}`}><span className="project-art-index">{project.number} — FEATURED</span><span className="project-icon" aria-hidden="true">{project.icon}</span><span className="project-art-glow" /></div><div className="project-body"><p className="project-category">{project.category}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul className="tag-list" aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul><a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a></div></article>)}</div>
          </div>
        </section>

        <section className="journey-section section-wrap" id="experience" aria-label="Experience and education">
          <div className="journey-card"><p className="eyebrow section-index">04 / EXPERIENCE</p><h2>Internship</h2><p className="journey-date">15–30 July 2026</p><h3>Mumillion Digitech Private Limited</h3><p className="journey-copy">Internship</p></div>
          <div className="journey-card" id="education"><p className="eyebrow section-index">05 / EDUCATION</p><h2>Academic background</h2><p className="journey-date">B.TECH</p><h3>Information Technology</h3><p className="journey-copy">B. S. Abdur Rahman Crescent Institute of Science and Technology</p></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="contact-copy"><p className="eyebrow section-index">06 / CONTACT</p><h2>Let&apos;s connect<span className="accent-word">.</span></h2><p>I&apos;m always glad to meet thoughtful people and talk about what they&apos;re making.</p></div><a className="github-card" href="https://github.com/AhmadAasif" target="_blank" rel="noopener noreferrer"><span><small>ELSEWHERE</small><strong>GitHub Profile</strong><em>github.com/AhmadAasif</em></span><span className="github-arrow" aria-hidden="true">↗</span></a><p className="contact-note">Email and other contact details can be added here when ready.</p></div></section>
      </main>

      <footer className="footer section-wrap"><a className="wordmark" href="#home" aria-label="Back to top">A<span>.</span></a><p>Built with care by Ahmad Aasif S.</p><a href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a></footer>
    </>
  )
}
