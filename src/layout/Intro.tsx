import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useScrollLock } from '../animations/motion'
import { TeraSymbol } from '../brand/Logo'
import { useContent } from '../i18n'
import { isHeroReady, onHeroReady } from '../three/ready'

const KEY = 'tera-intro'

/** A abertura aparece uma vez por sessão e nunca com prefers-reduced-motion. */
export function shouldPlayIntro() {
  if (prefersReducedMotion()) return false
  try {
    return sessionStorage.getItem(KEY) === null
  } catch {
    return false
  }
}

/**
 * Abertura cinematográfica da marca (~2 s, silenciosa): o símbolo TERA se
 * monta peça a peça — barra, haste e o bloco menta —, o nome surge e a cortina
 * sobe revelando o Hero. Qualquer clique ou tecla pula a abertura.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const t = useContent()
  const root = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const [visible, setVisible] = useState(true)
  useScrollLock(visible)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* sem armazenamento: a abertura apenas reaparece na próxima visita */
    }
    setVisible(false)
    onDone()
  }, [onDone])

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    let ready = isHeroReady()
    let tl: gsap.core.Timeline | null = null
    const release = () => {
      ready = true
      if (tl?.paused()) tl.play()
    }
    // A marca aparece de imediato; a montagem do símbolo espera a cena 3D do
    // Hero ficar pronta (no máximo 1,5 s), escondendo o custo de inicialização.
    const off = onHeroReady(release)
    const timeout = window.setTimeout(release, 1500)
    const ctx = gsap.context(() => {
      gsap.set('.logo-t-bar', { scaleX: 0, transformOrigin: '0% 50%' })
      gsap.set('.logo-t-stem', { scaleY: 0, transformOrigin: '50% 0%' })
      gsap.set('.logo-t-block', { y: -46, autoAlpha: 0 })
      gsap.set('[data-intro-word]', { autoAlpha: 0 })
      tl = timeline.current = gsap
        .timeline({ defaults: { ease: 'expo.out' }, onComplete: finish })
        .fromTo('[data-intro-symbol]', { scale: 0.4, autoAlpha: 0, rotate: -12 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.5 })
        .fromTo('[data-intro-line]', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0)
        .addPause(0.5, () => {
          if (ready) tl?.play()
        })
        .to('.logo-t-bar', { scaleX: 1, duration: 0.45 }, 0.5)
        .to('.logo-t-stem', { scaleY: 1, duration: 0.4 }, 0.65)
        .to('.logo-t-block', { y: 0, autoAlpha: 1, duration: 0.5, ease: 'bounce.out' }, 0.8)
        .fromTo('[data-intro-word]', { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.9)
        .to('[data-intro-center]', { y: -40, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 1.65)
        .to(el, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, 1.75)
    }, el)
    return () => {
      off()
      window.clearTimeout(timeout)
      ctx.revert()
    }
  }, [finish])

  const skip = useCallback(() => {
    timeline.current?.kill()
    const el = root.current
    if (!el) return finish()
    gsap.to(el, { autoAlpha: 0, duration: 0.25, onComplete: finish })
  }, [finish])

  useEffect(() => {
    const onKey = () => skip()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [skip])

  if (!visible) return null

  return (
    <div
      ref={root}
      onClick={skip}
      className="grain fixed inset-0 z-[60] flex items-center justify-center bg-abyss"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(46,230,176,0.14),transparent)]"
      />
      <div data-intro-center className="relative flex items-center gap-[clamp(0.9rem,2.4vw,1.5rem)]" role="img" aria-label="TERA">
        <span data-intro-symbol className="block">
          <TeraSymbol size="clamp(4.5rem, 12vw, 7.5rem)" variant="dark" />
        </span>
        <span
          data-intro-word
          aria-hidden="true"
          className="font-brand font-bold leading-none tracking-[-0.04em] text-white"
          style={{ fontSize: 'clamp(4.6rem, 12.3vw, 7.7rem)', paddingBottom: '0.11em' }}
        >
          tera
        </span>
      </div>
      <span
        data-intro-line
        aria-hidden="true"
        className="absolute bottom-[14vh] left-1/2 h-px w-[min(60vw,22rem)] origin-left -translate-x-1/2 bg-mint/70"
      />
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          skip()
        }}
        className="absolute bottom-8 right-6 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ice/60 transition-colors hover:text-mint md:right-10"
      >
        {t.intro.skip}
      </button>
    </div>
  )
}
