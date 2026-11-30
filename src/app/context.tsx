import { createContext, useCallback, useContext, type MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScroll } from '../animations/motion'
import { useContent } from '../i18n'
import { routePath, type RouteKey } from '../seo/useSeo'
import type { SectionId, UnitId } from '../content/types'

/** Rota atual (home / privacy / cookies) — usada pelo seletor de idioma e pela navegação por âncoras. */
export const RouteContext = createContext<RouteKey | 'notFound'>('home')
export const useRouteKey = () => useContext(RouteContext)

/** Estado da abertura cinematográfica: o Hero só inicia sua entrada quando ela termina. */
export const IntroContext = createContext<{ done: boolean }>({ done: true })
export const useIntro = () => useContext(IntroContext)

/** Unidade selecionada na seção Soluções (compartilhada com as seções de unidade). */
export const UnitContext = createContext<{ unit: UnitId; setUnit: (unit: UnitId) => void }>({
  unit: 'lab',
  setUnit: () => {},
})
export const useUnit = () => useContext(UnitContext)

export type SectionTarget = SectionId | `unit-${UnitId}`

/**
 * Navegação por seções: rola suavemente quando já estamos na home e,
 * a partir das páginas legais, navega para a home com a âncora.
 */
export function useSectionNav() {
  const { lang } = useContent()
  const route = useRouteKey()
  const navigate = useNavigate()
  const { scrollTo } = useScroll()
  const home = routePath('home', lang)

  const href = useCallback((id: SectionTarget) => (id === 'top' ? home : `${home}#${id}`), [home])

  const go = useCallback(
    (id: SectionTarget, event?: MouseEvent) => {
      if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) return
      event?.preventDefault()
      if (route === 'home') scrollTo(id === 'top' ? 0 : `#${id}`)
      else navigate(href(id))
    },
    [route, scrollTo, navigate, href],
  )

  return { href, go }
}
