import { profile } from '../data/profile'

export function About() {
  return (
    <section className="shell about-section" id="hakkimda" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about-panel">
        <h2 className="section-title title-rule" id="about-title">Hakkımda</h2>
        <div className="about-copy">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  )
}
