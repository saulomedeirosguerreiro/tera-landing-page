import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSectionNav } from '../app/context'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'
import { NAV } from '../content/types'

/** Dígitos em grade 5×7, no mesmo espírito de blocos da identidade TERA. */
const FOUR = ['10010', '10010', '10010', '11111', '00010', '00010', '00010']
const ZERO = ['01110', '10001', '10001', '10001', '10001', '10001', '01110']
const STEP = 32
const CELL = 27
const DIGIT_WIDTH = 5 * STEP
const GAP = 52
/** Bloco que "escapou" do zero: linha 1, coluna 4. */
const MISSING = { digit: 1, row: 1, col: 4 }

function Illustration({ label }: { label: string }) {
  const blocks: { x: number; y: number; order: number }[] = []
  ;[FOUR, ZERO, FOUR].forEach((digit, d) =>
    digit.forEach((line, row) =>
      [...line].forEach((cell, col) => {
        if (cell !== '1') return
        if (d === MISSING.digit && row === MISSING.row && col === MISSING.col) return
        blocks.push({ x: d * (DIGIT_WIDTH + GAP) + col * STEP, y: row * STEP, order: d * 5 + col + row })
      }),
    ),
  )
  const hole = {
    x: MISSING.digit * (DIGIT_WIDTH + GAP) + MISSING.col * STEP,
    y: MISSING.row * STEP,
  }
  const width = 3 * DIGIT_WIDTH + 2 * GAP

  return (
    <svg
      viewBox={`-60 -160 ${width + 150} 440`}
      role="img"
      aria-label={label}
      className="h-auto w-full max-w-[46rem]"
    >
      <defs>
        <radialGradient id="nf-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2EE6B0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#2EE6B0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nf-block" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C4CEE2" />
        </linearGradient>
      </defs>

      <ellipse cx={width / 2} cy="112" rx={width * 0.62} ry="150" fill="url(#nf-glow)" />
      <ellipse
        cx={width / 2}
        cy="112"
        rx={width * 0.58}
        ry="118"
        fill="none"
        stroke="#F4F6FA"
        strokeOpacity="0.14"
        strokeDasharray="2 10"
        className="nf-orbit"
      />

      {blocks.map((block) => (
        <rect
          key={`${block.x}-${block.y}`}
          x={block.x}
          y={block.y}
          width={CELL}
          height={CELL}
          rx="6"
          fill="url(#nf-block)"
          className="nf-block"
          style={{ animationDelay: `${block.order * 28}ms` }}
        />
      ))}

      {/* O espaço vazio e a trajetória do bloco que saiu do lugar. */}
      <rect
        x={hole.x}
        y={hole.y}
        width={CELL}
        height={CELL}
        rx="6"
        fill="none"
        stroke="#2EE6B0"
        strokeOpacity="0.7"
        strokeDasharray="4 5"
      />
      <path
        d={`M${hole.x + CELL / 2} ${hole.y - 6} C ${hole.x + 30} ${hole.y - 70}, ${hole.x + 120} ${hole.y - 60}, ${hole.x + 168} ${hole.y - 104}`}
        fill="none"
        stroke="#2EE6B0"
        strokeOpacity="0.45"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      <g className="nf-drift">
        <rect
          x={hole.x + 160}
          y={hole.y - 138}
          width={CELL + 7}
          height={CELL + 7}
          rx="7"
          fill="#2EE6B0"
          className="nf-spin"
        />
      </g>

      <rect x="-34" y="250" width="12" height="12" rx="3" fill="#2F6BFF" className="nf-float" />
      <rect x={width + 46} y="150" width="10" height="10" rx="3" fill="#FFB020" className="nf-float" style={{ animationDelay: '-2s' }} />
      <rect x={width * 0.36} y="-96" width="9" height="9" rx="2.5" fill="#FF5A5F" className="nf-float" style={{ animationDelay: '-4s' }} />
      <path d={`M-40 ${7 * STEP + 26}H${width + 60}`} stroke="#F4F6FA" strokeOpacity="0.12" />
    </svg>
  )
}

/** Página 404: um "404" montado em blocos, com a peça menta fora do lugar. */
export function NotFound() {
  const t = useContent()
  const { href, go } = useSectionNav()

  useEffect(() => {
    document.title = `${t.notFound.title} — TERA`
    document.documentElement.lang = t.lang === 'pt' ? 'pt-BR' : 'en'
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const created = !robots
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.appendChild(robots)
    }
    const previous = robots.content
    robots.content = 'noindex'
    return () => {
      if (created) robots.remove()
      else robots.content = previous
    }
  }, [t])

  return (
    <section className="grain relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_38%,rgba(14,29,66,0.95),transparent_72%)]"
      />
      <div className="shell relative flex flex-col items-center text-center">
        <Illustration label={t.notFound.illustration} />

        <p className="eyebrow mt-6 before:hidden">{t.notFound.code}</p>
        <h1 className="display-lg mt-5 max-w-[14ch]">{t.notFound.title}</h1>
        <p className="lead mt-6 max-w-md">{t.notFound.text}</p>

        <Link
          to={routePath('home', t.lang)}
          className="mt-9 rounded-full bg-mint px-7 py-4 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ice md:text-base"
        >
          {t.notFound.cta}
        </Link>

        <nav aria-label={t.notFound.links} className="mt-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45">{t.notFound.links}</p>
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-medium text-ice/75">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={href(id)}
                  onClick={(event) => go(id, event)}
                  className="underline decoration-ice/20 underline-offset-4 transition-colors hover:text-mint hover:decoration-mint"
                >
                  {t.nav[id as keyof typeof t.nav]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
