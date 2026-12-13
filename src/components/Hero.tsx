import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { ResumeDownload } from './ResumeDownload'
import { SocialLinks } from './SocialLinks'

export function Hero() {
  return (
    <section className="hero" id="anasayfa" aria-labelledby="hero-name" tabIndex={-1}>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{profile.focus}</p>
          <h1 id="hero-name">{profile.firstName} <span>{profile.lastName}</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="button button-primary" href="#projeler">
              Projelerimi İncele <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <ResumeDownload variant="hero" />
          </div>
          <SocialLinks />
        </div>
        <div className="hero-visual">
          <svg viewBox="0 0 640 485" preserveAspectRatio="none" className="hero-circuit" aria-hidden="true">
            <path d="M1 98V69l53-53h455l19-14h110M639 373v43l-53 53H130l-17 14H1" />
            <path d="M1 363v54l29 29h72M639 121V63l-30-29h-90" />
            <circle cx="2" cy="100" r="3" />
            <circle cx="638" cy="372" r="3" />
            <circle cx="102" cy="446" r="3" />
            <circle cx="519" cy="34" r="3" />
            <path className="circuit-pulse" d="M1 98V69l53-53h455l19-14h110" />
          </svg>
          <div className="hero-picture">
            <picture>
              <source media="(max-width: 700px)" srcSet="/images/rpa-hero-small.webp" />
              <img src="/images/rpa-hero.webp" width="1080" height="810" fetchPriority="high"
                alt="Güneş Tamer Öztürk’ü, çalışma masası ve RPA robotuyla gösteren kişisel illüstrasyon" />
            </picture>
          </div>
        </div>
      </div>
    </section>
  )
}
