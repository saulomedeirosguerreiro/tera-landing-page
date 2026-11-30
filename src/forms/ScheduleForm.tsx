import { useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  INTEREST_IDS,
  stepSchemas,
  type ContactData,
  type ContactRequest,
  type FieldErrorCode,
  type InterestId,
} from '../../shared/contact-schema'
import { track } from '../analytics/ga'
import { gsap, prefersReducedMotion } from '../animations/motion'
import { SITE } from '../config/site'
import { useContent } from '../i18n'
import { routePath } from '../seo/useSeo'
import { Cta } from '../ui/Cta'

type Field = keyof ContactData
type Errors = Partial<Record<Field, FieldErrorCode>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMPTY: ContactData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  interests: [],
  description: '',
  extra: '',
  consent: false,
}

const STEP_FIELDS: Field[][] = [['name', 'company', 'email', 'phone'], ['interests'], ['description', 'extra'], ['consent']]
const LAST = STEP_FIELDS.length - 1

const inputClass =
  'w-full rounded-xl border bg-abyss/60 px-4 py-3.5 text-base text-ice placeholder:text-ice/30 transition-colors duration-300 focus:border-mint focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-mint/30'

/**
 * Formulário de agendamento em 4 etapas (Identificação → Interesse → Projeto → Revisão).
 * Validação por etapa com o mesmo schema Zod usado no servidor, erros
 * acessíveis, honeypot + tempo mínimo contra spam e envio para /api/contact.
 */
