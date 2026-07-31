import { labProjects } from '../data/projects'
import Reveal from './Reveal'

export default function LabSection() {
  return (
    <section id="lab">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">03 — R&amp;D / Lab</div>
          <div className="section-title">Experiments &amp; Tools</div>
        </div>
        <div className="section-note">
          Self-directed technical work — procedural systems, simulation pipelines, and tools built
          between projects.
        </div>
      </Reveal>

      <div className="lab-grid">
        {labProjects.map((project) => (
          <Reveal key={project.id} className="lab-card">
            <div className="lab-tag mono">{project.status}</div>
            <h4 className="lab-title">{project.title}</h4>
            <p className="lab-desc">{project.description}</p>
			{project.link ? (
				<a className="lab-link" href={project.link}>
					<img className="lab-icon" src='/icons/github/GitHub_Lockup_White.svg'/>
				</a>
			): null }
            <div className="lab-params mono">
              {project.params.map((param) => (
                <div key={param.label}>
                  {param.label} <span className="v">{param.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
