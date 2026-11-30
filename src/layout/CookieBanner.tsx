import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { useConsent } from '../analytics/consent'
import { useIntro } from '../app/context'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'

/**
 * Aviso de cookies (LGPD): aceitar, rejeitar ou personalizar.
 * Não bloqueia a navegação; os cookies opcionais só são ativados após a escolha.
 * Pode ser reaberto pelo link "Preferências de cookies" no rodapé.
 */
export function CookieBanner() {
  const t = useContent()
  const intro = useIntro()
  const { analytics, bannerOpen, save, closePreferences } = useConsent()
  const [custom, setCustom] = useState(false)
  const [choice, setChoice] = useState(analytics ?? false)
  const titleId = useId()
  const reopened = analytics !== null

  useEffect(() => {
    if (bannerOpen) {
      setChoice(analytics ?? false)
      setCustom(reopened)
    }
  }, [bannerOpen, analytics, reopened])

  if (!bannerOpen || !intro.done) return null

  const button =
    'rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300'

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="glass fixed inset-x-3 bottom-3 z-[45] max-h-[80dvh] overflow-y-auto rounded-2xl p-5 shadow-2xl shadow-black/40 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-sm sm:p-6"
      data-lenis-prevent
    >
      <h2 id={titleId} className="text-base font-bold tracking-tight">
        {t.cookies.title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-mist">
        {t.cookies.text}{' '}
        <Link to={routePath('cookies', t.lang)} className="text-ice underline decoration-ice/30 underline-offset-4 hover:text-mint">
          {t.cookies.policy}
        </Link>
        .
      </p>

      {custom && (
        <div className="mt-4 flex flex-col gap-3 border-t border-ice/10 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">{t.cookies.essential.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-mist">{t.cookies.essential.text}</p>
            </div>
            <span className="shrink-0 rounded-full bg-ice/10 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-ice/70">
              {t.cookies.essential.always}
            </span>
          </div>
          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="block text-sm font-semibold">{t.cookies.analytics.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-mist">{t.cookies.analytics.text}</span>
            </span>
            <span className="relative mt-0.5 inline-flex shrink-0">
              <input
                type="checkbox"
                role="switch"
                checked={choice}
                onChange={(event) => setChoice(event.target.checked)}
                className="peer sr-only"
              />
              <span className="h-6 w-11 rounded-full bg-ice/15 transition-colors duration-300 peer-checked:bg-mint peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-mint" />
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-ice transition-transform duration-300 peer-checked:translate-x-5 peer-checked:bg-ink" />
            </span>
          </label>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {custom ? (
          <button type="button" onClick={() => save(choice)} className={`${button} bg-mint text-ink hover:bg-ice`}>
            {t.cookies.save}
          </button>
        ) : (
          <button type="button" onClick={() => save(true)} className={`${button} bg-mint text-ink hover:bg-ice`}>
            {t.cookies.accept}
          </button>
        )}
        <button type="button" onClick={() => save(false)} className={`${button} border border-ice/25 hover:border-mint hover:text-mint`}>
          {t.cookies.reject}
        </button>
        {!custom && (
          <button type="button" onClick={() => setCustom(true)} className={`${button} text-ice/75 underline decoration-ice/30 underline-offset-4 hover:text-mint`}>
            {t.cookies.customize}
          </button>
        )}
        {reopened && (
          <button type="button" onClick={closePreferences} className={`${button} ml-auto text-ice/60 hover:text-ice`}>
            {t.nav.close}
          </button>
        )}
      </div>
    </aside>
  )
}
