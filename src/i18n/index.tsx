import { createContext, useContext, type ReactNode } from 'react'
import { pt, type Content } from '../content/pt'
import { en } from '../content/en'
import type { Lang } from '../content/types'

const CONTENT: Record<Lang, Content> = { pt, en }
const LangContext = createContext<Content>(pt)

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={CONTENT[lang]}>{children}</LangContext.Provider>
}

/** Conteúdo completo do idioma ativo (definido pela URL: /pt ou /en). */
export const useContent = () => useContext(LangContext)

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
