import { useEffect } from 'react'
import seo from './routes.json'
import type { Lang } from '../content/types'

export type RouteKey = 'home' | 'privacy' | 'cookies'

/** Caminho da página — o mesmo para os dois idiomas. */
export function routePath(key: RouteKey): string {
  return seo.routes.find((route) => route.key === key)!.path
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

const link = (rel: string, href: string) =>
  upsert(
    `link[rel="${rel}"]`,
    () => {
      const el = document.createElement('link')
      el.setAttribute('rel', rel)
      return el
    },
    (el) => el.setAttribute('href', href),
  )

/**
 * Mantém o <head> sincronizado na navegação client-side e na troca de idioma.
 * O HTML estático de cada rota já sai do build com os metadados em PT
 * (scripts/prerender-meta.mjs), que é o que buscadores e redes sociais leem.
 */
export function useSeo(key: RouteKey | null, lang: Lang) {
  useEffect(() => {
    // Rota inexistente: a própria página 404 cuida do título e do noindex.
    if (!key) return
    const route = seo.routes.find((item) => item.key === key)
    if (!route) return
    const url = seo.origin + route.path
    const title = route.title[lang]
    const description = route.description[lang]
    document.title = title
    meta('name', 'description', description)
    meta('property', 'og:title', title)
    meta('property', 'og:description', description)
    meta('property', 'og:url', url)
    meta('property', 'og:locale', lang === 'pt' ? 'pt_BR' : 'en_US')
    link('canonical', url)
  }, [key, lang])
}
