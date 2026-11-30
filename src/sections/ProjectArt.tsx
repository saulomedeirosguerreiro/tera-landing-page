import { useId, useMemo } from 'react'
import type { UnitId } from '../content/types'

/** Gerador pseudoaleatório determinístico: a mesma arte para o mesmo projeto. */
function seeded(text: string) {
  let h = 1779033703 ^ text.length
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

const KIDS = ['#2EE6B0', '#2F6BFF', '#FFB020', '#FF5A5F']

/**
 * Arte generativa dos projetos conceituais (sem fotografias: não há imagens
 * de projetos reais nesta versão). Cada unidade tem a sua linguagem:
 * LAB = malha técnica · KIDS = blocos coloridos · STUDIO = composição editorial.
 * Substitua por imagens reais em `Projects.tsx` quando existirem.
 */
export function ProjectArt({ id, unit, className = '' }: { id: string; unit: UnitId; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const shapes = useMemo(() => {
    const rand = seeded(id)
    const out: React.ReactNode[] = []

    if (unit === 'lab') {
      const cols = 10
      const rows = 7
      const cell = 80
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const r = rand()
          if (r > 0.42) continue
          const mint = r < 0.09
          out.push(
            <rect
              key={`c${x}-${y}`}
              x={x * cell + 6}
              y={y * cell + 6}
              width={cell - 12}
              height={cell - 12}
              rx="6"
              fill={mint ? '#2EE6B0' : '#1B3270'}
              opacity={mint ? 0.95 : 0.25 + r * 1.3}
            />,
          )
        }
      const cx = 180 + rand() * 440
      const cy = 160 + rand() * 240
      out.push(
        <circle key="ring" cx={cx} cy={cy} r={150 + rand() * 60} fill="none" stroke="#2EE6B0" strokeOpacity="0.55" strokeWidth="1.5" />,
        <circle key="ring2" cx={cx} cy={cy} r={60 + rand() * 30} fill="none" stroke="#F4F6FA" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 8" />,
        <path key="axis" d={`M0 ${cy}H800M${cx} 0V560`} stroke="#F4F6FA" strokeOpacity="0.12" />,
      )
    } else if (unit === 'kids') {
      const size = 62
      for (let i = 0; i < 26; i++) {
        const x = Math.floor(rand() * 12) * (size + 6) + 6
        const y = Math.floor(rand() * 8) * (size + 6) + 6
        const color = KIDS[Math.floor(rand() * KIDS.length)]
        out.push(
          rand() > 0.3 ? (
            <rect key={i} x={x} y={y} width={size} height={size} rx="10" fill={color} opacity={0.75 + rand() * 0.25} />
          ) : (
            <circle key={i} cx={x + size / 2} cy={y + size / 2} r={size / 2} fill={color} opacity={0.8 + rand() * 0.2} />
          ),
        )
      }
    } else {
      const cx = 250 + rand() * 300
      const cy = 300 + rand() * 60
      const r = 120 + rand() * 50
      out.push(
        <circle key="obj" cx={cx} cy={cy} r={r} fill={`url(#g${uid})`} />,
        <ellipse key="shadow" cx={cx} cy={cy + r + 26} rx={r * 0.9} ry="12" fill="#000" opacity="0.45" />,
        <path
          key="arc"
          d={`M${cx - r * 1.9} ${cy + r * 0.2}A${r * 1.9} ${r * 1.9} 0 0 1 ${cx + r * 1.5} ${cy - r * 1.2}`}
          fill="none"
          stroke="#F4F6FA"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />,
        <path key="base" d={`M60 ${cy + r + 30}H740`} stroke="#F4F6FA" strokeOpacity="0.22" />,
        <circle key="dot" cx={cx + r * 1.5} cy={cy - r * 1.2} r="7" fill="#2EE6B0" />,
        <rect key="tag" x={600 - rand() * 60} y={90 + rand() * 40} width="92" height="2" fill="#F4F6FA" opacity="0.5" />,
      )
    }
    return out
  }, [id, unit, uid])

  return (
    <svg
      viewBox="0 0 800 560"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0E1D42" />
          <stop offset="1" stopColor="#050B1C" />
        </linearGradient>
        <radialGradient id={`g${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#C9D2E3" />
          <stop offset="1" stopColor="#5B6577" />
        </radialGradient>
        <radialGradient id={`v${uid}`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#050B1C" stopOpacity="0" />
          <stop offset="1" stopColor="#050B1C" stopOpacity="0.75" />
        </radialGradient>
      </defs>
      <rect width="800" height="560" fill={`url(#bg${uid})`} />
      {shapes}
      <rect width="800" height="560" fill={`url(#v${uid})`} />
    </svg>
  )
}
