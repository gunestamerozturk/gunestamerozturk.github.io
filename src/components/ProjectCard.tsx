import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../types'
import { AutomationFlow } from './AutomationFlow'

export function ProjectCard({ project }: { project: Project }) {
  const { id, name, problem, description, technologies, method, steps, accentStep, repositories, status } = project
  return (
    <article className="project-card" aria-labelledby={id}>
      <div className="project-intro">
        <AutomationFlow steps={steps} accentStep={accentStep} />
        <div className="project-copy">
          <h3 id={id}>{name}</h3>
          {status && <p className="project-status">{status}</p>}
          <p className="project-problem">{problem}</p>
          <p className="project-description">{description}</p>
        </div>
      </div>
      <p className="project-method"><strong>Yöntem</strong> {method}</p>
      <div className="project-tag-area">
        <ul className="project-tags" aria-label="Kullanılan teknolojiler">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <div className="project-links">
        {repositories.length > 0 ? repositories.map(({ label, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer"
            aria-label={`${name} · ${label} GitHub deposu (yeni sekme)`}>
            <Github size={16} aria-hidden="true" /> {label} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )) : (
          <span><Github size={16} aria-hidden="true" /> GitHub bağlantısı bekleniyor</span>
        )}
      </div>
    </article>
  )
}
