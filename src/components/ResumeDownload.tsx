import { ChevronDown, Download, FileText } from 'lucide-react'
import { useRef } from 'react'
import { resumes } from '../data/profile'

export function ResumeDownload({ variant }: { variant: 'hero' | 'contact' }) {
  const details = useRef<HTMLDetailsElement>(null)
  const summary = useRef<HTMLElement>(null)
  const pending = resumes.some(({ href }) => !href)
  const languageLinks = resumes.map(({ label, filename, href, language }) => (
    <li key={language}>
      {href ? (
        <a className="button button-secondary" href={href} download={filename}>
          <Download size={16} aria-hidden="true" /> {label}
        </a>
      ) : (
        <button type="button" className="button button-secondary" disabled>
          <FileText size={16} aria-hidden="true" /> {label}
        </button>
      )}
    </li>
  ))

  if (variant === 'contact') {
    return (
      <div className="resume-actions">
        <ul className="resume-options">{languageLinks}</ul>
        {pending && <p>CV indirmeleri yayın onayı bekliyor.</p>}
      </div>
    )
  }

  return (
    <details
      className="resume-disclosure"
      ref={details}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && details.current?.open) {
          details.current.open = false
          summary.current?.focus()
        }
      }}
    >
      <summary className="button button-secondary" ref={summary}>
        <Download size={17} aria-hidden="true" /> Özgeçmişimi İndir
        <ChevronDown className="disclosure-chevron" size={14} aria-hidden="true" />
      </summary>
      <div className="resume-menu">
        <ul className="resume-options">{languageLinks}</ul>
        {pending && <p>CV indirmeleri yayın onayı bekliyor.</p>}
      </div>
    </details>
  )
}
