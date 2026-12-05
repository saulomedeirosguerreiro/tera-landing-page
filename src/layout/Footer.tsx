import { Link } from 'react-router-dom'
import { useConsent } from '../analytics/consent'
import { useSectionNav } from '../app/context'
import { TeraLogo } from '../brand/Logo'
import { SocialGlyph, SocialLinks } from '../brand/SocialIcons'
import { SITE } from '../config/site'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'
import { NAV, UNIT_COLORS, type UnitId } from '../content/types'
import { LangSwitch } from './LangSwitch'

const UNITS: UnitId[] = ['lab', 'kids', 'studio']

export function Footer() {
  const t = useContent()
  const { href, go } = useSectionNav()
  const { openPreferences } = useConsent()
  const link = 'text-ice/70 transition-colors duration-300 hover:text-mint'
  const heading = 'mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45'

  return (
    <footer className="relative border-t border-ice/10 bg-abyss">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="flex flex-col items-start gap-5">
          <a href={href('top')} onClick={(event) => go('top', event)} aria-label={t.nav.home} className="rounded-lg">
            <TeraLogo size={34} />
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-mist">{t.footer.tagline}</p>
          <LangSwitch />
        </div>

        <nav aria-label={t.footer.institutional}>
          <h2 className={heading}>{t.footer.institutional}</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {NAV.map((id) => (
              <li key={id}>
                <a href={href(id)} onClick={(event) => go(id, event)} className={link}>
                  {t.nav[id as keyof typeof t.nav]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.units}>
          <h2 className={heading}>{t.footer.units}</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {UNITS.map((unit) => (
              <li key={unit}>
                <a href={href(`unit-${unit}`)} onClick={(event) => go(`unit-${unit}`, event)} className={link}>
                  {UNIT_COLORS[unit].label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t.footer.contact}</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="text-ice underline decoration-ice/25 underline-offset-4 transition-colors hover:text-mint hover:decoration-mint">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ice/70 transition-colors duration-300 hover:text-mint"
              >
                <SocialGlyph icon="whatsapp" size={16} />
                {SITE.whatsapp.display}
              </a>
            </li>
            <li className="text-mist">{t.footer.location}</li>
            <li>
              <a href={href('contact')} onClick={(event) => go('contact', event)} className={link}>
                {t.nav.cta} →
              </a>
            </li>
          </ul>
          {SITE.social.length > 0 && (
            <SocialLinks className="mt-6" label={(name) => t.footer.socialLabel.replace('{name}', name)} />
          )}
        </div>
      </div>

      <div className="border-t border-ice/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ice/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} TERA. {t.footer.rights}
          </p>
          <nav aria-label={t.footer.legal}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link to={routePath('privacy')} className="transition-colors hover:text-mint">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to={routePath('cookies')} className="transition-colors hover:text-mint">
                  {t.footer.cookies}
                </Link>
              </li>
              <li>
                <button type="button" onClick={openPreferences} className="transition-colors hover:text-mint">
                  {t.footer.preferences}
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
