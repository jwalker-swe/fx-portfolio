import { useEffect, useState } from 'react'
import { playProjects } from '../data/projects'
import type { PlayProject } from '../data/projects'
import Reveal from './Reveal'
import PlayCarousel from './PlayCarousel'

function isVideoFile(filename: string) {
  return /\.(mp4|mov|webm)$/i.test(filename)
}

function thumbnailSrc(project: PlayProject) {
  if (!project.dir || !project.thumbnail) return null
  return `/personal_projects/${project.dir}/thumbnail/${encodeURIComponent(project.thumbnail)}`
}

export default function PlaySection() {
  const [openProject, setOpenProject] = useState<PlayProject | null>(null)
  const featuredProjects = playProjects.slice(0, 3)

  // lock body scroll while carousel modal is open
  useEffect(() => {
    document.body.style.overflow = openProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [openProject])

  return (
    <section id="play">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">02 — Personal Work</div>
          <div className="section-title">Non-Standard Format &amp; Personal Projects</div>
        </div>
        <div className="section-note">
          Independent cinematic FX, simulation stress-tests, and personal animation projects.
        </div>
      </Reveal>

      <div className="play-grid-3">
        {featuredProjects.map((project, i) => {
          const src = thumbnailSrc(project)
          const hasMedia = !!src
          return (
            <Reveal
              key={project.id}
              className={`play-card${hasMedia ? ' play-card-clickable' : ''}`}
              onClick={hasMedia ? () => setOpenProject(project) : undefined}
            >
              <div className="play-card-visual" style={{ background: project.gradient }}>
                {src && isVideoFile(project.thumbnail!) ? (
                  <video
                    className="play-card-video"
                    src={src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                ) : src ? (
                  <img className="play-card-video" src={src} alt={project.title} />
                ) : null}
                <span className="play-card-index mono">0{i + 1}</span>
                {hasMedia && <span className="play-card-open-hint mono">Click to view</span>}
              </div>

              <div className="play-card-body">
                <div className="play-card-meta">
                  <span className="play-tag mono" data-status={project.status}>
                    {project.status}
                  </span>
                  <span className="play-year mono">{project.year}</span>
                </div>
                <h3 className="play-card-title">{project.title}</h3>
                <p className="play-card-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <a
                    className="play-card-link mono"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Project →
                  </a>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="play-more-cta">
        <a className="play-more-link mono" href="/play">
          View All ({playProjects.length}) →
        </a>
      </Reveal>

      {openProject && (
        <PlayCarousel project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  )
}
