import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../animations/motion'
import { markHeroReady } from './ready'

const SCENES = {
  hero: () => import('./scenes/hero'),
  lab: () => import('./scenes/lab'),
  kids: () => import('./scenes/kids'),
  studio: () => import('./scenes/studio'),
  contact: () => import('./scenes/contact'),
}
export type SceneName = keyof typeof SCENES

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

interface Props {
  scene: SceneName
  /** Descrição da cena para leitores de tela. */
  label: string
  className?: string
  /** Cor de destaque usada no fundo de fallback. */
  accent?: string
  /** Carrega imediatamente (Hero). As demais cenas carregam ao se aproximar da tela. */
  eager?: boolean
}

/**
 * Canvas Three.js carregado sob demanda. O código do Three.js e de cada cena
 * fica em chunks separados; sem WebGL (ou se algo falhar) exibe um fundo em
 * gradiente equivalente, sem quebrar a página.
 */
export function Scene3D({ scene, label, className = '', accent = '#2EE6B0', eager = false }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'ready' | 'fallback'>('idle')

  useEffect(() => {
    const container = host.current
    if (!container) return
    if (!webglAvailable()) {
      setState('fallback')
      if (eager) markHeroReady()
      return
    }

    let cancelled = false
    let dispose: (() => void) | undefined

    const load = async () => {
      try {
        const [core, module] = await Promise.all([import('./core'), SCENES[scene]()])
        if (cancelled) return
        dispose = core.mountScene(container, module.default, {
          reducedMotion: prefersReducedMotion(),
          onReady: () => {
            if (cancelled) return
            setState('ready')
            if (eager) markHeroReady()
          },
        })
      } catch (error) {
        console.warn(`[3D] cena "${scene}" indisponível`, error)
        if (!cancelled) setState('fallback')
        if (eager) markHeroReady()
      }
    }

    let io: IntersectionObserver | undefined
    if (eager) {
      void load()
    } else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            io?.disconnect()
            void load()
          }
        },
        { rootMargin: '600px' },
      )
      io.observe(container)
    }

    return () => {
      cancelled = true
      io?.disconnect()
      dispose?.()
    }
  }, [scene, eager])

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative ${className}`}
      style={{ ['--scene-accent' as string]: accent }}
    >
      <div
        aria-hidden="true"
        className={`scene-fallback absolute inset-[12%] rounded-full transition-opacity duration-1000 ${
          state === 'ready' ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        ref={host}
        className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
          state === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
