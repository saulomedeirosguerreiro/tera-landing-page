import { useEffect } from 'react'
import seo from './routes.json'
import type { Lang } from '../content/types'

export type RouteKey = 'home' | 'privacy' | 'cookies'

export function routePath(key: RouteKey, lang: Lang): string {
  return seo.routes.find((route) => route.key === key && route.lang === lang)!.path
}

function upsert(selector: string, create: () => HTMLElement, apply: (el: HTMLElement) => void) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  apply(el)
}

const meta = (attr: 'name' | 'property', key: string, content: string) =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const el = document.createElement('meta')
      el.setAttribute(attr, key)
      return el
    },
    (el) => el.setAttribute('content', content),
  )

const link = (rel: string, href: string, hreflang?: string) =>
  upsert(
    hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`,
    () => {
      const el = document.createElement('link')
      el.setAttribute('rel', rel)
      if (hreflang) el.setAttribute('hreflang', hreflang)
      return el
    },
    (el) => el.setAttribute('href', href),
  )

/**
 * Mantém o <head> sincronizado na navegação client-side.
 * O HTML estático de cada rota já sai do build com os mesmos metadados
 * (scripts/prerender-meta.mjs), que é o que buscadores e redes sociais leem.
 */
export function useSeo(key: RouteKey | null, lang: Lang) {
  useEffect(() => {
    // Rota inexistente: a própria página 404 cuida do título e do noindex.
    if (!key) return
    const route = seo.routes.find((item) => item.key === key && item.lang === lang)
    if (!route) return
    const url = seo.origin + route.path
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = route.title
    meta('name', 'description', route.description)
    meta('property', 'og:title', route.title)
    meta('property', 'og:description', route.description)
    meta('property', 'og:url', url)
    meta('property', 'og:locale', lang === 'pt' ? 'pt_BR' : 'en_US')
    link('canonical', url)
    for (const alt of seo.routes.filter((item) => item.key === key)) {
      link('alternate', seo.origin + alt.path, alt.lang === 'pt' ? 'pt-BR' : 'en')
    }
  }, [key, lang])
}
