import { courses, experience, projects, profile } from './content.js'

function TagList({ items }) {
  return (
    <ul className="tags" aria-label="Technologies and concepts">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

function CodeSpotlight() {
  return (
    <figure className="spotlight">
      <div className="spotlight-top">
        <span className="file-mark" aria-hidden="true">C++</span>
        <span>BankSim / CheckingAccount.h</span>
      </div>
      <pre aria-label="C plus plus class declaration excerpt"><code>
        <span className="code-comment">{'// BankSim account model\n'}</span>
        <span className="code-keyword">class</span>{' '}
        <span className="code-type">CheckingAccount</span>{'\n'}
        {'  : '}<span className="code-keyword">public</span>{' '}
        <span className="code-type">BankAccount</span>{' {\n  // …\n};'}
      </code></pre>
      <figcaption>
        <span>Object-oriented design</span>
        <a href="#bank-sim">See the project</a>
      </figcaption>
    </figure>
  )
}

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <figure className="site-preview">
        <img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} />
        <figcaption>{project.imageCaption}</figcaption>
      </figure>
    )
  }

  return (
    <div className={`project-visual visual-${project.id}`} aria-hidden="true">
      {project.diagram.map((item) => <span key={item}>{item}</span>)}
    </div>
  )
}

function ProjectCard({ project, featured = false }) {
  return (
    <article id={project.id} className={featured ? 'project project-featured' : 'project'}>
      <ProjectVisual project={project} />
      <div className="project-content">
        <p className="project-meta">{project.category}<span aria-hidden="true"> / </span>{project.date}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <TagList items={project.tags} />
        <details>
          <summary>Implementation details<span className="expand-mark" aria-hidden="true" /></summary>
          <ul className="implementation-list">
            {project.highlights.map(({ title, detail }) => (
              <li key={title}><strong>{title}</strong><p>{detail}</p></li>
            ))}
          </ul>
        </details>
        <div className="project-links">
          {project.links.map(({ label, url }) => <a key={url} href={url}>{label}</a>)}
        </div>
      </div>
    </article>
  )
}

export function App() {
  const [featured, ...otherProjects] = projects

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Christopher Flores, back to top">
            <span className="monogram" aria-hidden="true">CF</span>
            <span>Christopher Flores</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
          </nav>
          <a className="button button-small" href="#contact">Contact</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="availability"><span />Open to junior software engineering roles</p>
            <h1 id="hero-title">Christopher<br />Flores<span>.</span></h1>
            <p className="lede">I’m a computer science graduate in New York City. I build React applications, write C++ and Java, and have experience debugging software and troubleshooting the systems people rely on at work.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects</a>
              <a className="button" href={profile.github}>GitHub</a>
            </div>
          </div>
          <div className="hero-art"><CodeSpotlight /></div>
        </section>

        <section id="projects" className="section container" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Selected projects</h2>
            <p>Recent web development and earlier work in data structures, algorithms, and object-oriented design.</p>
          </div>
          <ProjectCard project={featured} featured />
          <div className="project-grid">
            {otherProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section id="experience" className="section container" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience</h2>
            <p>Software development, technical troubleshooting, and team management.</p>
          </div>
          <div className="experience-list">
            {experience.map(({ role, employer, period, highlights }) => (
              <article key={employer} className="experience-row">
                <div>
                  <h3>{role}</h3>
                  <p className="employer">{employer}</p>
                  <p className="date">{period}</p>
                </div>
                <ul>
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section container" aria-labelledby="education-title">
          <div className="section-heading">
            <h2 id="education-title">Education</h2>
          </div>
          <div className="education-grid">
            <div className="degree">
              <p className="degree-date">June 2026</p>
              <h3>B.A. in<br className="degree-break" /> Computer Science</h3>
              <p>CUNY Hunter College</p>
              <p className="honors">Daedalus Honors Program</p>
            </div>
            <div className="courses">
              <h3>Relevant coursework</h3>
              <dl>
                {courses.map(({ area, titles }) => (
                  <div key={area}>
                    <dt>{area}</dt>
                    <dd>{titles}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="container contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>I’m looking for a junior or entry-level software engineering role. If you’re hiring, I’d like to hear about your team and what you’re building.</p>
          </div>
          <div className="contact-links">
            <a className="button button-primary" href={`mailto:${profile.email}`}>Email me</a>
            <a className="button" href={profile.linkedin}>LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>Christopher Flores <span className="footer-divider">/</span> New York City</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  )
}
