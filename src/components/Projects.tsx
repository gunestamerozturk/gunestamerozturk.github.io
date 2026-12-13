import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <section className="shell section-block" id="projeler" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section-heading">
        <h2 className="section-title title-rule" id="projects-title">Projelerim</h2>
        <p>Robotik süreç otomasyonu, kurumsal otomasyon mimarileri, sistem entegrasyonları ve yapay zekâ alanlarında geliştirdiğim seçili projeler.</p>
      </div>
      <div className="project-grid grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
