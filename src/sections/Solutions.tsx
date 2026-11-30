import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { track } from '../analytics/ga'
import { gsap, prefersReducedMotion, useReveal } from '../animations/motion'
import { useSectionNav, useUnit } from '../app/context'
import { Rich, useContent } from '../i18n'
import { Cta } from '../ui/Cta'
import { UNIT_COLORS, type UnitId } from '../content/types'

/** Seção 04 — Soluções: capacidades organizadas por unidade, em abas. */
export function Solutions() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const { unit, setUnit } = useUnit()
  const { href, go } = useSectionNav()
  const current = t.solutions.units.find((item) => item.id === unit) ?? t.solutions.units[0]
  const first = useRef(true)
  useReveal(root, [t.lang])

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!panel.current || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      panel.current.querySelectorAll('[data-panel-item]'),
      { autoAlpha: 0, y: 26 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05 },
    )
    return () => {
      tween.progress(1).kill()
    }
  }, [unit])

  const select = (id: UnitId) => {
    if (id === unit) return
    setUnit(id)
    track('unit_interaction', { unit: id, action: 'solutions_tab' })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const ids = t.solutions.units.map((item) => item.id)
    const index = ids.indexOf(unit)
    const next =
      event.key === 'ArrowRight'
        ? ids[(index + 1) % ids.length]
        : event.key === 'ArrowLeft'
          ? ids[(index - 1 + ids.length) % ids.length]
          : event.key === 'Home'
            ? ids[0]
            : event.key === 'End'
              ? ids[ids.length - 1]
              : null
    if (!next) return
    event.preventDefault()
    select(next)
    document.getElementById(`solutions-tab-${next}`)?.focus()
  }

  return (
    <section ref={root} id="solutions" data-section="solutions" className="relative border-t border-ice/10 py-28 md:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_40%_at_85%_15%,rgba(47,107,255,0.10),transparent_70%)]"
      />
      <div className="shell relative">
        <p className="eyebrow mb-10 md:mb-14" data-reveal>
          {t.solutions.label}
        </p>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <h2 className="display-lg max-w-[16ch]" data-reveal>
            <Rich text={t.solutions.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.solutions.intro}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.solutions.tabs}
          onKeyDown={onKeyDown}
          data-reveal
          className="mt-16 flex gap-2 overflow-x-auto border-b border-ice/10 md:mt-24 md:gap-4"
        >
          {t.solutions.units.map((item) => {
            const active = item.id === unit
            return (
              <button
                key={item.id}
                id={`solutions-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="solutions-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => select(item.id)}
                className={`relative shrink-0 px-4 py-5 text-left text-[clamp(1.1rem,2.2vw,1.9rem)] font-bold tracking-[-0.03em] transition-colors duration-500 md:px-6 ${
                  active ? 'text-ice' : 'text-ice/35 hover:text-ice/70'
                }`}
              >
                <span className="mr-2 text-[0.6em] font-semibold tracking-[0.12em] text-ice/40">TERA</span>
                {UNIT_COLORS[item.id].label.replace('TERA ', '')}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-0.5 origin-left transition-transform duration-700 ease-cine ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ background: UNIT_COLORS[item.id].accent }}
                />
              </button>
            )
          })}
        </div>

        <div
          ref={panel}
          id="solutions-panel"
          role="tabpanel"
          aria-labelledby={`solutions-tab-${current.id}`}
          tabIndex={0}
          className="grid gap-14 pt-12 md:pt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24"
        >
          <div className="flex flex-col gap-7">
            <h3 data-panel-item className="display-md max-w-[18ch]">
              {current.impact}
            </h3>
            <p data-panel-item className="lead max-w-lg">
              {current.description}
            </p>
            <div data-panel-item className="mt-2">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45">
                {t.solutions.applications}
              </h4>
              <ul className="flex flex-col gap-3">
                {current.applications.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-snug text-ice/85">
                    <span
                      aria-hidden="true"
                      className="mt-[0.5em] h-px w-5 shrink-0"
                      style={{ background: UNIT_COLORS[current.id].accent }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 data-panel-item className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45">
              {t.solutions.capabilities}
            </h4>
            <ol>
              {current.capabilities.map((item, index) => (
                <li
                  key={item}
                  data-panel-item
                  className="group flex items-baseline gap-5 border-b border-ice/10 py-5 transition-colors duration-500 hover:border-ice/30"
                >
                  <span className="w-7 text-xs font-semibold tracking-[0.16em] text-ice/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[clamp(1.1rem,1.7vw,1.5rem)] font-semibold tracking-tight transition-transform duration-500 ease-cine group-hover:translate-x-2">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-8 rounded-3xl border border-ice/10 bg-ice/[0.03] p-7 md:mt-24 md:flex-row md:items-center md:justify-between md:p-10" data-reveal>
          <p className="max-w-2xl text-sm leading-relaxed text-mist">{t.solutions.note}</p>
          <Cta
            href={href('contact')}
            className="shrink-0"
            onClick={(event) => {
              track('cta_click', { location: 'solutions' })
              go('contact', event)
            }}
          >
            {t.solutions.cta}
          </Cta>
        </div>
      </div>
    </section>
  )
}
