import { useEffect, useRef, useState } from 'react'
import type { PlayProject } from '../data/projects'

interface CarouselItem {
  src: string
  isVideo: boolean
  isVimeo?: boolean
  thumbSrc?: string
}

function isVideoFile(filename: string) {
  return /\.(mp4|mov|webm)$/i.test(filename)
}

function buildItems(project: PlayProject): CarouselItem[] {
  const items: CarouselItem[] = []
  const vimeoId = project.vimeoId?.trim()

  if (vimeoId) {
    const vimeoUrl = vimeoId.startsWith('http')
      ? vimeoId
      : `https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`

    const thumb = project.dir && project.thumbnail
      ? `/personal_projects/${project.dir}/thumbnail/${encodeURIComponent(project.thumbnail)}`
      : undefined

    items.push({
      src: vimeoUrl,
      isVideo: true,
      isVimeo: true,
      thumbSrc: thumb,
    })
  }

  if (project.dir && project.thumbnail && !vimeoId) {
    items.push({
      src: `/personal_projects/${project.dir}/thumbnail/${encodeURIComponent(project.thumbnail)}`,
      isVideo: isVideoFile(project.thumbnail),
    })
  }

  for (const f of project.media ?? []) {
    items.push({
      src: `/personal_projects/${project.dir}/${encodeURIComponent(f)}`,
      isVideo: isVideoFile(f),
    })
  }
  return items
}

interface Props {
  project: PlayProject
  onClose: () => void
}

export default function PlayCarousel({ project, onClose }: Props) {
  const items = buildItems(project)
  const [current, setCurrent] = useState(0)
  const stripRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setCurrent((c) => Math.max(0, c - 1))
      if (e.key === 'ArrowRight') setCurrent((c) => Math.min(items.length - 1, c + 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [items.length, onClose])

  // scroll active strip item into view
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const active = strip.children[current] as HTMLElement | undefined
    active?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [current])

  const active = items[current]

  return (
    <div className="play-modal" onClick={onClose}>
      <div className="play-modal-backdrop" />
      <div className="play-modal-window" onClick={(e) => e.stopPropagation()}>

        <div className="play-modal-topbar">
          <div className="play-modal-title mono">{project.title}</div>
          <div className="play-modal-counter mono">{current + 1} / {items.length}</div>
          <button className="play-modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Main viewer */}
        <div className="play-modal-viewer" style={{ background: project.gradient }}>
          {active?.isVimeo ? (
            <iframe
              key={active.src}
              className="play-modal-media"
              src={active.src}
              title={project.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{ border: 0 }}
            />
          ) : active?.isVideo ? (
            <video
              key={active.src}
              className="play-modal-media"
              src={active.src}
              controls
              autoPlay
              playsInline
              preload="auto"
            />
          ) : active ? (
            <img
              key={active.src}
              className="play-modal-media"
              src={active.src}
              alt={project.title}
            />
          ) : null}

          {current > 0 && (
            <button className="play-modal-arrow left" onClick={() => setCurrent((c) => c - 1)}>
              ←
            </button>
          )}
          {current < items.length - 1 && (
            <button className="play-modal-arrow right" onClick={() => setCurrent((c) => c + 1)}>
              →
            </button>
          )}
        </div>

        {/* Strip */}
        {items.length > 1 && (
          <div className="play-strip" ref={stripRef}>
            {items.map((item, i) => (
              <button
                key={item.src}
                className={`play-strip-item${i === current ? ' active' : ''}`}
                onClick={() => setCurrent(i)}
              >
                {item.isVimeo ? (
                  item.thumbSrc ? (
                    <img src={item.thumbSrc} alt="" />
                  ) : (
                    <div className="play-strip-vimeo mono">Vimeo</div>
                  )
                ) : item.isVideo ? (
                  <video src={item.src} preload="metadata" muted playsInline />
                ) : (
                  <img src={item.src} alt="" />
                )}
                {item.isVideo && <span className="play-strip-play mono">▶</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
