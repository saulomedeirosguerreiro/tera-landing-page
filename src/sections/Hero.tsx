import { useLayoutEffect, useRef } from 'react'
import { track } from '../analytics/ga'
import { gsap, prefersReducedMotion } from '../animations/motion'
import { useIntro, useSectionNav } from '../app/context'
import { Rich, useContent } from '../i18n'
import { Scene3D } from '../three/Scene3D'
import { Cta } from '../ui/Cta'

/** Seção 01 — Hero: escultura 3D como protagonista e a assinatura institucional. */
export function Hero() {
  const t = useContent()
  const { done } = useIntro()
  const { href, go } = useSectionNav()
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.set('[data-hero-line]', { yPercent: 115 })
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 28 })
      if (!done) return
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to('[data-hero-line]', { yPercent: 0, duration: 1.4, stagger: 0.11 })
        .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.5)
      gsap.to('[data-hero-content]', {
        yPercent: -14,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '75% top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [done, t.lang])

  return (
    <section
      ref={root}
      id="top"
      data-section="hero"
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_72%_38%,rgba(14,29,66,0.95),transparent_70%),radial-gradient(40%_40%_at_18%_85%,rgba(47,107,255,0.14),transparent_70%)]"
      />
      <Scene3D scene="hero" eager label={t.hero.sceneLabel} className="!absolute inset-0" />
      {/* Garante a leitura do texto sobre a escultura em qualquer enquadramento. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-abyss)_4%,rgba(5,11,28,0.72)_34%,transparent_62%)] lg:bg-[linear-gradient(to_right,rgba(5,11,28,0.88)_0%,rgba(5,11,28,0.5)_38%,transparent_62%),linear-gradient(to_top,var(--color-abyss)_0%,transparent_30%)]"
      />

      <div data-hero-content className="shell relative z-10 pb-16 pt-32 md:pb-20 lg:pb-24">
        <p data-hero-fade className="eyebrow mb-6 md:mb-8">
          {t.hero.eyebrow}
        </p>
        <h1 className="display-xl max-w-[16ch]">
          {t.hero.title.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block will-change-transform">
                <Rich text={line} />
              </span>
            </span>
          ))}
        </h1>
        <p data-hero-fade className="lead mt-7 max-w-xl md:mt-9">
          {t.hero.description}
        </p>
        <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 md:mt-11">
          <Cta
            size="lg"
            href={href('contact')}
            onClick={(event) => {
              track('cta_click', { location: 'hero' })
              go('contact', event)
            }}
          >
            {t.hero.cta}
          </Cta>
          <a
            href={href('units')}
            onClick={(event) => go('units', event)}
            className="group inline-flex items-center gap-3 py-2 text-sm font-semibold text-ice/80 transition-colors hover:text-mint"
          >
            <span className="h-px w-8 bg-current transition-[width] duration-500 ease-cine group-hover:w-12" aria-hidden="true" />
            {t.hero.secondary}
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        data-hero-fade
        className="absolute bottom-8 right-[clamp(1.25rem,5vw,4.5rem)] z-10 hidden items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ice/45 lg:flex"
      >
        {t.hero.scroll}
        <span className="relative block h-12 w-px overflow-hidden bg-ice/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollhint_2.2s_ease-in-out_infinite] bg-mint" />
        </span>
      </div>
    </section>
  )
}
