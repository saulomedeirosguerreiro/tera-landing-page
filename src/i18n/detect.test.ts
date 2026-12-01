import { describe, expect, it } from 'vitest'
import { detectLang } from './detect'

const base = { param: null, stored: null, languages: [], userAgent: 'Mozilla/5.0 Chrome/140' }

describe('detectLang', () => {
  it('usa o idioma do navegador', () => {
    expect(detectLang({ ...base, languages: ['en-US', 'en'] })).toBe('en')
    expect(detectLang({ ...base, languages: ['pt-BR'] })).toBe('pt')
  })

  it('pega o primeiro idioma suportado da lista', () => {
    expect(detectLang({ ...base, languages: ['es-ES', 'en-GB', 'pt-BR'] })).toBe('en')
  })

  it('cai em PT quando nenhum idioma é suportado', () => {
    expect(detectLang({ ...base, languages: ['es-ES', 'fr'] })).toBe('pt')
    expect(detectLang(base)).toBe('pt')
  })

  it('a escolha salva vence o navegador', () => {
    expect(detectLang({ ...base, stored: 'pt', languages: ['en-US'] })).toBe('pt')
  })

  it('ignora valor salvo inválido', () => {
    expect(detectLang({ ...base, stored: 'fr', languages: ['en-US'] })).toBe('en')
  })

  it('?lang= vence tudo', () => {
    expect(detectLang({ ...base, param: 'en', stored: 'pt', languages: ['pt-BR'] })).toBe('en')
  })

  it('robôs de busca recebem PT, mesmo com navegador em inglês', () => {
    const userAgent = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
    expect(detectLang({ ...base, userAgent, languages: ['en-US'], stored: 'en' })).toBe('pt')
  })
})
