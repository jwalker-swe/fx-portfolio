import { Link, Navigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { motionProjects } from '../data/projects'
import Nav from '../components/Nav'
import Grain from '../components/Grain'

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = motionProjects.findIndex((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (index === -1) {
    return <Navigate to="/" replace />
  }

  const project = motionProjects[index]
  const prev = motionProjects[(index - 1 + motionProjects.length) % motionProjects.length]
  const next = motionProjects[(index + 1) % motionProjects.length]

  return (
    <>
      <Grain />
      <Nav />

      <div className="project-header">
        <Link className="project-back" to="/#work">
          ← Motion &amp; Design Work
        </Link>
        <div className="project-eyebrow mono">{project.type}</div>
        <h1 className="project-title">{project.shortTitle}</h1>
        <p className="project-brief">{project.brief}</p>
        <div className="project-meta-row tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="media-grid">
        {project.media.map((tile) => (
          <div
            key={tile.label}
            className={`media-tile ${tile.size ?? ''} ${tile.isVideo ? 'video' : ''}`}
            style={{ background: tile.gradient }}
          >
            <span className="media-label mono">{tile.label}</span>
          </div>
        ))}
      </div>

      <div className="project-nav">
        <Link className="project-nav-link prev" to={`/motion/${prev.slug}`}>
          <div className="project-nav-label mono">← Previous Project</div>
          <div className="project-nav-row">
            <div className="project-nav-arrow">←</div>
            <div className="project-nav-title">{prev.title}</div>
          </div>
        </Link>
        <Link className="project-nav-link next" to={`/motion/${next.slug}`}>
          <div className="project-nav-label mono">Next Project →</div>
          <div className="project-nav-row">
            <div className="project-nav-title">{next.title}</div>
            <div className="project-nav-arrow">→</div>
          </div>
        </Link>
      </div>

      <div className="all-projects">
        <div className="all-projects-label mono">Jump To</div>
        <div className="all-projects-title">All Motion &amp; Design Projects</div>
        <div className="all-projects-grid">
          {motionProjects.map((p) =>
            p.slug === project.slug ? (
              <div className="all-projects-card current" key={p.slug}>
                <div className="all-projects-thumb" style={{ background: p.gradient }} />
                <div className="all-projects-info">
                  <div className="all-projects-name">{p.shortTitle}</div>
                  <div className="all-projects-type mono">Viewing</div>
                </div>
              </div>
            ) : (
              <Link className="all-projects-card" to={`/motion/${p.slug}`} key={p.slug}>
                <div className="all-projects-thumb" style={{ background: p.gradient }} />
                <div className="all-projects-info">
                  <div className="all-projects-name">{p.shortTitle}</div>
                  <div className="all-projects-type mono">{p.type}</div>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>

      <div className="project-footer mono">
        <span>Atlanta, GA — Open to Vancouver / Montreal / Remote</span>
        <a href="mailto:jwalkervfx@gmail.com">jwalkervfx@gmail.com</a>
      </div>
    </>
  )
}
