import type { PosterEntry } from '../data/projects'

interface PosterWallProps {
  posters: PosterEntry[]
}

export default function PosterWall({ posters }: PosterWallProps) {
  const looped = [...posters, ...posters]

  return (
    <div className="poster-wall reveal in-view">
      <div className="poster-wall-label mono">Poster Wall — Projects Worked On</div>
      <div className="poster-track-wrap">
        <div className="poster-track">
          {looped.map((p, i) => (
            <div className="poster-card" key={`${p.file}-${i}`}>
              <div className="poster-art">
                <img src={`/posters/${p.file}`} alt={`${p.title} poster`} loading="lazy" />
              </div>
              <div className="poster-cap">
                <div className="poster-name">{p.title}</div>
                <div className="poster-yr mono">{p.type}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
