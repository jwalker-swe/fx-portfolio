import { useEffect } from 'react'
import Grain from '../components/Grain'
import Nav from '../components/Nav'
import Reveal from '../components/Reveal'
import { labProjects } from '../data/projects'

export default function Lab() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Grain />
      <Nav />

      <div className="lab-page-header">
        <a className="project-back" href="/">
          ← Back to Portfolio
        </a>
        <div className="project-eyebrow mono">03 — R&amp;D / Lab</div>
        <h1 className="lab-page-title">Lab</h1>
        <p className="lab-page-sub">
          Self-directed technical work — procedural systems, simulation pipelines, real-time toolsets, and engineering experiments built between production projects.
        </p>
      </div>

      <div className="lab-page-content">
        <div className="lab-grid">
          {labProjects.map((project) => (
            <Reveal key={project.id} className="lab-card">
              <div className="lab-tag mono">{project.status}</div>
              <h3 className="lab-title">{project.title}</h3>
              <p className="lab-desc">{project.description}</p>
              {project.link ? (
                <div style={{ margin: '14px 0 8px' }}>
                  <a
                    className="lab-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <img className="lab-icon" src="/icons/github/GitHub_Lockup_White.svg" alt="GitHub" />
                  </a>
                </div>
              ) : null}
              <div className="lab-params mono">
                {project.params.map((param) => (
                  <div key={param.label}>
                    {param.label} <span className="v">{param.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="project-footer mono">
        <span>Atlanta, GA — Open to Vancouver / Montreal / Remote</span>
        <a href="mailto:jwalkervfx@gmail.com">jwalkervfx@gmail.com</a>
      </div>
    </>
  )
}
