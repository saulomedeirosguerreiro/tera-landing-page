import { SITE } from '../config/site'

/**
 * Google Analytics 4 com carregamento condicionado ao consentimento.
 * Sem VITE_GA_ID ou sem consentimento, nada é carregado e `track` não faz nada.
 */
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let enabled = false
let loaded = false

export type AnalyticsEvent =
  | 'section_view'
  | 'cta_click'
  | 'menu_open'
  | 'unit_interaction'
  | 'project_view'
  | 'form_start'
  | 'form_step'
  | 'form_submit'
  | 'form_error'
  | 'language_switch'

const flags = () => window as unknown as Record<string, unknown>

export function enableAnalytics() {
  const id = SITE.gaId
  if (!id) return
  flags()[`ga-disable-${id}`] = false
  enabled = true
  if (loaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    return
  }
  loaded = true
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js exige o objeto `arguments`, não um array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  })
  window.gtag('js', new Date())
  window.gtag('config', id, { anonymize_ip: true })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

export function disableAnalytics() {
  const id = SITE.gaId
  enabled = false
  if (!id) return
  flags()[`ga-disable-${id}`] = true
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  const host = location.hostname
  const domains = [host, `.${host}`, `.${host.split('.').slice(-3).join('.')}`]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (name !== '_ga' && !name.startsWith('_ga_')) continue
    document.cookie = `${name}=; Max-Age=0; path=/`
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
  }
}

export function track(event: AnalyticsEvent, params: Record<string, string | number | boolean> = {}) {
  if (!enabled) return
  window.gtag?.('event', event, params)
}

export function trackPageView(path: string) {
  if (!enabled) return
  window.gtag?.('event', 'page_view', { page_path: path, page_location: location.href })
}
