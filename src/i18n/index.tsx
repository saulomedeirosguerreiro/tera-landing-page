import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { pt, type Content } from '../content/pt'
import { en } from '../content/en'
import type { Lang } from '../content/types'
import { detectLang, isLang } from './detect'

const CONTENT: Record<Lang, Content> = { pt, en }
const KEY = 'tera.lang'

function readStored(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

function store(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    // Armazenamento bloqueado: a escolha vale só para esta visita.
  }
}

/** Lê os sinais do navegador; ?lang= é salvo e removido da barra de endereço. */
function initialLang(): Lang {
  const url = new URL(window.location.href)
  const param = url.searchParams.get('lang')
  if (isLang(param)) {
    store(param)
    url.searchParams.delete('lang')
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
  }
  return detectLang({
    param,
    stored: readStored(),
    languages: navigator.languages?.length ? navigator.languages : [navigator.language],
    userAgent: navigator.userAgent,
  })
}

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'pt', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    store(next)
    setLangState(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

/** Idioma ativo e função para trocá-lo (o idioma não faz parte da URL). */
export const useLang = () => useContext(LangContext)

/** Conteúdo completo do idioma ativo. */
export const useContent = (): Content => CONTENT[useContext(LangContext).lang]

/** Divide "texto com *destaque*" em trechos normais e destacados. */
export function splitHighlight(text: string): { text: string; strong: boolean }[] {
  return text
    .split('*')
    .map((part, index) => ({ text: part, strong: index % 2 === 1 }))
    .filter((part) => part.text.length > 0)
}

export function Rich({ text, className = 'text-mint' }: { text: string; className?: string }) {
  return (
    <>
      {splitHighlight(text).map((part, index) =>
        part.strong ? (
          <span key={index} className={className}>
            {part.text}
          </span>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  )
}
