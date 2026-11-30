import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { track } from '../analytics/ga'
import { ScrollTrigger, useScroll } from '../animations/motion'
import { UnitContext, useIntro } from '../app/context'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Ecosystem } from '../sections/Ecosystem'
import { Hero } from '../sections/Hero'
import { Manifesto } from '../sections/Manifesto'
import { Projects } from '../sections/Projects'
import { Solutions } from '../sections/Solutions'
import type { UnitId } from '../content/types'

/** One Page institucional: Hero → Manifesto → Ecossistema → Soluções → Projetos → Sobre → Contato. */
export function Home() {
  const [unit, setUnit] = useState<UnitId>('lab')
  const unitValue = useMemo(() => ({ unit, setUnit }), [unit])
  const location = useLocation()
  const intro = useIntro()
  const { scrollTo } = useScroll()

  // Âncora na URL (ex.: /pt#contact vindo de uma página legal).
  useEffect(() => {
    if (!location.hash || !intro.done) return
    const timer = window.setTimeout(() => scrollTo(location.hash), 150)
    return () => window.clearTimeout(timer)
  }, [location.hash, location.key, intro.done, scrollTo])

  // As posições do ScrollTrigger dependem das fontes já carregadas.
  useEffect(() => {
    let alive = true
    void document.fonts?.ready.then(() => alive && ScrollTrigger.refresh())
    return () => {
      alive = false
    }
  }, [])

  // Analytics: registra cada seção na primeira vez em que cruza o centro da tela.
  useEffect(() => {
    const seen = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const name = (entry.target as HTMLElement).dataset.section
          if (!entry.isIntersecting || !name || seen.has(name)) continue
          seen.add(name)
          track('section_view', { section: name })
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    document.querySelectorAll('[data-section]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <UnitContext.Provider value={unitValue}>
      <Hero />
      <Manifesto />
      <Ecosystem />
      <Solutions />
      <Projects />
      <About />
      <Contact />
    </UnitContext.Provider>
  )
}
