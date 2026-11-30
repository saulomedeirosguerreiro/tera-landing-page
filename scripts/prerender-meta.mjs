/**
 * Pós-build: gera um HTML por rota (dist/pt/index.html, dist/en/index.html…)
 * com <html lang>, título, descrição, canonical, hreflang, Open Graph e
 * dados estruturados corretos para cada idioma — é isso que buscadores e
 * redes sociais leem, já que o conteúdo é renderizado no cliente.
 * Também gera o sitemap.xml a partir das mesmas rotas.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const seo = JSON.parse(await readFile(join(root, 'src/seo/routes.json'), 'utf8'))
const template = await readFile(join(dist, 'index.html'), 'utf8')
const gsc = process.env.VITE_GSC_VERIFICATION

const esc = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const hreflang = (lang) => (lang === 'pt' ? 'pt-BR' : 'en')

const KEYWORDS = {
  pt: 'desenvolvimento de software, soluções tecnológicas, impressão 3D, fabricação digital, brindes corporativos, produtos personalizados, desenvolvimento de produtos, inovação, Fortaleza',
  en: 'software development, technology solutions, 3D printing, digital fabrication, corporate gifts, custom products, product development, innovation, Fortaleza',
}

function structuredData(route) {
  const organization = {
    '@type': 'Organization',
    '@id': `${seo.origin}/#organization`,
    name: 'TERA',
    url: seo.origin,
    logo: `${seo.origin}/favicon.svg`,
    email: 'teralabb@gmail.com',
    slogan:
      route.lang === 'pt'
        ? 'Tecnologia que transforma ideias em realidade.'
        : 'Technology that turns ideas into reality.',
    description: route.description,
    address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
    areaServed: [
      { '@type': 'City', name: 'Fortaleza' },
      { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Fortaleza' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    knowsAbout: KEYWORDS[route.lang].split(', '),
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${seo.origin}/#website`,
    url: seo.origin,
    name: 'TERA',
    inLanguage: ['pt-BR', 'en'],
    publisher: { '@id': `${seo.origin}/#organization` },
  }
  const page = {
    '@type': 'WebPage',
    url: seo.origin + route.path,
    name: route.title,
    description: route.description,
    inLanguage: hreflang(route.lang),
    isPartOf: { '@id': `${seo.origin}/#website` },
    about: { '@id': `${seo.origin}/#organization` },
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website, page] })
}

function head(route) {
  const url = seo.origin + route.path
  const alternates = seo.routes.filter((item) => item.key === route.key)
  const image = seo.origin + seo.ogImage
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.key === 'home' ? `<meta name="keywords" content="${esc(KEYWORDS[route.lang])}" />` : '',
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map((alt) => `<link rel="alternate" hreflang="${hreflang(alt.lang)}" href="${seo.origin + alt.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${seo.origin + alternates.find((alt) => alt.lang === 'pt').path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TERA" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${route.lang === 'pt' ? 'pt_BR' : 'en_US'}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="geo.region" content="BR-CE" />`,
    `<meta name="geo.placename" content="Fortaleza" />`,
    gsc ? `<meta name="google-site-verification" content="${esc(gsc)}" />` : '',
    `<script type="application/ld+json">${structuredData(route)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

const marker = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
if (!marker.test(template)) throw new Error('Marcadores <!--seo:start/end--> não encontrados em dist/index.html')

for (const route of seo.routes) {
  const html = template
    .replace(marker, head(route))
    .replace(/<html lang="[^"]*"/, `<html lang="${hreflang(route.lang)}"`)
  const file = join(dist, route.path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

// A raiz (fallback da SPA) usa os metadados da home em português.
const home = seo.routes.find((route) => route.key === 'home' && route.lang === 'pt')
await writeFile(join(dist, 'index.html'), template.replace(marker, head(home)))

// 404.html: a Vercel serve este arquivo, com status 404, para qualquer endereço
// que não exista. O app inicia nele e mostra a página "não encontrada".
await writeFile(
  join(dist, '404.html'),
  template.replace(
    marker,
    ['<title>Página não encontrada — TERA</title>', '<meta name="robots" content="noindex" />'].join('\n    '),
  ),
)

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${seo.routes
  .map((route) => {
    const alternates = seo.routes
      .filter((item) => item.key === route.key)
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${hreflang(alt.lang)}" href="${seo.origin + alt.path}" />`)
      .join('\n')
    return `  <url>
    <loc>${seo.origin + route.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${route.key === 'home' ? '1.0' : '0.3'}</priority>
${alternates}
  </url>`
  })
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)

console.log(`✓ metadados por idioma: ${seo.routes.map((route) => route.path).join(', ')} + 404.html + sitemap.xml`)
