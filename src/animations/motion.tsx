import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const EASE = 'expo.out'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface ScrollApi {
  scrollTo: (target: string | number, options?: { immediate?: boolean }) => void
  /** Trava/destrava a rolagem da página (menu, modal, abertura). */
  lock: (locked: boolean) => void
}

const ScrollContext = createContext<ScrollApi | null>(null)
const HEADER_OFFSET = -72

/** Rolagem suave (Lenis) sincronizada ao ScrollTrigger. Desligada em prefers-reduced-motion. */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const locks = useRef(0)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    if (locks.current > 0) lenis.stop()
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // A altura da página muda (filtro de projetos, abas, cenas e fontes carregando):
  // recalcula os gatilhos de scroll para que nenhuma revelação fique com posição antiga.
  useEffect(() => {
    let timer = 0
    let height = document.body.scrollHeight
    const observer = new ResizeObserver(() => {
      if (document.body.scrollHeight === height) return
      height = document.body.scrollHeight
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    observer.observe(document.body)
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  const scrollTo = useCallback<ScrollApi['scrollTo']>((target, options) => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(target, { offset: typeof target === 'string' ? HEADER_OFFSET : 0, immediate: options?.immediate })
      return
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target })
      return
    }
    document.querySelector(target)?.scrollIntoView({ block: 'start' })
  }, [])

  const lock = useCallback<ScrollApi['lock']>((locked) => {
    locks.current = Math.max(0, locks.current + (locked ? 1 : -1))
    const active = locks.current > 0
    document.documentElement.classList.toggle('is-locked', active)
    if (active) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [])

  const api = useMemo(() => ({ scrollTo, lock }), [scrollTo, lock])
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>
}

export function useScroll(): ScrollApi {
  const api = useContext(ScrollContext)
  if (!api) throw new Error('useScroll fora de SmoothScrollProvider')
  return api
}

/** Trava a rolagem enquanto `active` for verdadeiro. */
export function useScrollLock(active: boolean) {
  const { lock } = useScroll()
  useEffect(() => {
    if (!active) return
    lock(true)
    return () => lock(false)
  }, [active, lock])
}

/**
 * Animações declarativas dentro de um escopo:
 *  - [data-reveal]            entra com fade + deslocamento ao aparecer na tela
 *  - [data-reveal="lines"]    filhos diretos entram em sequência
 *  - [data-parallax="0.2"]    desloca no eixo Y conforme o scroll (fração da altura)
 * Em prefers-reduced-motion nada é animado e o conteúdo fica visível.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="lines"])', root)
      if (singles.length) {
        gsap.set(singles, { opacity: 0, y: 36 })
        ScrollTrigger.batch(singles, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.09, overwrite: true, clearProps: 'transform' }),
        })
      }
      for (const group of gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]', root)) {
        const items = Array.from(group.children)
        gsap.set(items, { opacity: 0, yPercent: 60 })
        gsap.to(items, {
          opacity: 1,
          yPercent: 0,
          duration: 1.2,
          ease: EASE,
          stagger: 0.1,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      }
      for (const el of gsap.utils.toArray<HTMLElement>('[data-parallax]', root)) {
        const amount = Number(el.dataset.parallax) || 0.15
        gsap.fromTo(
          el,
          { yPercent: amount * 100 },
          {
            yPercent: -amount * 100,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
      }
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
