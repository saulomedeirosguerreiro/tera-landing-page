import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { track } from '../analytics/ga'
import { gsap, prefersReducedMotion, useReveal, useScrollLock } from '../animations/motion'
import { useSectionNav } from '../app/context'
import { Rich, useContent } from '../i18n'
import { Cta } from '../ui/Cta'
import { useFocusTrap } from '../ui/useFocusTrap'
import type { Content } from '../content/pt'
import { UNIT_COLORS, type ProjectStatus, type UnitId } from '../content/types'
import { ProjectArt } from './ProjectArt'

type Project = Content['projects']['items'][number]

const STATUS_STYLE: Record<ProjectStatus, string> = {
  executed: 'bg-mint text-ink',
  prototype: 'bg-kids-amber text-ink',
  concept: 'border border-ice/40 bg-abyss/70 text-ice backdrop-blur',
}

function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] ${STATUS_STYLE[status]}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

/** Modal imersivo com os detalhes do projeto, sem sair da página. */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const t = useContent()
  const { href, go } = useSectionNav()
  const root = useRef<HTMLDivElement>(null)
  useScrollLock(true)
  useFocusTrap(root, true, onClose)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo('[data-modal-backdrop]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
        .fromTo('[data-modal-panel]', { yPercent: 8, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9 }, 0.05)
        .fromTo('[data-modal-item]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0.25)
    }, root)
    return () => ctx.revert()
  }, [project.id])

  const m = t.projects.modal
  const blocks: [string, string][] = [
    [m.context, project.context],
    [m.challenge, project.challenge],
    [m.solution, project.solution],
  ]
  const heading = 'mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ice/45'

  return (
    <div ref={root} className="fixed inset-0 z-50 flex items-stretch justify-center md:p-6 lg:p-10">
      <div data-modal-backdrop className="absolute inset-0 bg-abyss/85 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div
        data-modal-panel
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        data-lenis-prevent
        className="relative flex w-full max-w-7xl flex-col overflow-y-auto border-ice/10 bg-ink md:rounded-3xl md:border lg:grid lg:grid-cols-[1fr_1.1fr] lg:overflow-hidden"
      >
        <div className="relative h-[38vh] shrink-0 lg:h-auto">
          <ProjectArt id={project.id} unit={project.unit} className="absolute inset-0" />
          <div className="absolute left-5 top-5 md:left-7 md:top-7">
            <StatusBadge status={project.status} label={t.projects.status[project.status]} />
          </div>
        </div>

        <div className="flex flex-col gap-9 p-6 md:p-10 lg:overflow-y-auto lg:p-14" data-lenis-prevent>
          <header className="flex flex-col gap-4" data-modal-item>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: UNIT_COLORS[project.unit].accent }}>
              {UNIT_COLORS[project.unit].label}
            </p>
            <h2 id="project-title" className="display-md pr-12">
              {project.title}
            </h2>
            <p className="lead">{project.tagline}</p>
          </header>

          <dl className="grid grid-cols-2 gap-6 border-y border-ice/10 py-6 text-sm" data-modal-item>
            <div>
              <dt className={heading}>{m.unit}</dt>
              <dd className="font-semibold">{UNIT_COLORS[project.unit].label}</dd>
            </div>
            <div>
              <dt className={heading}>{m.status}</dt>
              <dd className="font-semibold">{t.projects.status[project.status]}</dd>
              <dd className="mt-1 text-xs leading-relaxed text-mist">{t.projects.statusHelp[project.status]}</dd>
            </div>
          </dl>

          {blocks.map(([title, text]) => (
            <section key={title} data-modal-item>
              <h3 className={heading}>{title}</h3>
              <p className="leading-relaxed text-ice/85">{text}</p>
            </section>
          ))}

          <div className="grid gap-9 sm:grid-cols-2" data-modal-item>
            {(
              [
                [m.technical, project.technical],
                [m.applications, project.applications],
              ] as [string, string[]][]
            ).map(([title, items]) => (
              <section key={title}>
                <h3 className={heading}>{title}</h3>
                <ul className="flex flex-col gap-2.5 text-sm text-ice/85">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-mint" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div data-modal-item className="pb-2">
            <Cta
              href={href('contact')}
              onClick={(event) => {
                track('cta_click', { location: 'project_modal', project: project.id })
                onClose()
                go('contact', event)
              }}
            >
              {m.cta}
            </Cta>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={m.close}
          data-autofocus
          className="glass group absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:border-mint hover:text-mint md:right-6 md:top-6"
        >
          <span aria-hidden="true" className="relative block h-4 w-4 transition-transform duration-500 ease-cine group-hover:rotate-90">
            <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-current" />
          </span>
        </button>
      </div>
    </div>
  )
}

/** Composição assimétrica: alterna cartões largos e estreitos, com desníveis. */
const LAYOUT = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-24',
  'lg:col-span-5',
  'lg:col-span-7 lg:-mt-16',
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-20',
]

