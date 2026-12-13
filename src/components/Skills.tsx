import { skills } from '../data/skills'
import { SkillCard } from './SkillCard'

export function Skills() {
  return (
    <section className="shell section-block" id="yetkinlikler" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">TEKNİK YETKİNLİKLER</p>
          <h2 className="section-title title-rule" id="skills-title">Neler Yapabiliyorum?</h2>
        </div>
        <p>Süreç analizinden otomasyon geliştirmeye, sistem entegrasyonlarından yapay zekâ destekli çözümlere kadar teknik yetkinliklerim.</p>
      </div>
      <div className="skill-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => <SkillCard key={skill.id} skill={skill} />)}
      </div>
    </section>
  )
}
