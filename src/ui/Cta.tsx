import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '../animations/motion'

interface Props {
  children: ReactNode
  href?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  arrow?: boolean
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M5.5 3H13v7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Botão/link de chamada principal, com microinterações:
 * preenchimento que sobe no hover, seta que avança e leve efeito magnético
 * (apenas em ponteiros precisos e sem prefers-reduced-motion).
 */
export function Cta({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled,
  className = '',
  arrow = true,
}: Props) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      gsap.to(el, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.18,
        y: (event.clientY - rect.top - rect.height / 2) * 0.3,
        duration: 0.5,
        ease: 'power3.out',
      })
    }
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
    }
  }, [])

  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold tracking-tight transition-[color,border-color,opacity] duration-500 will-change-transform disabled:cursor-not-allowed disabled:opacity-50'
  const sizes = size === 'lg' ? 'px-8 py-5 text-base md:text-lg' : 'px-6 py-3.5 text-sm md:text-[0.95rem]'
  const variants =
    variant === 'primary'
      ? 'bg-mint text-ink shadow-[0_0_0_0_rgba(46,230,176,0.5)] hover:shadow-[0_0_48px_-6px_rgba(46,230,176,0.55)]'
      : 'border border-ice/25 text-ice hover:border-mint hover:text-mint'

  const content = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full rounded-full bg-ice transition-transform duration-500 ease-cine group-hover:translate-y-0 group-focus-visible:translate-y-0"
        />
      )}
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span className="relative z-10 transition-transform duration-500 ease-cine group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45">
          <Arrow />
        </span>
      )}
    </>
  )
  const classes = `${base} ${sizes} ${variants} ${className}`

  if (href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    )
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  )
}
