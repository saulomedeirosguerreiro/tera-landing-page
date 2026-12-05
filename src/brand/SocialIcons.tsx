import { SITE, type SocialIcon } from '../config/site'

/**
 * Ícones das redes sociais em traço (24×24), na cor do texto (currentColor),
 * para combinar com o tema escuro do site. Decorativos: o nome acessível fica no link.
 */
export function SocialGlyph({ icon, size = 20 }: { icon: SocialIcon; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon === 'instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
        </>
      )}
      {icon === 'tiktok' && (
        <>
          <path d="M14.5 3v11a4 4 0 1 1-4-4" />
          <path d="M14.5 3c.4 2.6 2.1 4.2 4.5 4.5" />
        </>
      )}
      {icon === 'whatsapp' && (
        <>
          <path d="M3.5 20.5l1.14-4.25A8.5 8.5 0 1 1 7.75 19.36z" />
          <path
            d="M9 8.6c0-.4.3-.8.7-.8h.8c.3 0 .5.2.6.4l.6 1.5c.1.3 0 .6-.2.8l-.6.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.6c.2-.2.5-.3.8-.2l1.5.6c.2.1.4.3.4.6v.8c0 .4-.4.7-.8.7A6.6 6.6 0 0 1 9 8.6z"
            strokeWidth={1.4}
          />
        </>
      )}
    </svg>
  )
}

/** Fileira de ícones redondos com as redes da TERA (Instagram, TikTok, WhatsApp). */
export function SocialLinks({ className = '', label }: { className?: string; label: (name: string) => string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {SITE.social.map((item) => (
        <li key={item.url}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label(item.label)}
            title={item.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ice/15 text-ice/70 transition-colors duration-300 hover:border-mint hover:text-mint focus-visible:border-mint focus-visible:text-mint"
          >
            <SocialGlyph icon={item.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
