import { z } from 'zod'

/**
 * Schema único do formulário de agendamento.
 * Usado no frontend (validação por etapa) e na função serverless `api/contact.ts`.
 * As mensagens são códigos traduzidos em `src/content/*` (form.errors).
 */
export const INTEREST_IDS = [
  'software',
  'printing',
  'gifts',
  'product',
  'kids',
  'partnership',
  'other',
] as const
export type InterestId = (typeof INTEREST_IDS)[number]

export type FieldErrorCode = 'required' | 'short' | 'long' | 'email' | 'phone' | 'select' | 'consent'

const text = (min: number, max: number) =>
  z.string().trim().min(1, 'required').min(min, 'short').max(max, 'long')

export const identificationSchema = z.object({
  name: text(3, 120),
  company: text(2, 120),
  email: z
    .string()
    .trim()
    .min(1, 'required')
    .max(160, 'long')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'email'),
  phone: z
    .string()
    .trim()
    .min(1, 'required')
    .regex(/^[+()\d\s.-]{8,22}$/, 'phone')
    .refine((value) => value.replace(/\D/g, '').length >= 8, 'phone'),
})

export const interestSchema = z.object({
  interests: z.array(z.enum(INTEREST_IDS)).min(1, 'select').max(INTEREST_IDS.length),
})

export const projectSchema = z.object({
  description: text(20, 2000),
  extra: z.string().trim().max(2000, 'long'),
})

export const consentSchema = z.object({
  consent: z.boolean().refine((value) => value === true, 'consent'),
})

export const stepSchemas = [identificationSchema, interestSchema, projectSchema, consentSchema] as const

export const contactSchema = z.object({
  ...identificationSchema.shape,
  ...interestSchema.shape,
  ...projectSchema.shape,
  ...consentSchema.shape,
})
export type ContactData = z.infer<typeof contactSchema>

/** Payload enviado ao endpoint: dados + sinais anti-spam. */
export const contactRequestSchema = contactSchema.extend({
  lang: z.enum(['pt', 'en']),
  /** Honeypot: campo invisível que humanos deixam vazio. */
  website: z.string().max(0),
  /** Tempo (ms) entre abrir o formulário e enviar. */
  elapsedMs: z.number().int().min(0),
})
export type ContactRequest = z.infer<typeof contactRequestSchema>

/** Tempo mínimo plausível para um humano preencher as quatro etapas. */
export const MIN_FILL_MS = 4000
