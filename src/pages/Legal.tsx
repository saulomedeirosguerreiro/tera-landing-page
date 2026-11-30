import { Link } from 'react-router-dom'
import { legal, type LegalKind } from '../content/legal'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'

/** Política de Privacidade e Política de Cookies (PT/EN). */
export function LegalPage({ kind }: { kind: LegalKind }) {
  const t = useContent()
  const doc = legal[t.lang][kind]

  return (
    <article className="shell legal max-w-3xl pb-28 pt-36 md:pt-44">
      <Link
        to={routePath('home', t.lang)}
        className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-ice/60 transition-colors hover:text-mint"
      >
        ← {t.legalPage.back}
      </Link>
      <h1 className="display-md">{doc.title}</h1>
      <p className="mt-4 text-sm text-ice/50">
        {t.legalPage.updated}: {doc.updated}
      </p>
      <p className="mt-8 text-lg">{doc.intro}</p>

      {doc.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  )
}

export function NotFound() {
  const t = useContent()
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-32">
      <p className="eyebrow">404</p>
      <h1 className="display-lg">{t.notFound.title}</h1>
      <p className="lead">{t.notFound.text}</p>
      <Link
        to={routePath('home', t.lang)}
        className="rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ice"
      >
        {t.notFound.cta}
      </Link>
    </section>
  )
}
