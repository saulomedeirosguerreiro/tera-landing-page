import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion, useReveal } from '../animations/motion'
import { Rich, splitHighlight, useContent } from '../i18n'

/** Quebra o parágrafo em palavras, preservando os destaques. */
function Words({ text }: { text: string }) {
  let key = 0
  return (
    <>
      {splitHighlight(text).flatMap((part) =>
        part.text
          .split(/(\s+)/)
          .filter(Boolean)
          .map((token) =>
            /^\s+$/.test(token) ? (
              ' '
            ) : (
              <span key={key++} data-word className={part.strong ? 'text-mint' : undefined}>
                {token}
              </span>
            ),
          ),
      )}
    </>
  )
}

/**
 * Seção 02 — Manifesto: composição tipográfica monumental.
 * Cada palavra "acende" conforme o scroll avança pelo parágrafo.
 */
export function Manifesto() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  useReveal(root, [t.lang])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      for (const paragraph of gsap.utils.toArray<HTMLElement>('[data-manifesto]')) {
        gsap.fromTo(
          paragraph.querySelectorAll('[data-word]'),
          { opacity: 0.13 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: paragraph, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
          },
        )
      }
    }, root)
    return () => ctx.revert()
  }, [t.lang])

  return (
    <section ref={root} id="manifesto" data-section="manifesto" className="relative py-28 md:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[60vh] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(46,230,176,0.07),transparent)]"
      />
      <div className="shell relative">
        <p className="eyebrow mb-12 md:mb-20" data-reveal>
          {t.manifesto.label}
        </p>
        <div className="flex flex-col gap-14 md:gap-24">
          {t.manifesto.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              data-manifesto
              className={`font-semibold leading-[1.12] tracking-[-0.035em] ${
                index === 0
                  ? 'max-w-[18ch] text-[clamp(2.25rem,6.4vw,6.5rem)] font-bold leading-[1]'
                  : 'text-[clamp(1.6rem,3.7vw,3.6rem)]'
              } ${index % 2 === 1 ? 'max-w-[24ch] lg:ml-auto' : index > 0 ? 'max-w-[26ch]' : ''}`}
            >
              <Words text={paragraph} />
            </p>
          ))}
        </div>

        <div className="mt-24 border-t border-ice/10 pt-16 md:mt-40 md:pt-24">
          <p data-reveal="lines" className="display-lg">
            {t.manifesto.closing.map((line) => (
              <span key={line} className="block">
                <Rich text={line} />
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
