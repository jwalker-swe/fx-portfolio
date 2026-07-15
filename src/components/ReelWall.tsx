import { Link } from 'react-router-dom'
import type { MotionProject } from '../data/projects'

interface ReelWallProps {
  projects: MotionProject[]
}

export default function ReelWall({ projects }: ReelWallProps) {
  const looped = [...projects, ...projects]

  return (
    <div className="reel-wall reveal in-view">
      <div className="reel-wall-label mono">Reel Wall — Motion Work</div>
      <div className="reel-track-wrap">
        <div className="reel-track">
          {looped.map((p, i) => (
            <Link className="reel-card" to={`/motion/${p.slug}`} key={`${p.slug}-${i}`}>
              <div className="reel-art" style={{ background: p.gradient }}>
                <span className="reel-glyph mono">{String((i % projects.length) + 1).padStart(2, '0')}</span>
              </div>
              <div className="reel-cap">
                <div className="reel-name">{p.shortTitle}</div>
                <div className="reel-type mono">{p.type}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
