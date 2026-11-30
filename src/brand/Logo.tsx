import type { CSSProperties } from 'react'
import type { UnitId } from '../content/types'

/**
 * Logomarcas oficiais, transcritas sem alteração do arquivo de identidade
 * ("Logomarca Tera": símbolo + nome em Space Grotesk Bold; "Sugestão 3 · blocos":
 * nome montado em blocos nas cores da TERA KIDS).
 * NÃO redesenhar: geometria, proporções e cores vêm do arquivo original.
 */
const INK = '#0A1633'
const MINT = '#2EE6B0'

interface SymbolProps {
  size?: number | string
  /** `dark`: versão para fundo escuro (quadrado branco). `light`: versão principal (quadrado azul-noite). */
  variant?: 'dark' | 'light'
  title?: string
  className?: string
}

export function TeraSymbol({ size = 40, variant = 'dark', title, className }: SymbolProps) {
  const square = variant === 'dark' ? '#FFFFFF' : INK
  const letter = variant === 'dark' ? INK : '#FFFFFF'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <rect width="120" height="120" rx="28" fill={square} />
      <rect className="logo-t-bar" x="30" y="32" width="60" height="18" fill={letter} />
      <rect className="logo-t-stem" x="51" y="32" width="18" height="40" fill={letter} />
      <rect className="logo-t-block" x="51" y="72" width="18" height="18" fill={MINT} />
    </svg>
  )
}

/** Nome "tera" em blocos — identidade TERA KIDS (cores: menta, azul, âmbar, coral). */
export function KidsBlocks({ height = 28, title }: { height?: number; title?: string }) {
  return (
    <svg
      height={height}
      width={(height * 567) / 177}
      viewBox="0 0 567 177"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path
        fill="#2EE6B0"
        d="M30 0h27v27h-27zM0 30h27v27h-27zM30 30h27v27h-27zM60 30h27v27h-27zM90 30h27v27h-27zM30 60h27v27h-27zM30 90h27v27h-27zM30 120h27v27h-27zM30 150h27v27h-27zM60 150h27v27h-27zM90 150h27v27h-27z"
      />
      <path
        fill="#2F6BFF"
        transform="translate(150 0)"
        d="M30 30h27v27h-27zM60 30h27v27h-27zM0 60h27v27h-27zM90 60h27v27h-27zM0 90h27v27h-27zM30 90h27v27h-27zM60 90h27v27h-27zM90 90h27v27h-27zM0 120h27v27h-27zM30 150h27v27h-27zM60 150h27v27h-27zM90 150h27v27h-27z"
      />
      <path
        fill="#FFB020"
        transform="translate(300 0)"
        d="M0 30h27v27h-27zM60 30h27v27h-27zM90 30h27v27h-27zM0 60h27v27h-27zM30 60h27v27h-27zM0 90h27v27h-27zM0 120h27v27h-27zM0 150h27v27h-27z"
      />
      <path
        fill="#FF5A5F"
        transform="translate(450 0)"
        d="M30 30h27v27h-27zM60 30h27v27h-27zM90 60h27v27h-27zM30 90h27v27h-27zM60 90h27v27h-27zM90 90h27v27h-27zM0 120h27v27h-27zM90 120h27v27h-27zM30 150h27v27h-27zM60 150h27v27h-27zM90 150h27v27h-27z"
      />
    </svg>
  )
}

const SUFFIX: Record<UnitId, { text: string; color: string }> = {
  lab: { text: 'LAB', color: MINT },
  kids: { text: 'KIDS', color: '#FFB020' },
  studio: { text: 'STUDIO', color: '#F4F6FA' },
}

interface LogoProps {
  /** Altura do símbolo em px; o nome acompanha as proporções do arquivo original. */
  size?: number
  /** Extensão de unidade (LAB / KIDS / STUDIO) ao lado da marca. */
  unit?: UnitId
  className?: string
  style?: CSSProperties
}

/**
 * Marca horizontal para fundo escuro: símbolo + "tera".
 * Proporções do original (símbolo 88 → fonte 90, espaço 18, base 10).
 * LAB e STUDIO são extensões tipográficas; KIDS usa o nome em blocos.
 */
export function TeraLogo({ size = 36, unit, className = '', style }: LogoProps) {
  const label = unit ? `TERA ${SUFFIX[unit].text}` : 'TERA'
  const suffix = unit && (
    <span
      aria-hidden="true"
      className="font-sans font-semibold uppercase"
      style={{
        fontSize: size * 0.4,
        letterSpacing: '0.24em',
        color: SUFFIX[unit].color,
        marginLeft: size * 0.08,
        paddingLeft: size * 0.3,
        borderLeft: '1px solid rgba(244,246,250,0.28)',
        lineHeight: 1.6,
      }}
    >
      {SUFFIX[unit].text}
    </span>
  )

  if (unit === 'kids') {
    return (
      <span role="img" aria-label={label} className={`inline-flex items-center ${className}`} style={{ gap: size * 0.3, ...style }}>
        <KidsBlocks height={size * 0.82} />
        {suffix}
      </span>
    )
  }

  return (
    <span role="img" aria-label={label} className={`inline-flex items-center ${className}`} style={{ gap: size * 0.2, ...style }}>
      <TeraSymbol size={size} variant="dark" />
      <span
        aria-hidden="true"
        className="font-brand font-bold text-white"
        style={{ fontSize: size * 1.02, lineHeight: 1, letterSpacing: '-0.04em', paddingBottom: size * 0.11 }}
      >
        tera
      </span>
      {suffix}
    </span>
  )
}