export function ScheduleForm() {
  const t = useContent()
  const f = t.form
  const uid = useId()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<ContactData>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [website, setWebsite] = useState('')
  const startedAt = useRef<number | null>(null)
  const stepRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const direction = useRef(1)
  const moved = useRef(false)

  const id = (field: string) => `${uid}-${field}`

  const start = () => {
    if (startedAt.current !== null) return
    startedAt.current = Date.now()
    track('form_start')
  }

  const set = <K extends Field>(field: K, value: ContactData[K]) => {
    setData((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  /** Valida a etapa e devolve true se estiver correta; caso contrário, foca o primeiro campo inválido. */
  const validate = (index: number) => {
    const subset = Object.fromEntries(STEP_FIELDS[index].map((field) => [field, data[field]]))
    const result = stepSchemas[index].safeParse(subset)
    if (result.success) {
      setErrors({})
      return true
    }
    const next: Errors = {}
    for (const issue of result.error.issues) {
      const field = issue.path[0] as Field
      next[field] ??= issue.message as FieldErrorCode
    }
    setErrors(next)
    const first = STEP_FIELDS[index].find((field) => next[field])
    requestAnimationFrame(() => {
      const target = document.getElementById(id(first === 'interests' ? `interest-${INTEREST_IDS[0]}` : (first ?? '')))
      target?.focus()
    })
    return false
  }

  const goTo = (target: number) => {
    direction.current = target > step ? 1 : -1
    moved.current = true
    setErrors({})
    setStep(target)
  }

  // Transição entre etapas e foco no título da etapa (anunciado por leitores de tela).
  useLayoutEffect(() => {
    if (!moved.current) return
    headingRef.current?.focus({ preventScroll: true })
    if (!stepRef.current || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      stepRef.current,
      { autoAlpha: 0, x: 32 * direction.current },
      { autoAlpha: 1, x: 0, duration: 0.6, ease: 'expo.out', clearProps: 'transform' },
    )
    return () => {
      tween.progress(1).kill()
    }
  }, [step])

  useLayoutEffect(() => {
    if (status === 'success' || status === 'error') resultRef.current?.focus()
  }, [status])

  const submit = async () => {
    setStatus('sending')
    const payload: ContactRequest = {
      ...data,
      lang: t.lang,
      website,
      elapsedMs: Date.now() - (startedAt.current ?? Date.now()),
    }
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!response.ok || !body?.ok) throw new Error(body?.error ?? `http_${response.status}`)
      setStatus('success')
      track('form_submit', { interests: data.interests.join(',') })
    } catch (error) {
      setStatus('error')
      track('form_error', { reason: error instanceof Error ? error.message.slice(0, 40) : 'unknown' })
    }
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    start()
    if (!validate(step)) return
    if (step < LAST) {
      track('form_step', { step: step + 2, name: f.steps[step + 1] })
      goTo(step + 1)
      return
    }
    void submit()
  }

  const reset = () => {
    setData(EMPTY)
    setErrors({})
    setStatus('idle')
    startedAt.current = null
    moved.current = false
    setStep(0)
  }

  const error = (field: Field) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="mt-2 flex items-center gap-2 text-sm text-kids-coral">
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
        {f.errors[errors[field]]}
      </p>
    ) : null

  const textField = (
    field: 'name' | 'company' | 'email' | 'phone',
    props: { type: string; autoComplete: string; inputMode?: 'email' | 'tel' },
  ) => (
    <div>
      <label htmlFor={id(field)} className="mb-2 block text-sm font-semibold text-ice/85">
        {f.fields[field]}
      </label>
      <input
        id={id(field)}
        name={field}
        {...props}
        required
        value={data[field]}
        placeholder={f.placeholders[field]}
        onChange={(event) => set(field, event.target.value)}
        aria-invalid={errors[field] ? true : undefined}
        aria-describedby={errors[field] ? id(`${field}-error`) : undefined}
        className={`${inputClass} ${errors[field] ? 'border-kids-coral' : 'border-ice/15'}`}
      />
      {error(field)}
    </div>
  )

  const textArea = (field: 'description' | 'extra', rows: number, required: boolean) => (
    <div>
      <label htmlFor={id(field)} className="mb-2 block text-sm font-semibold text-ice/85">
        {f.fields[field]}
        {!required && <span className="ml-2 font-normal text-ice/40">({f.optional})</span>}
      </label>
      <textarea
        id={id(field)}
        name={field}
        rows={rows}
        required={required}
        maxLength={2000}
        value={data[field]}
        placeholder={f.placeholders[field]}
        onChange={(event) => set(field, event.target.value)}
        aria-invalid={errors[field] ? true : undefined}
        aria-describedby={errors[field] ? id(`${field}-error`) : undefined}
        className={`${inputClass} resize-y ${errors[field] ? 'border-kids-coral' : 'border-ice/15'}`}
      />
      {error(field)}
    </div>
  )

  const card = 'glass relative rounded-3xl p-6 shadow-2xl shadow-black/30 sm:p-8 md:p-10'

  if (status === 'success') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className={`${card} flex flex-col items-start gap-6 outline-none`}>
        <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-ink">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="display-md">{f.success.title}</h3>
        <p className="lead">{f.success.text}</p>
        <button type="button" onClick={reset} className="text-sm font-semibold text-ice/70 underline decoration-ice/30 underline-offset-4 hover:text-mint">
          {f.success.again}
        </button>
      </div>
    )
  }

  const review: [string, string, number][] = [
    [f.fields.name, data.name, 0],
    [f.fields.company, data.company, 0],
    [f.fields.email, data.email, 0],
    [f.fields.phone, data.phone, 0],
    [f.fields.interests, data.interests.map((item) => f.interests[item]).join(' · '), 1],
    [f.fields.description, data.description, 2],
    [f.fields.extra, data.extra || f.empty, 2],
  ]
  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form noValidate onSubmit={onSubmit} onFocus={start} aria-labelledby={id('title')} className={card}>
      <div className="mb-8 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id={id('title')} className="text-xl font-bold tracking-tight md:text-2xl">
            {f.title}
          </h3>
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ice/50" aria-live="polite">
            {f.progress.replace('{current}', String(step + 1)).replace('{total}', String(LAST + 1))}
          </p>
        </div>
        <ol className="grid grid-cols-4 gap-2">
          {f.steps.map((label, index) => (
            <li key={label} aria-current={index === step ? 'step' : undefined} className="flex flex-col gap-2">
              <span className="h-1 overflow-hidden rounded-full bg-ice/10">
                <span
                  className={`block h-full origin-left rounded-full bg-mint transition-transform duration-700 ease-cine ${
                    index <= step ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </span>
              <span className={`text-[0.7rem] font-semibold tracking-wide transition-colors ${index === step ? 'text-mint' : index < step ? 'text-ice/70' : 'text-ice/35'}`}>
                <span className="max-sm:sr-only">{label}</span>
                <span aria-hidden="true" className="sm:hidden">
                  0{index + 1}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div ref={stepRef}>
        <h4 ref={headingRef} tabIndex={-1} className="mb-6 text-base font-medium text-mist outline-none">
          {f.stepIntro[step]}
        </h4>

        {hasErrors && (
          <p role="alert" className="mb-5 rounded-xl border border-kids-coral/40 bg-kids-coral/10 px-4 py-3 text-sm text-ice">
            {f.errorSummary}
          </p>
        )}

        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">{textField('name', { type: 'text', autoComplete: 'name' })}</div>
            <div className="sm:col-span-2">{textField('company', { type: 'text', autoComplete: 'organization' })}</div>
            {textField('email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
            {textField('phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
          </div>
        )}

        {step === 1 && (
          <fieldset aria-describedby={errors.interests ? id('interests-error') : undefined}>
            <legend className="sr-only">{f.fields.interests}</legend>
            <div className="flex flex-col gap-2.5">
              {INTEREST_IDS.map((interest: InterestId) => {
                const checked = data.interests.includes(interest)
                return (
                  <label
                    key={interest}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 text-[0.95rem] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mint ${
                      checked ? 'border-mint bg-mint/10 text-ice' : 'border-ice/15 text-ice/80 hover:border-ice/40'
                    }`}
                  >
                    <input
                      id={id(`interest-${interest}`)}
                      type="checkbox"
                      name="interests"
                      value={interest}
                      checked={checked}
                      onChange={() =>
                        set('interests', checked ? data.interests.filter((item) => item !== interest) : [...data.interests, interest])
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300 ${
                        checked ? 'border-mint bg-mint text-ink' : 'border-ice/35'
                      }`}
                    >
                      {checked && (
                        <svg viewBox="0 0 12 12" width="11" height="11" fill="none">
                          <path d="m2.5 6.2 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    {f.interests[interest]}
                  </label>
                )
              })}
            </div>
            {error('interests')}
          </fieldset>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            {textArea('description', 5, true)}
            {textArea('extra', 3, false)}
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            <dl className="divide-y divide-ice/10 rounded-2xl border border-ice/10">
              {review.map(([label, value, target]) => (
                <div key={label} className="grid gap-1 px-4 py-3.5 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ice/45">{label}</dt>
                  <dd className="whitespace-pre-wrap break-words text-sm text-ice/90">{value}</dd>
                  <dd>
                    <button
                      type="button"
                      onClick={() => goTo(target)}
                      aria-label={`${f.edit}: ${label}`}
                      className="text-xs font-semibold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint"
                    >
                      {f.edit}
                    </button>
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ice/85">
                <input
                  id={id('consent')}
                  type="checkbox"
                  checked={data.consent}
                  onChange={(event) => set('consent', event.target.checked)}
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={`${id('privacy')}${errors.consent ? ` ${id('consent-error')}` : ''}`}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-mint"
                />
                <span>{f.consent}</span>
              </label>
              {error('consent')}
              <p id={id('privacy')} className="mt-3 text-xs leading-relaxed text-mist">
                {f.privacyNotice}{' '}
                <Link to={routePath('privacy', t.lang)} className="text-ice underline decoration-ice/30 underline-offset-4 hover:text-mint">
                  {f.privacyLink}
                </Link>
                .
              </p>
            </div>

            {status === 'error' && (
              <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border border-kids-coral/40 bg-kids-coral/10 px-4 py-3.5 text-sm outline-none">
                <p className="font-semibold">{f.failure.title}</p>
                <p className="mt-1 text-ice/85">
                  {f.failure.text}{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold underline underline-offset-4 hover:text-mint">
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Honeypot anti-spam: invisível para pessoas e fora da ordem de tabulação. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>{f.honeypot}</label>
        <input
          id={id('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={status === 'sending'}
            className="rounded-full px-2 py-3 text-sm font-semibold text-ice/70 transition-colors hover:text-ice disabled:opacity-50"
          >
            ← {f.back}
          </button>
        ) : (
          <span />
        )}
        <Cta type="submit" disabled={status === 'sending'} arrow={status !== 'sending'}>
          {status === 'sending' ? f.sending : step === LAST ? (status === 'error' ? f.failure.retry : f.submit) : f.next}
        </Cta>
      </div>
    </form>
  )
}
