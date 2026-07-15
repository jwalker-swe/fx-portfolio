import { skills, studios } from '../data/projects'
import Reveal from './Reveal'

export default function AboutSection() {
  return (
    <section id="about">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">04 — About</div>
          <div className="section-title">Background</div>
        </div>
      </Reveal>

      <div className="about-wrap">
        <Reveal className="about-text">
          <p>
            I&apos;m a <strong>Senior FX Artist and 3D Motion Designer</strong> with roughly ten
            years split between simulation-driven FX for feature film and shorter-form 3D motion
            work — building the moments audiences don&apos;t consciously notice, and the ones
            designed to grab them immediately.
          </p>
          <p>
            Lately I&apos;ve been moving that same problem-solving upstream: from hand-tuned shots
            toward the <strong>procedural systems, pipelines, and synthetic data tools</strong>{' '}
            that let both simulation and motion work scale. That means as much time in Python and
            node graphs as in the viewport.
          </p>
          <p>
            Outside of client work, I build for the sake of building — competitive-gaming
            analytics tools, procedural growth systems, and whatever technical itch needs
            scratching that week.
          </p>
          <div className="skills">
            {skills.map((skill) => (
              <span className="tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="studio-list">
          {studios.map((studio) => (
            <div className="studio-row" key={studio.name}>
              <span className="name">{studio.name}</span>
              <span className="role">{studio.role}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
