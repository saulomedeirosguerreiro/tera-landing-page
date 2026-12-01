import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ConsentProvider } from '../analytics/consent'
import { trackPageView } from '../analytics/ga'
import { SmoothScrollProvider, useScroll } from '../animations/motion'
import { LangProvider, useContent, useLang } from '../i18n'
import { CookieBanner } from '../layout/CookieBanner'
import { Footer } from '../layout/Footer'
import { Header } from '../layout/Header'
import { Intro, shouldPlayIntro } from '../layout/Intro'
import { Home } from '../pages/Home'
import { LegalPage } from '../pages/Legal'
import { NotFound } from '../pages/NotFound'
import seo from '../seo/routes.json'
import { useSeo, type RouteKey } from '../seo/useSeo'
import { IntroContext, RouteContext } from './context'

function SkipLink() {
  const t = useContent()
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
    >
      {t.nav.skip}
    </a>
  )
}

interface PageProps {
  route: RouteKey | 'notFound'
  introDone: boolean
  onIntroDone: () => void
  children: ReactNode
}

/** Moldura comum a todas as rotas: SEO, cabeçalho, rodapé, cookies e abertura. */
function Page({ route, introDone, onIntroDone, children }: PageProps) {
  const { lang } = useLang()
  useSeo(route === 'notFound' ? null : route, lang)
  const { scrollTo } = useScroll()
  const location = useLocation()

  // A abertura só acontece na home; nas demais rotas o conteúdo aparece direto.
  const playIntro = route === 'home' && !introDone
  useEffect(() => {
    if (route !== 'home' && !introDone) onIntroDone()
  }, [route, introDone, onIntroDone])

  useEffect(() => {
    if (!location.hash) scrollTo(0, { immediate: true })
    trackPageView(location.pathname)
  }, [location.pathname, location.hash, scrollTo])

  const intro = useMemo(() => ({ done: !playIntro }), [playIntro])

  return (
    <RouteContext.Provider value={route}>
      <IntroContext.Provider value={intro}>
        <SkipLink />
        {playIntro && <Intro onDone={onIntroDone} />}
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </IntroContext.Provider>
    </RouteContext.Provider>
  )
}

const ELEMENTS: Record<RouteKey, ReactNode> = {
  home: <Home />,
  privacy: <LegalPage kind="privacy" />,
  cookies: <LegalPage kind="cookies" />,
}

function AppRoutes() {
  const [introDone, setIntroDone] = useState(() => !shouldPlayIntro())
  const onIntroDone = useCallback(() => setIntroDone(true), [])
  const shared = { introDone, onIntroDone }

  return (
    <Routes>
      {seo.routes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <Page route={route.key as RouteKey} {...shared}>
              {ELEMENTS[route.key as RouteKey]}
            </Page>
          }
        />
      ))}
      <Route
        path="*"
        element={
          <Page route="notFound" {...shared}>
            <NotFound />
          </Page>
        }
      />
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ConsentProvider>
        <LangProvider>
          <SmoothScrollProvider>
            <AppRoutes />
          </SmoothScrollProvider>
        </LangProvider>
      </ConsentProvider>
    </BrowserRouter>
  )
}
