import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { disableAnalytics, enableAnalytics } from './ga'

const KEY = 'tera-consent'
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

interface Stored {
  analytics: boolean
  at: number
}

interface ConsentValue {
  /** null = visitante ainda não escolheu. */
  analytics: boolean | null
  bannerOpen: boolean
  save: (analytics: boolean) => void
  openPreferences: () => void
  closePreferences: () => void
}

function read(): Stored | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Stored
    if (typeof value.analytics !== 'boolean' || Date.now() - value.at > MAX_AGE_MS) return null
    return value
  } catch {
    return null
  }
}

const ConsentContext = createContext<ConsentValue | null>(null)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [analytics, setAnalytics] = useState<boolean | null>(() => read()?.analytics ?? null)
  const [bannerOpen, setBannerOpen] = useState(() => read() === null)

  useEffect(() => {
    if (analytics) enableAnalytics()
    else disableAnalytics()
  }, [analytics])

  const save = useCallback((value: boolean) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ analytics: value, at: Date.now() } satisfies Stored))
    } catch {
      /* armazenamento indisponível: a escolha vale só para esta visita */
    }
    setAnalytics(value)
    setBannerOpen(false)
  }, [])

  const value = useMemo<ConsentValue>(
    () => ({
      analytics,
      bannerOpen,
      save,
      openPreferences: () => setBannerOpen(true),
      closePreferences: () => setBannerOpen(false),
    }),
    [analytics, bannerOpen, save],
  )

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
  const value = useContext(ConsentContext)
  if (!value) throw new Error('useConsent fora de ConsentProvider')
  return value
}
