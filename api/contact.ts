import { contactRequestSchema, MIN_FILL_MS, type InterestId } from '../shared/contact-schema.js'

/**
 * POST /api/contact
 * Revalida os dados no servidor, aplica as proteções anti-spam e encaminha a
 * solicitação para o Google Forms da TERA (que notifica teralabb@gmail.com).
 * Nada é gravado pela aplicação: não há banco de dados nem CRM.
 */

const INTEREST_LABELS: Record<InterestId, string> = {
  software: 'Desenvolvimento de software e soluções tecnológicas',
  printing: 'Impressão 3D e fabricação digital',
  gifts: 'Brindes corporativos e produtos personalizados',
  product: 'Desenvolvimento de produtos',
  kids: 'Produtos e projetos TERA Kids',
  partnership: 'Parcerias comerciais e estratégicas',
  other: 'Outros assuntos',
}

const ENTRY_KEYS = ['NAME', 'COMPANY', 'EMAIL', 'PHONE', 'INTERESTS', 'DESCRIPTION', 'EXTRA'] as const

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })

export async function POST(request: Request): Promise<Response> {
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) {
    return json(415, { ok: false, error: 'invalid' })
  }

  let body: unknown
  try {
    const raw = await request.text()
    if (raw.length > 20_000) return json(413, { ok: false, error: 'invalid' })
    body = JSON.parse(raw)
  } catch {
    return json(400, { ok: false, error: 'invalid' })
  }

  const parsed = contactRequestSchema.safeParse(body)
  if (!parsed.success) {
    // Honeypot preenchido: responde "ok" para não dar pista ao robô, sem encaminhar nada.
    const honeypot = parsed.error.issues.some((issue) => issue.path[0] === 'website')
    if (honeypot) return json(200, { ok: true })
    return json(400, {
      ok: false,
      error: 'invalid',
      fields: parsed.error.issues.map((issue) => ({ field: issue.path.join('.'), code: issue.message })),
    })
  }

  const data = parsed.data
  if (data.elapsedMs < MIN_FILL_MS) return json(200, { ok: true })

  const env = process.env
  const formId = env.GFORM_ID
  const entries = Object.fromEntries(ENTRY_KEYS.map((key) => [key, env[`GFORM_ENTRY_${key}`]]))
  if (!formId || ENTRY_KEYS.some((key) => !entries[key])) {
    console.error('[contact] Google Forms não configurado: defina GFORM_ID e GFORM_ENTRY_*')
    return json(503, { ok: false, error: 'unconfigured' })
  }

  const form = new URLSearchParams()
  form.set(entries.NAME!, data.name)
  form.set(entries.COMPANY!, data.company)
  form.set(entries.EMAIL!, data.email)
  form.set(entries.PHONE!, data.phone)
  form.set(entries.INTERESTS!, data.interests.map((id) => INTEREST_LABELS[id]).join('; '))
  form.set(entries.DESCRIPTION!, data.description)
  form.set(entries.EXTRA!, data.extra || '—')
  if (env.GFORM_ENTRY_LANG) form.set(env.GFORM_ENTRY_LANG, data.lang)

  try {
    const response = await fetch(`https://docs.google.com/forms/d/e/${encodeURIComponent(formId)}/formResponse`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: form,
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      console.error('[contact] Google Forms respondeu', response.status)
      return json(502, { ok: false, error: 'delivery' })
    }
  } catch (error) {
    console.error('[contact] falha ao encaminhar', error instanceof Error ? error.name : 'erro')
    return json(502, { ok: false, error: 'delivery' })
  }

  return json(200, { ok: true })
}
