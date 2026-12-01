import type { Lang } from '../content/types'

export const isLang = (value: unknown): value is Lang => value === 'pt' || value === 'en'

const CRAWLER = /bot|crawl|spider|slurp|lighthouse/i

interface Signals {
  param: string | null
  stored: string | null
  languages: readonly string[]
  userAgent: string
}

/** Idioma inicial: ?lang= na URL → escolha salva → idioma do navegador → português. Robôs recebem PT. */
export function detectLang({ param, stored, languages, userAgent }: Signals): Lang {
  if (isLang(param)) return param
  if (CRAWLER.test(userAgent)) return 'pt'
  if (isLang(stored)) return stored
  for (const language of languages) {
    const code = language?.toLowerCase().slice(0, 2)
    if (isLang(code)) return code
  }
  return 'pt'
}
