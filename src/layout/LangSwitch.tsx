import { Link } from 'react-router-dom'
import { track } from '../analytics/ga'
import { useRouteKey } from '../app/context'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'
import type { Lang } from '../content/types'

const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'pt', label: 'PT', name: 'Português' },
  { id: 'en', label: 'EN', name: 'English' },
]

/** Seletor PT/EN: leva à mesma página no outro idioma (cada idioma tem URL própria). */
export function LangSwitch({ className = '' }: { className?: string }) {
  const t = useContent()
  const route = useRouteKey()
  const key = route === 'notFound' ? 'home' : route

  return (
    <nav aria-label={t.nav.language} className={`flex items-center gap-1 text-xs font-semibold tracking-[0.18em] ${className}`}>
      {LANGS.map((lang, index) => (
        <span key={lang.id} className="flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-ice/25">
              /
            </span>
          )}
          <Link
            to={routePath(key, lang.id)}
            hrefLang={lang.id === 'pt' ? 'pt-BR' : 'en'}
            lang={lang.id === 'pt' ? 'pt-BR' : 'en'}
            aria-label={lang.name}
            aria-current={t.lang === lang.id ? 'true' : undefined}
            onClick={() => t.lang !== lang.id && track('language_switch', { to: lang.id })}
            className={`rounded px-1.5 py-1 transition-colors duration-300 ${
              t.lang === lang.id ? 'text-mint' : 'text-ice/55 hover:text-ice'
            }`}
          >
            {lang.label}
          </Link>
        </span>
      ))}
    </nav>
  )
}
