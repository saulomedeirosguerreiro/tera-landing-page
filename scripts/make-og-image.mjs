/**
 * Gera public/og-image.png (1200×630) sem dependências: fundo azul profundo
 * com o símbolo TERA (quadrado branco, T azul-noite e bloco menta), nas
 * proporções do arquivo oficial. Rode com `node scripts/make-og-image.mjs`
 * apenas se precisar recriar a imagem.
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

const W = 1200
const H = 630
const px = Buffer.alloc(W * H * 3)

const INK = [10, 22, 51]
const ABYSS = [5, 11, 28]
const MINT = [46, 230, 176]
const WHITE = [255, 255, 255]

const put = (x, y, [r, g, b], alpha = 1) => {
  if (x < 0 || y < 0 || x >= W || y >= H) return
  const i = (y * W + x) * 3
  px[i] = px[i] * (1 - alpha) + r * alpha
  px[i + 1] = px[i + 1] * (1 - alpha) + g * alpha
  px[i + 2] = px[i + 2] * (1 - alpha) + b * alpha
}

// Fundo: gradiente do azul profundo ao abismo, com um brilho menta discreto.
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const t = Math.min(1, Math.hypot(x - W * 0.5, y - H * 0.45) / (W * 0.62))
    put(x, y, [0, 1, 2].map((c) => INK[c] * (1 - t) + ABYSS[c] * t))
    const glow = Math.max(0, 1 - Math.hypot(x - W * 0.5, y - H * 0.5) / 420)
    put(x, y, MINT, glow * glow * 0.1)
  }

// Símbolo: sistema de coordenadas 120×120 do logo, ampliado e centralizado.
const S = 2.6
const ox = Math.round((W - 120 * S) / 2)
const oy = Math.round((H - 120 * S) / 2)

function roundedRect(x0, y0, w, h, radius, color) {
  for (let y = Math.floor(y0); y < y0 + h; y++)
    for (let x = Math.floor(x0); x < x0 + w; x++) {
      const dx = Math.max(x0 + radius - x, 0, x - (x0 + w - radius))
      const dy = Math.max(y0 + radius - y, 0, y - (y0 + h - radius))
      const d = Math.hypot(dx, dy) - radius
      if (d < 0.5) put(x, y, color, Math.min(1, 0.5 - d))
    }
}
const rect = (x, y, w, h, color) => roundedRect(ox + x * S, oy + y * S, w * S, h * S, 0, color)

roundedRect(ox, oy, 120 * S, 120 * S, 28 * S, WHITE)
rect(30, 32, 60, 18, INK)
rect(51, 32, 18, 40, INK)
rect(51, 72, 18, 18, MINT)

// Codificação PNG (RGB 8 bits, sem filtro).
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc = (buf) => {
  let c = 0xffffffff
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc(body), body.length + 4)
  return out
}
const header = Buffer.alloc(13)
header.writeUInt32BE(W, 0)
header.writeUInt32BE(H, 4)
header.set([8, 2, 0, 0, 0], 8)
const raw = Buffer.alloc((W * 3 + 1) * H)
for (let y = 0; y < H; y++) px.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3)

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-image.png')
writeFileSync(
  out,
  Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]),
)
console.log('✓', out)
