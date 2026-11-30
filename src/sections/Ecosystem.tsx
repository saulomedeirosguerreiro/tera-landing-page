import { useRef } from 'react'
import { track } from '../analytics/ga'
import { useReveal } from '../animations/motion'
import { useSectionNav, useUnit } from '../app/context'
import { TeraLogo } from '../brand/Logo'
import { Rich, useContent } from '../i18n'
import { Scene3D } from '../three/Scene3D'
import type { Content } from '../content/pt'
import type { UnitId } from '../content/types'

type Unit = Content['ecosystem']['units'][number]

/** Identidade visual de cada unidade (cores oficiais; nenhuma paleta nova). */
const THEME: Record<UnitId, { accent: string; glow: string; bullets: string[] }> = {
  lab: {
    accent: '#2EE6B0',
    glow: 'bg-[radial-gradient(55%_50%_at_72%_42%,rgba(46,230,176,0.11),transparent_70%)]',
    bullets: ['#2EE6B0'],
  },
  kids: {
    accent: '#FFB020',
    glow: 'bg-[radial-gradient(45%_45%_at_28%_40%,rgba(47,107,255,0.16),transparent_70%),radial-gradient(35%_35%_at_40%_70%,rgba(255,90,95,0.10),transparent_70%)]',
    bullets: ['#2EE6B0', '#2F6BFF', '#FFB020', '#FF5A5F'],
  },
  studio: {
    accent: '#F4F6FA',
    glow: 'bg-[radial-gradient(50%_50%_at_70%_45%,rgba(244,246,250,0.07),transparent_70%)]',
    bullets: ['#F4F6FA'],
  },
}

function UnitList({ title, items, colors }: { title: string; items: string[]; colors: string[] }) {
  return (
    <div data-reveal>
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45">{title}</h4>
      <ul className="flex flex-col gap-3">
        {items.map((item, index) => (
          <li key={item} className="flex gap-3 text-[0.95rem] leading-snug text-ice/85">
            <span
              aria-hidden="true"
              className="mt-[0.45em] h-2 w-2 shrink-0 rounded-[2px]"
              style={{ background: colors[index % colors.length] }}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function UnitSection({ unit, flip }: { unit: Unit; flip: boolean }) {
  const t = useContent()
  const { href, go } = useSectionNav()
  const { setUnit } = useUnit()
  const theme = THEME[unit.id]

  return (
    <article
      id={`unit-${unit.id}`}
      data-section={`unit_${unit.id}`}
      aria-labelledby={`unit-${unit.id}-title`}
      className="relative overflow-hidden border-t border-ice/10 py-20 md:py-28 lg:py-36"
    >
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${theme.glow}`} />
      <div
        aria-hidden="true"
        data-parallax="0.1"
        className={`pointer-events-none absolute top-[4%] select-none text-[26vw] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(244,246,250,0.07)] ${
          flip ? 'left-[-2vw]' : 'right-[-2vw]'
        }`}
      >
        {unit.name}
      </div>

      <div className="shell relative grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
        <div className={`lg:sticky lg:top-[11vh] ${flip ? 'lg:order-2' : ''}`}>
          <Scene3D
            scene={unit.id}
            label={unit.sceneLabel}
            accent={theme.accent}
            className="mx-auto h-[46vh] min-h-[300px] w-full max-w-[560px] lg:h-[78vh] lg:max-w-none"
          />
        </div>

        <div className="flex flex-col gap-10 lg:py-[6vh]">
          <header className="flex flex-col gap-7">
            <div className="flex items-center gap-4" data-reveal>
              <span className="text-xs font-semibold tracking-[0.2em]" style={{ color: theme.accent }}>
                {unit.index} / 03
              </span>
              <span className="h-px w-10 bg-ice/20" aria-hidden="true" />
              <TeraLogo size={26} unit={unit.id} />
            </div>
            <h3 id={`unit-${unit.id}-title`} className="display-lg" data-reveal>
              {unit.signature}
            </h3>
            <p className="lead max-w-xl" data-reveal>
              {unit.description}
            </p>
          </header>

          <div className="grid gap-9 border-t border-ice/10 pt-9 sm:grid-cols-2">
            <UnitList title={t.ecosystem.competencies} items={unit.competencies} colors={theme.bullets} />
            <UnitList title={t.ecosystem.applications} items={unit.applications} colors={theme.bullets} />
          </div>

          <aside data-reveal className="rounded-2xl border border-ice/10 bg-ice/[0.03] p-6 md:p-7">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: theme.accent }}>
              {t.ecosystem.relation}
            </h4>
            <p className="text-[0.98rem] leading-relaxed text-ice/85">{unit.relation}</p>
          </aside>

          <a
            data-reveal
            href={href('solutions')}
            onClick={(event) => {
              setUnit(unit.id)
              track('unit_interaction', { unit: unit.id, action: 'see_solutions' })
              go('solutions', event)
            }}
            className="group inline-flex items-center gap-3 self-start py-2 text-sm font-semibold text-ice transition-colors hover:text-mint"
          >
            {t.ecosystem.unitCta} · {unit.name}
            <span className="h-px w-8 bg-current transition-[width] duration-500 ease-cine group-hover:w-14" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

/** Seção 03 — Ecossistema TERA: introdução e uma seção imersiva por unidade. */
export function Ecosystem() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  const { href, go } = useSectionNav()
  useReveal(root, [t.lang])

  return (
    <section ref={root} id="units" data-section="units" className="relative">
      <div className="shell pb-20 pt-28 md:pb-28 md:pt-40">
        <p className="eyebrow mb-10 md:mb-14" data-reveal>
          {t.ecosystem.label}
        </p>
        <h2 className="display-lg max-w-[15ch]" data-reveal>
          <Rich text={t.ecosystem.title} />
        </h2>
        <p className="lead mt-8 max-w-2xl" data-reveal>
          {t.ecosystem.intro}
        </p>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ice/10 bg-ice/10 md:mt-24 md:grid-cols-3">
          {t.ecosystem.units.map((unit) => (
            <li key={unit.id} data-reveal className="bg-abyss">
              <a
                href={href(`unit-${unit.id}`)}
                onClick={(event) => {
                  track('unit_interaction', { unit: unit.id, action: 'open' })
                  go(`unit-${unit.id}`, event)
                }}
                className="group flex h-full flex-col gap-10 p-7 transition-colors duration-500 hover:bg-ice/[0.04] md:p-9"
              >
                <span className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-ice/45">
                  {unit.index}
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-[3px] transition-transform duration-500 ease-cine group-hover:scale-150"
                    style={{ background: THEME[unit.id].accent }}
                  />
                </span>
                <span className="flex flex-col gap-3">
                  <span className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.04em] transition-transform duration-500 ease-cine group-hover:translate-x-2">
                    <span className="sr-only">TERA </span>
                    {unit.name}
                  </span>
                  <span className="text-sm text-mist">{unit.signature}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {t.ecosystem.units.map((unit, index) => (
        <UnitSection key={unit.id} unit={unit} flip={index % 2 === 1} />
      ))}
    </section>
  )
}
