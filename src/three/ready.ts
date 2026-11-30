/**
 * Sinal de que a cena do Hero já desenhou o primeiro quadro (ou caiu no
 * fallback). A abertura espera por ele para que a compilação dos shaders
 * aconteça escondida atrás da cortina, sem engasgar a animação.
 */
const EVENT = 'tera:hero-ready'
let ready = false

export const isHeroReady = () => ready

export function markHeroReady() {
  if (ready) return
  ready = true
  window.dispatchEvent(new Event(EVENT))
}

export function onHeroReady(callback: () => void) {
  if (ready) {
    callback()
    return () => {}
  }
  window.addEventListener(EVENT, callback, { once: true })
  return () => window.removeEventListener(EVENT, callback)
}
