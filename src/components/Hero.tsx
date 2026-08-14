import { useEffect, useRef, useState } from 'react'

type Vec3 = [number, number, number]
type Edge = [number, number]

interface WireShape {
  verts: Vec3[]
  edges: Edge[]
  cx: number
  cy: number
  size: number
  rx: number
  ry: number
  sx: number
  sy: number
  color: string
}

const EMBER = '255,90,46'
const CURRENT = '62,214,196'

const cubeVerts: Vec3[] = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
]
const cubeEdges: Edge[] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
]
const octaVerts: Vec3[] = [
  [0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
]
const octaEdges: Edge[] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
]

function makeShapes(): WireShape[] {
  return [
    { verts: cubeVerts, edges: cubeEdges, cx: 0.8, cy: 0.36, size: 100, rx: 0, ry: 0, sx: 0.26, sy: 0.34, color: EMBER },
    { verts: octaVerts, edges: octaEdges, cx: 0.16, cy: 0.64, size: 84, rx: 0, ry: 0, sx: -0.2, sy: 0.24, color: CURRENT },
    { verts: cubeVerts, edges: cubeEdges, cx: 0.58, cy: 0.8, size: 56, rx: 0, ry: 0, sx: 0.3, sy: -0.18, color: CURRENT },
  ]
}

function rotate(p: Vec3, ax: number, ay: number): Vec3 {
  const y1 = p[1] * Math.cos(ax) - p[2] * Math.sin(ax)
  const z1 = p[1] * Math.sin(ax) + p[2] * Math.cos(ax)
  const x2 = p[0] * Math.cos(ay) + z1 * Math.sin(ay)
  const z2 = -p[0] * Math.sin(ay) + z1 * Math.cos(ay)
  return [x2, y1, z2]
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = window.devicePixelRatio || 1
    const shapes = makeShapes()
    const mouse = { x: 0.5, y: 0.5 }
    let W = 0
    let H = 0
    let rafId = 0
    let t = 0

    function resize() {
      if (!canvas) return
      W = canvas.width = canvas.offsetWidth * dpr
      H = canvas.height = canvas.offsetHeight * dpr
    }

    function drawShape(s: WireShape) {
      if (!ctx) return
      const px = s.cx * W + (mouse.x - 0.5) * -30 * dpr
      const py = s.cy * H + (mouse.y - 0.5) * -30 * dpr
      const size = s.size * dpr
      const f = 3.2

      const projected = s.verts.map((v) => {
        const r = rotate(v, s.rx, s.ry)
        const scale = f / (f + r[2])
        return [px + r[0] * scale * size, py + r[1] * scale * size] as [number, number]
      })

      ctx.strokeStyle = `rgba(${s.color},0.55)`
      ctx.lineWidth = 1 * dpr
      ctx.beginPath()
      s.edges.forEach(([a, b]) => {
        const pa = projected[a]
        const pb = projected[b]
        ctx.moveTo(pa[0], pa[1])
        ctx.lineTo(pb[0], pb[1])
      })
      ctx.stroke()

      ctx.fillStyle = `rgba(${s.color},0.85)`
      projected.forEach(([x, y]) => {
        ctx.beginPath()
        ctx.arc(x, y, 1.6 * dpr, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    function drawGrid(time: number) {
      if (!ctx) return
      const spacing = 42 * dpr
      const offX = (mouse.x - 0.5) * -14 * dpr
      const offY = (mouse.y - 0.5) * -14 * dpr
      ctx.fillStyle = 'rgba(237,239,242,1)'
      for (let x = -spacing; x < W + spacing; x += spacing) {
        for (let y = -spacing; y < H + spacing; y += spacing) {
          const d = Math.sin((x + y) * 0.006 + time * 1.4)
          const alpha = 0.035 + Math.max(0, d) * 0.05
          ctx.globalAlpha = alpha
          ctx.beginPath()
          ctx.arc(x + offX, y + offY, 1 * dpr, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    function step() {
      if (!ctx) return
      t += 0.008
      ctx.fillStyle = '#0A0C10'
      ctx.fillRect(0, 0, W, H)
      drawGrid(t)
      shapes.forEach((s) => {
        s.rx += s.sx * 0.012
        s.ry += s.sy * 0.012
        drawShape(s)
      })
      rafId = requestAnimationFrame(step)
    }

    function handleMouseMove(e: MouseEvent) {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = (e.clientX - rect.left) / rect.width
      mouse.y = (e.clientY - rect.top) / rect.height
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('mousemove', handleMouseMove)

    if (!reduced) {
      rafId = requestAnimationFrame(step)
    } else {
      ctx.fillStyle = '#0A0C10'
      ctx.fillRect(0, 0, W, H)
      drawGrid(0)
      shapes.forEach((s) => drawShape(s))
    }

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <header className="hero">
      <canvas id="flow-canvas" ref={canvasRef} />
      <div className="hero-vignette" />
      <div className="hero-content">
        <div className="hero-eyebrow mono">Senior FX Artist/TD &amp; 3D Motion Designer</div>
        <h1 className="hero-title">Jordan</h1>
        <p className="hero-sub">
          A decade split between simulation-driven FX for feature film and 3D motion design — now
          building the procedural tools and synthetic pipelines that connect them.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <div className="k">Discipline</div>
            <div className="v">FX / TD / 3D Motion Design</div>
          </div>
          <div className="hero-meta-item">
            <div className="k">Toolset</div>
            <div className="v">Houdini · Maya · Nuke · Python</div>
          </div>
          <div className="hero-meta-item">
            <div className="k">Based</div>
            <div className="v">Atlanta, GA — open to relocation</div>
          </div>
        </div>
      </div>
      <div className={`scroll-cue mono${scrolled ? ' is-hidden' : ''}`}>
        <span className="ln" />
        Scroll
      </div>
    </header>
  )
}
