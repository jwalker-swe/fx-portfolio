import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

interface ReelModalContextValue {
  openReel: (vimeoId: string) => void
}

const ReelModalContext = createContext<ReelModalContextValue | null>(null)

export function useReelModal(): ReelModalContextValue {
  const ctx = useContext(ReelModalContext)
  if (!ctx) throw new Error('useReelModal must be used within ReelModalProvider')
  return ctx
}

export function ReelModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [vimeoId, setVimeoId] = useState('')
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const openReel = useCallback((id: string) => {
    if (!id) {
      alert('This reel is not set up yet — add a Vimeo video ID for this button in src/data/projects.ts.')
      return
    }
    setVimeoId(id)
    setOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeReel = useCallback(() => {
    setOpen(false)
    setVimeoId('')
    document.body.style.overflow = ''
  }, [])

  useEffect(() => {
    if (!open) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeReel()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, closeReel])

  const src = open && vimeoId ? `https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0` : ''

  return (
    <ReelModalContext.Provider value={{ openReel }}>
      {children}
      <div className={`reel-modal ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="reel-modal-backdrop" onClick={closeReel} />
        <div className="reel-modal-window">
          <button className="reel-modal-close" type="button" aria-label="Close demo reel" onClick={closeReel}>
            ✕
          </button>
          <div className="reel-modal-embed">
            {open && <iframe ref={iframeRef} src={src} title="Demo Reel" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />}
          </div>
        </div>
      </div>
    </ReelModalContext.Provider>
  )
}
