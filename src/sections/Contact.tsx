import { useRef } from 'react'
import { useReveal } from '../animations/motion'
import { SocialGlyph, SocialLinks } from '../brand/SocialIcons'
import { SITE } from '../config/site'
import { ScheduleForm } from '../forms/ScheduleForm'
import { Rich, useContent } from '../i18n'
import { Scene3D } from '../three/Scene3D'

/** Seção 07 — Contato: frase de impacto, elemento 3D e o formulário de agendamento. */
export function Contact() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  useReveal(root, [t.lang])

  return (
    <section ref={root} id="contact" data-section="contact" className="grain relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_55%_at_22%_45%,rgba(14,29,66,0.9),transparent_72%)]"
      />
      <Scene3D
        scene="contact"
        label={t.contact.sceneLabel}
        className="pointer-events-none !absolute -left-[30%] top-0 h-[70vh] w-[160%] opacity-45 lg:-left-[16%] lg:top-[22%] lg:h-[86%] lg:w-[62%] lg:opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-abyss)_0%,transparent_18%,transparent_70%,var(--color-abyss)_100%)]"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-20">
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-8" data-reveal>
            {t.contact.label}
          </p>
          <h2 className="display-lg max-w-[13ch]" data-reveal>
            <Rich text={t.contact.title} />
          </h2>
          <p className="lead mt-8 max-w-md" data-reveal>
            {t.contact.text}
          </p>
          <p className="mt-10 text-sm text-mist" data-reveal>
            {t.contact.emailLabel}{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold text-ice underline decoration-ice/30 underline-offset-4 transition-colors hover:text-mint hover:decoration-mint"
            >
              {SITE.email}
            </a>
          </p>
          <p className="mt-3 text-sm text-mist" data-reveal>
            {t.contact.whatsappLabel}{' '}
            <a
              href={SITE.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-ice underline decoration-ice/30 underline-offset-4 transition-colors hover:text-mint hover:decoration-mint"
            >
              <SocialGlyph icon="whatsapp" size={16} />
              {SITE.whatsapp.display}
            </a>
          </p>
          <div className="mt-8" data-reveal>
            <SocialLinks label={(name) => t.footer.socialLabel.replace('{name}', name)} />
          </div>
        </div>

        <div data-reveal>
          <ScheduleForm />
        </div>
      </div>
    </section>
  )
}
