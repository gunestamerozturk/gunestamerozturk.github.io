import { ArrowUpRight } from 'lucide-react'
import { contacts } from '../data/profile'

export function SocialLinks({ cards = false }: { cards?: boolean }) {
  return (
    <ul className={cards ? 'social-cards' : 'social-links'} aria-label="İletişim bağlantıları">
      {contacts.map(({ label, subtitle, href, external, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={cards ? undefined : label}
          >
            <Icon className="social-icon" size={20} aria-hidden="true" />
            {cards && (
              <>
                <span className="social-text">
                  <strong>{label}</strong>
                  <span>{subtitle}</span>
                </span>
                <ArrowUpRight className="social-arrow" size={17} aria-hidden="true" />
              </>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}
