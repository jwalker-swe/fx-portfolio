import { useEffect, useState } from 'react'
import Grain from '../components/Grain'
import Nav from '../components/Nav'
import Reveal from '../components/Reveal'
import PlayCarousel from '../components/PlayCarousel'
import { playProjects } from '../data/projects'
import type { PlayProject } from '../data/projects'

function isVideoFile(filename: string) {
  return /\.(mp4|mov|webm)$/i.test(filename)
}

function isWebmFile(filename?: string) {
  return !!filename && /\.webm$/i.test(filename)
}

function thumbnailSrc(project: PlayProject) {
  if (!project.dir || !project.thumbnail) return null
  return `/personal_projects/${project.dir}/thumbnail/${encodeURIComponent(project.thumbnail)}`
}

export default function Play() {
  const [openProject, setOpenProject] = useState<PlayProject | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Preload any .webm files found in thumbnail or media array across playProjects
  useEffect(() => {
    const webmUrls: string[] = []

    for (const project of playProjects) {
      if (!project.dir) continue

      if (isWebmFile(project.thumbnail)) {
        const thumbUrl = thumbnailSrc(project)
        if (thumbUrl) webmUrls.push(thumbUrl)
      }

      if (project.media) {
        for (const file of project.media) {
          if (isWebmFile(file)) {
            webmUrls.push(`/personal_projects/${project.dir}/${encodeURIComponent(file)}`)
          }
        }
      }
    }

    const createdLinks: HTMLLinkElement[] = []
    webmUrls.forEach((url) => {
      if (!document.querySelector(`link[rel="preload"][href="${url}"]`)) {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'video'
        link.type = 'video/webm'
        link.href = url
        document.head.appendChild(link)
        createdLinks.push(link)
      }
    })

    return () => {
      createdLinks.forEach((link) => {
        if (link.parentNode) {
          link.parentNode.removeChild(link)
        }
      })
    }
  }, [])

  // lock body scroll while carousel is open
  useEffect(() => {
    document.body.style.overflow = openProject ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [openProject])

  return (
    <>
      <Grain />
      <Nav />

      <div className="play-header">
        <a className="project-back" href="/">
          ← Back to Portfolio
        </a>
        <div className="project-eyebrow mono">Personal Work</div>
        <h1 className="play-title">Play</h1>
        <p className="play-sub">
          Non-standard format projects, side projects, experiments, and tools built for production or fun.
        </p>
      </div>

      <div className="play-grid-wrap">
        {playProjects.map((project, i) => {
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

      <div className="project-footer mono">
        <span>Atlanta, GA — Open to Vancouver / Montreal / Remote</span>
        <a href="mailto:jwalkervfx@gmail.com">jwalkervfx@gmail.com</a>
      </div>

      {openProject && (
        <PlayCarousel project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  )
}
