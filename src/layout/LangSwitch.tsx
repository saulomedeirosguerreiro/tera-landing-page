import { track } from '../analytics/ga'
import { useContent, useLang } from '../i18n'
import type { Lang } from '../content/types'

const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'pt', label: 'PT', name: 'Português' },
  { id: 'en', label: 'EN', name: 'English' },
]

/** Seletor PT/EN: troca o idioma na própria página (a URL não muda) e lembra a escolha. */
export function LangSwitch({ className = '' }: { className?: string }) {
  const t = useContent()
  const { lang: current, setLang } = useLang()

  return (
    <nav aria-label={t.nav.language} className={`flex items-center gap-1 text-xs font-semibold tracking-[0.18em] ${className}`}>
      {LANGS.map((lang, index) => (
        <span key={lang.id} className="flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-ice/25">
              /
            </span>
          )}
          <button
            type="button"
            lang={lang.id === 'pt' ? 'pt-BR' : 'en'}
            aria-label={lang.name}
            aria-pressed={current === lang.id}
            onClick={() => {
              if (current === lang.id) return
              track('language_switch', { to: lang.id })
              setLang(lang.id)
            }}
            className={`cursor-pointer rounded px-1.5 py-1 tracking-[0.18em] transition-colors duration-300 ${
              current === lang.id ? 'text-mint' : 'text-ice/55 hover:text-ice'
            }`}
          >
            {lang.label}
          </button>
        </span>
      ))}
    </nav>
  )
}
