import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Grain from '../components/Grain'
import Nav from '../components/Nav'
import Reveal from '../components/Reveal'
import { VIMEO_FX_REEL_ID, VIMEO_TECH_ART_REEL_ID } from '../data/projects'

export default function ReelPage() {
  const [activeTab, setActiveTab] = useState<'fx' | 'tech-art'>('fx')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Grain />
      <Nav />

      <div className="reel-page-header">
        <a className="project-back" href="/">
          ← Back to Portfolio
        </a>
        <div className="project-eyebrow mono">Showreels</div>
        <h1 className="reel-page-title">Demo Reels</h1>
        <p className="reel-page-sub">
          Feature film simulation credits across water, fire, and destruction, alongside procedural toolsets and real-time technical art pipelines.
        </p>

        <div className="reel-tab-bar mono">
          <button
            type="button"
            className={`reel-tab-btn ${activeTab === 'fx' ? 'active' : ''}`}
            onClick={() => setActiveTab('fx')}
          >
            <span className="reel-tab-num">01</span>
            <span>FX Demo Reel</span>
            <span className="reel-tab-pill live">Available</span>
          </button>
          <button
            type="button"
            className={`reel-tab-btn ${activeTab === 'tech-art' ? 'active' : ''}`}
            onClick={() => setActiveTab('tech-art')}
          >
            <span className="reel-tab-num">02</span>
            <span>Technical Art Reel</span>
            <span className="reel-tab-pill dev">In Development</span>
          </button>
        </div>
      </div>

      <main className="reel-page-content">
        {/* ===================== 01. FX DEMO REEL ===================== */}
        <section id="fx-reel" className={`reel-showcase-section ${activeTab === 'fx' ? 'tab-visible' : 'tab-hidden'}`}>
          <Reveal className="section-head">
            <div>
              <div className="section-eyebrow">01 — Film &amp; VFX Simulation</div>
              <h2 className="section-title">FX Demo Reel</h2>
            </div>
            <div className="section-note">
              Shot-based FX simulation for major studio feature releases. FLIP fluids, volumetric pyro, and large-scale destruction.
            </div>
          </Reveal>

          <Reveal className="reel-player-wrap">
            <div className="reel-player-frame">
              <iframe
                src={`https://player.vimeo.com/video/${VIMEO_FX_REEL_ID}?autoplay=0&title=0&byline=0&portrait=0`}
                title="Jordan Walker — FX Demo Reel"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="reel-player-meta mono">
              <div className="reel-meta-item">
                <span className="k">ROLE</span>
                <span className="v">Senior FX Artist / TD</span>
              </div>
              <div className="reel-meta-item">
                <span className="k">TOOLSET</span>
                <span className="v">Houdini · Maya · Nuke · VEX · Python</span>
              </div>
              <div className="reel-meta-item">
                <span className="k">DISCIPLINES</span>
                <span className="v">FLIP · Pyro · RBD · Particles · Volumes</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ===================== 02. TECHNICAL ART REEL ===================== */}
        <section id="tech-art-reel" className={`reel-showcase-section ${activeTab === 'tech-art' ? 'tab-visible' : 'tab-hidden'}`}>
          <Reveal className="section-head">
            <div>
              <div className="section-eyebrow">02 — Real-Time &amp; Procedural Systems</div>
              <h2 className="section-title">Technical Art Reel</h2>
            </div>
            <div className="section-note">
              Real-time toolsets, geometry pipelines, algorithmic growth systems, and Unreal Engine integrations.
            </div>
          </Reveal>

          {VIMEO_TECH_ART_REEL_ID ? (
            <Reveal className="reel-player-wrap">
              <div className="reel-player-frame">
                <iframe
                  src={`https://player.vimeo.com/video/${VIMEO_TECH_ART_REEL_ID}?autoplay=0&title=0&byline=0&portrait=0`}
                  title="Jordan Walker — Technical Art Reel"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </Reveal>
          ) : (
            <Reveal className="reel-placeholder-box">
              <div className="reel-placeholder-badge mono">
                <span className="reel-placeholder-dot" />
                <span>Reel In Assembly</span>
              </div>
              <h3 className="reel-placeholder-title">Technical Art Reel Coming Soon</h3>
              <p className="reel-placeholder-desc">
                Currently cutting together project reels for real-time procedural pipelines, Unreal Engine 5 destruction toolsets, and procedural growth systems.
              </p>

              <div className="reel-placeholder-actions">
                <Link to="/#lab" className="reel-action-btn mono">
                  Explore Lab R&amp;D →
                </Link>
                <Link to="/play" className="reel-action-btn secondary mono">
                  View Personal Projects →
                </Link>
              </div>
            </Reveal>
          )}
        </section>
      </main>

      <div className="project-footer mono">
        <span>Atlanta, GA — Open to Vancouver / Montreal / Remote</span>
        <a href="mailto:jwalkervfx@gmail.com">jwalkervfx@gmail.com</a>
      </div>
    </>
  )
}
