import { useRef } from 'react'
import { useReveal } from '../animations/motion'
import { TeraSymbol } from '../brand/Logo'
import { Rich, useContent } from '../i18n'

/** Seção 06 — Sobre a TERA: manifesto institucional centrado na marca. */
export function About() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  useReveal(root, [t.lang])

  return (
    <section ref={root} id="about" data-section="about" className="relative overflow-hidden py-28 md:py-44">
      <div
        aria-hidden="true"
        data-parallax="0.12"
        className="pointer-events-none absolute -right-[12vw] top-[8%] select-none text-[34vw] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(244,246,250,0.06)]"
      >
        tera
      </div>

      <div className="shell relative">
        <p className="eyebrow mb-10 md:mb-14" data-reveal>
          {t.about.label}
        </p>
        <h2 className="display-lg max-w-[16ch]" data-reveal>
          <Rich text={t.about.title} />
        </h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div className="flex flex-col gap-7">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className={index === 0 ? 'text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-snug text-ice' : 'lead'}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-ice/10 bg-ice/10 sm:grid-cols-2">
            {t.about.pillars.map((pillar, index) => (
              <li key={pillar.title} data-reveal className="flex flex-col gap-4 bg-abyss p-7 md:p-9">
                <span className="text-xs font-semibold tracking-[0.2em] text-mint">0{index + 1}</span>
                <h3 className="text-xl font-bold tracking-tight">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-mist">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <p data-reveal className="mt-20 flex items-center gap-4 border-t border-ice/10 pt-10 text-lg font-semibold tracking-tight md:mt-28 md:text-2xl">
          <TeraSymbol size={36} variant="dark" />
          {t.about.closing}
        </p>
      </div>
    </section>
  )
}
