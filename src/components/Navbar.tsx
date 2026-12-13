import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigation } from '../data/profile'

export function Navbar() {
  const [active, setActive] = useState<string>(navigation[0].id)
  const [expanded, setExpanded] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id))
    let frame = 0

    function update() {
      frame = 0
      const marker = Math.min(176, window.innerHeight * 0.26)
      const atBottom = window.scrollY > 0
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const visible = sections.findLast((section) => section && section.getBoundingClientRect().top <= marker)
      setActive((atBottom ? sections.at(-1) : visible)?.id ?? navigation[0].id)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setExpanded(false)
      }
    }

    function dismissOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setExpanded(false)
    }

    const desktop = window.matchMedia('(min-width: 701px)')
    document.addEventListener('pointerdown', dismissOutside)
    desktop.addEventListener('change', dismissOnDesktop)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      desktop.removeEventListener('change', dismissOnDesktop)
    }
  }, [expanded])

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) {
          setExpanded(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="nav-frame">
        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-controls="ana-menu"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X size={21} /> : <Menu size={21} />}
          <span>{expanded ? 'Menüyü kapat' : 'Menü'}</span>
        </button>
        <nav id="ana-menu" aria-label="Ana navigasyon" className={expanded ? 'nav-links is-open' : 'nav-links'}>
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setExpanded(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
