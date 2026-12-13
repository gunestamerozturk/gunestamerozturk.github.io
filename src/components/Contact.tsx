import { FileText } from 'lucide-react'
import { profile } from '../data/profile'
import { ResumeDownload } from './ResumeDownload'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  return (
    <section className="shell section-block contact-section" id="iletisim" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-layout">
        <h2 className="section-title title-rule" id="contact-title">İletişime Geçelim</h2>
        <div>
          <p className="contact-intro">{profile.contactIntro}</p>
          {profile.availableForWork && (
            <p className="availability"><span aria-hidden="true" />{profile.availabilityLabel}</p>
          )}
          <SocialLinks cards />
        </div>
      </div>
      <div className="resume-panel">
        <div className="resume-copy">
          <span className="resume-icon"><FileText size={25} aria-hidden="true" /></span>
          <div>
            <h3>Özgeçmişim</h3>
            <p>Eğitim geçmişim, teknik yetkinliklerim ve projelerim hakkında detaylı bilgiye özgeçmişimden ulaşabilirsiniz.</p>
          </div>
        </div>
        <ResumeDownload variant="contact" />
      </div>
    </section>
  )
}
