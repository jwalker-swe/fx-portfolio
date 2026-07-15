import { Link } from 'react-router-dom'
import { motionProjects, VIMEO_MOTION_REEL_ID } from '../data/projects'
import { useReelModal } from '../context/ReelModalContext'
import Reveal from './Reveal'
import ReelWall from './ReelWall'

export default function MotionSection() {
  const { openReel } = useReelModal()

  return (
    <section id="motion">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">02 — 3D Motion Design</div>
          <div className="section-title">Motion &amp; Design Work</div>
        </div>
        <div className="section-note">
          Short-form 3D motion pieces — brand campaigns, commercials, and procedural motion
          graphics.
        </div>
      </Reveal>

      <Reveal className="reel-cta">
        <button className="reel-trigger mono" type="button" onClick={() => openReel(VIMEO_MOTION_REEL_ID)}>
          View Motion Reel
        </button>
      </Reveal>

      <div className="motion-grid">
        {motionProjects.map((project) => (
          <Reveal key={project.slug} className="motion-card-wrap">
            <Link to={`/motion/${project.slug}`} className="motion-card">
              <div className="motion-visual">
                <div className="tile" style={{ background: project.gradient }} />
                <div className="scanlabel mono">Reel — {project.type}</div>
              </div>
              <div className="motion-info">
                <h4 className="motion-title">{project.title}</h4>
                <p className="motion-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="motion-view mono" style={{ marginTop: 14 }}>
                  View Project →
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <ReelWall projects={motionProjects} />
    </section>
  )
}
