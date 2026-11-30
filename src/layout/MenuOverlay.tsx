import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { track } from '../analytics/ga'
import { gsap, prefersReducedMotion, useScrollLock } from '../animations/motion'
import { useSectionNav } from '../app/context'
import { TeraLogo } from '../brand/Logo'
import { SITE } from '../config/site'
import { useContent } from '../i18n'
import { Cta } from '../ui/Cta'
import { useFocusTrap } from '../ui/useFocusTrap'
import { NAV, type SectionId } from '../content/types'
import { LangSwitch } from './LangSwitch'

/** Marca visual de cada seção no menu (identificação das seções). */
const GLYPH: Record<string, string> = {
  about: 'M4 20V4h16',
  units: 'M4 4h6v6H4zM14 4h6v6h-6zM9 14h6v6H9z',
  solutions: 'M4 12h16M12 4v16',
  projects: 'M4 4h10v10H4zM10 10h10v10H10z',
  contact: 'M4 6h16v12H4zM4 6l8 7 8-7',
}

interface Props {
  open: boolean
  onClose: () => void
}

/**
 * Menu overlay em tela cheia: cortina que desce, links numerados que entram
 * em sequência, acesso a contato/agendamento e idioma. Foco preso, Esc fecha.
 */
export function MenuOverlay({ open, onClose }: Props) {
  const t = useContent()
  const { href, go } = useSectionNav()
  const root = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    if (open) setMounted(true)
  }, [open])

  useScrollLock(mounted)
  useFocusTrap(root, mounted && open, onClose)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || !mounted) return
    const reduced = prefersReducedMotion()
    const links = el.querySelectorAll('[data-menu-link]')
    const fades = el.querySelectorAll('[data-menu-fade]')
    let tween: gsap.core.Animation
    if (open) {
      gsap.set(el, { autoAlpha: 1 })
      tween = reduced
        ? gsap.set(el, { clipPath: 'inset(0 0 0% 0)' })
        : gsap
            .timeline({ defaults: { ease: 'expo.out' } })
            .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9 })
            .fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.07 }, 0.15)
            .fromTo(fades, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.35)
    } else {
      // A saída parte do estado atual (sem reverter a entrada) e só então desmonta.
      tween = gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: reduced ? 0 : 0.6,
        ease: 'expo.inOut',
        onComplete: () => setMounted(false),
      })
    }
    return () => {
      tween.kill()
    }
  }, [open, mounted])

  if (!mounted) return null

  const select = (id: SectionId, event: React.MouseEvent) => {
    onClose()
    go(id, event)
  }

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      data-lenis-prevent
      className="grain invisible fixed inset-0 z-50 flex flex-col overflow-y-auto bg-abyss"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20%] top-[10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(46,230,176,0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[25%] bottom-[-30%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(47,107,255,0.18),transparent)]"
      />

      <div className="shell relative flex h-[4.5rem] shrink-0 items-center justify-between">
        <a href={href('top')} onClick={(event) => select('top', event)} aria-label={t.nav.home} className="rounded-lg">
          <TeraLogo size={30} />
        </a>
        <div className="flex items-center gap-5">
          <LangSwitch />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
            className="group flex h-11 items-center gap-3 rounded-full border border-ice/20 pl-4 pr-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:border-mint hover:text-mint"
          >
            <span className="hidden sm:inline">{t.nav.close}</span>
            <span aria-hidden="true" className="relative block h-4 w-4 transition-transform duration-500 ease-cine group-hover:rotate-90">
              <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
            </span>
          </button>
        </div>
      </div>

      <div className="shell relative grid flex-1 items-end gap-12 pb-10 pt-8 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:pb-16">
        <nav aria-label={t.nav.primary}>
          <ul className="flex flex-col">
            {NAV.map((id, index) => (
              <li key={id} className="overflow-hidden border-b border-ice/10">
                <a
                  data-menu-link
                  data-autofocus={index === 0 ? '' : undefined}
                  href={href(id)}
                  onClick={(event) => select(id, event)}
                  className="group flex items-center gap-5 py-3 md:py-4"
                >
                  <span className="w-8 text-xs font-semibold tracking-[0.2em] text-mint">0{index + 1}</span>
                  <span className="text-[clamp(2.25rem,7.5vw,6rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ice/90 transition-[color,transform] duration-500 ease-cine group-hover:translate-x-3 group-hover:text-mint group-focus-visible:translate-x-3 group-focus-visible:text-mint">
                    {t.nav[id as keyof typeof t.nav]}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    width="26"
                    height="26"
                    fill="none"
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-ice/30 transition-colors duration-500 group-hover:text-mint"
                  >
                    <path d={GLYPH[id]} stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-8 lg:pl-10">
          <p data-menu-fade className="max-w-sm text-lg leading-relaxed text-mist">
            {t.nav.menuLead}
          </p>
          <div data-menu-fade className="flex flex-col items-start gap-4">
            <span className="eyebrow">{t.nav.menuContact}</span>
            <Cta
              size="lg"
              href={href('contact')}
              onClick={(event) => {
                track('cta_click', { location: 'menu' })
                select('contact', event)
              }}
            >
              {t.hero.cta}
            </Cta>
            <a
              href={`mailto:${SITE.email}`}
              className="text-base text-ice/80 underline decoration-ice/25 underline-offset-4 transition-colors hover:text-mint hover:decoration-mint"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
