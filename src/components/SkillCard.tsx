import type { Skill } from '../types'

export function SkillCard({ skill }: { skill: Skill }) {
  const { icon: Icon, id, title, description, items } = skill
  return (
    <article className="skill-card" aria-labelledby={`skill-${id}`}>
      <div className="skill-meta">
        <span className="skill-icon"><Icon size={25} aria-hidden="true" /></span>
        <span className="skill-number" aria-hidden="true">{id}</span>
      </div>
      <h3 id={`skill-${id}`}>{title}</h3>
      <p>{description}</p>
      <ul className="skill-items">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  )
}