/** Seção 05 — Projetos: portfólio por unidade, com status sempre visível. */
export function Projects() {
  const t = useContent()
  const root = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState<'all' | UnitId>('all')
  const [openId, setOpenId] = useState<string | null>(null)
  useReveal(root, [t.lang, filter])

  const items = t.projects.items.filter((item) => filter === 'all' || item.unit === filter)
  const open = t.projects.items.find((item) => item.id === openId) ?? null
  const close = useCallback(() => setOpenId(null), [])

  const filters: { id: 'all' | UnitId; label: string }[] = [
    { id: 'all', label: t.projects.all },
    { id: 'lab', label: 'LAB' },
    { id: 'kids', label: 'KIDS' },
    { id: 'studio', label: 'STUDIO' },
  ]

  return (
    <section ref={root} id="projects" data-section="projects" className="relative border-t border-ice/10 py-28 md:py-40">
      <div className="shell">
        <p className="eyebrow mb-10 md:mb-14" data-reveal>
          {t.projects.label}
        </p>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <h2 className="display-lg max-w-[14ch]" data-reveal>
            <Rich text={t.projects.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.projects.intro}
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-6 md:mt-20 md:flex-row md:items-center md:justify-between" data-reveal>
          <div role="group" aria-label={t.projects.filter} className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  filter === item.id ? 'border-mint bg-mint text-ink' : 'border-ice/20 text-ice/70 hover:border-ice/60 hover:text-ice'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="flex max-w-md items-start gap-3 text-xs leading-relaxed text-mist">
            <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full border border-ice/60" />
            {t.projects.disclaimer}
          </p>
        </div>

        {items.length === 0 ? (
          <p className="mt-16 text-mist">{t.projects.empty}</p>
        ) : (
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 lg:grid-cols-12 lg:gap-y-24">
            {items.map((project, index) => {
              const wide = LAYOUT[index % LAYOUT.length].includes('col-span-7')
              return (
                <li key={project.id} className={LAYOUT[index % LAYOUT.length]} data-reveal>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setOpenId(project.id)
                      track('project_view', { project: project.id, unit: project.unit, status: project.status })
                    }}
                    className="group block w-full text-left"
                  >
                    <span className={`relative block overflow-hidden rounded-3xl border border-ice/10 ${wide ? 'aspect-[16/11]' : 'aspect-[4/5] max-lg:aspect-[16/11]'}`}>
                      <ProjectArt
                        id={project.id}
                        unit={project.unit}
                        className="transition-transform duration-[1400ms] ease-cine group-hover:scale-[1.06]"
                      />
                      <span className="absolute left-4 top-4 md:left-6 md:top-6">
                        <StatusBadge status={project.status} label={t.projects.status[project.status]} />
                      </span>
                      <span className="glass absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ease-cine group-hover:scale-110 group-hover:bg-mint group-hover:text-ink md:bottom-6 md:right-6">
                        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
                          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                        </svg>
                      </span>
                    </span>
                    <span className="mt-6 flex flex-col gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: UNIT_COLORS[project.unit].accent }}>
                        {UNIT_COLORS[project.unit].label}
                      </span>
                      <span className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.035em] transition-colors duration-500 group-hover:text-mint">
                        {project.title}
                      </span>
                      <span className="max-w-md text-[0.95rem] text-mist">{project.tagline}</span>
                      <span className="sr-only">{t.projects.open}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  )
}
