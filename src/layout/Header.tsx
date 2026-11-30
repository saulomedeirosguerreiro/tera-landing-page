import { useCallback, useEffect, useRef, useState } from 'react'
import { track } from '../analytics/ga'
import { useSectionNav } from '../app/context'
import { TeraLogo } from '../brand/Logo'
import { useContent } from '../i18n'
import { Cta } from '../ui/Cta'
import { NAV } from '../content/types'
import { LangSwitch } from './LangSwitch'
import { MenuOverlay } from './MenuOverlay'


export function Header() {
  const t = useContent()
  const { href, go } = useSectionNav()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = () => {
    setMenuOpen(true)
    track('menu_open')
  }
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled ? 'border-b border-ice/10 bg-abyss/70 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href={href('top')}
            onClick={(event) => go('top', event)}
            aria-label={t.nav.home}
            className="shrink-0 rounded-lg"
          >
            <TeraLogo size={30} />
          </a>

          <nav aria-label={t.nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-9 text-sm font-medium text-ice/70">
              {NAV.map((id) => (
                <li key={id}>
                  <a
                    href={href(id)}
                    onClick={(event) => go(id, event)}
                    className="group relative py-2 transition-colors duration-300 hover:text-ice"
                  >
                    {t.nav[id as keyof typeof t.nav]}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-mint transition-transform duration-500 ease-cine group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <LangSwitch className="hidden sm:flex" />
            <div className="hidden md:block">
              <Cta
                href={href('contact')}
                onClick={(event) => {
                  track('cta_click', { location: 'header' })
                  go('contact', event)
                }}
              >
                {t.nav.cta}
              </Cta>
            </div>
            <button
              ref={menuButton}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={t.nav.openMenu}
              className="group flex h-11 items-center gap-3 rounded-full border border-ice/20 pl-4 pr-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ice transition-colors duration-300 hover:border-mint hover:text-mint"
            >
              <span className="hidden sm:inline">{t.nav.menu}</span>
              <span aria-hidden="true" className="flex w-5 flex-col items-end gap-[5px]">
                <span className="h-px w-5 bg-current transition-transform duration-500 ease-cine group-hover:translate-x-[-3px]" />
                <span className="h-px w-3.5 bg-current transition-[width] duration-500 ease-cine group-hover:w-5" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={closeMenu} />
    </>
  )
}
