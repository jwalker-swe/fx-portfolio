import { filmProjects, posters, VIMEO_FX_REEL_ID } from '../data/projects'
import { useReelModal } from '../context/ReelModalContext'
import Reveal from './Reveal'
import PosterWall from './PosterWall'

export default function WorkSection() {
  const { openReel } = useReelModal()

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

      <Reveal className="reel-cta">
        <button className="reel-trigger mono" type="button" onClick={() => openReel(VIMEO_FX_REEL_ID)}>
          View FX Demo Reel
        </button>
      </Reveal>

      <div className="work-grid">
        {filmProjects.map((project, i) => (
          <Reveal key={project.id} className="work-card">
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
          </Reveal>
        ))}
      </div>

      <PosterWall posters={posters} />
    </section>
  )
}
