import type React from 'react'
import { filmProjects, posters, VIMEO_FX_REEL_ID } from '../data/projects'
import { useReelModal } from '../context/ReelModalContext'
import Reveal from './Reveal'
import PosterWall from './PosterWall'

export default function WorkSection() {
  const { openReel } = useReelModal()

  const handleGridClick = () => {
    openReel(VIMEO_FX_REEL_ID)
  }

  const handleGridKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openReel(VIMEO_FX_REEL_ID)
    }
  }

  return (
    <section id="work">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">01 — FX Work</div>
          <div className="section-title">Feature Film Credits</div>
        </div>
        <div className="section-note">
          Shot-based FX work across water, fire, and destruction simulation for major studio
          releases.
        </div>
      </Reveal>

      <Reveal
        className="work-grid-container"
        role="button"
        tabIndex={0}
        onClick={handleGridClick}
        onKeyDown={handleGridKeyDown}
        aria-label="Play FX Demo Reel — Click grid to watch"
      >
        <div className="work-grid">
          {filmProjects.map((project, i) => (
            <div key={project.id} className="work-card">
              <div className="work-visual">
                <img className="tile-img" src={`/posters/${project.posterFile}`} alt={`${project.title} poster`} />
                <div className="scanlabel mono">Reel — {project.tags[0]}</div>
              </div>
              <div className="work-info">
                <div className="work-index mono">Project {String(i + 1).padStart(2, '0')}</div>
                <h3 className="work-title">{project.title}</h3>
                <div className="work-studio mono">{project.studio}</div>
                <p className="work-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="work-grid-bar mono">
          <div className="work-grid-bar-left">
            <span className="work-grid-bar-dot" aria-hidden="true" />
            <span>FX Demo Reel — Click anywhere to play</span>
          </div>
          <span className="work-grid-bar-arrow" aria-hidden="true">▶</span>
        </div>

        <div className="work-grid-overlay" aria-hidden="true">
          <div className="work-grid-badge">
            <div className="work-grid-badge-icon">▶</div>
            <div className="work-grid-badge-content">
              <div className="work-grid-badge-title mono">Watch FX Demo Reel</div>
              <div className="work-grid-badge-sub mono">Click anywhere to play</div>
            </div>
          </div>
        </div>
      </Reveal>

      <PosterWall posters={posters} />
    </section>
  )
}
