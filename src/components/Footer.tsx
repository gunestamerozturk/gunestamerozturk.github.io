import { profile } from '../data/profile'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Tüm hakları saklıdır.</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
