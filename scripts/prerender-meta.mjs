/**
 * Pós-build: gera um HTML por rota (dist/index.html, dist/privacidade/index.html…)
 * com título, descrição, canonical, Open Graph e dados estruturados — é isso que
 * buscadores e redes sociais leem, já que o conteúdo é renderizado no cliente.
 * O idioma não faz parte da URL: os metadados estáticos saem em português
 * (idioma padrão; robôs de busca também recebem PT no cliente).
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
const LANG = 'pt'

const esc = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const KEYWORDS =
  'desenvolvimento de software, soluções tecnológicas, impressão 3D, fabricação digital, brindes corporativos, produtos personalizados, desenvolvimento de produtos, inovação, Fortaleza'

function structuredData(route) {
  const organization = {
    '@type': 'Organization',
    '@id': `${seo.origin}/#organization`,
    name: 'TERA',
    url: seo.origin,
    logo: `${seo.origin}/favicon.svg`,
    email: 'teralabb@gmail.com',
    telephone: '+55-85-99104-1549',
    sameAs: ['https://www.instagram.com/teralab.br/', 'https://www.tiktok.com/@tera38031'],
    slogan: 'Tecnologia que transforma ideias em realidade.',
    description: route.description[LANG],
    address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
    areaServed: [
      { '@type': 'City', name: 'Fortaleza' },
      { '@type': 'AdministrativeArea', name: 'Região Metropolitana de Fortaleza' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    knowsAbout: KEYWORDS.split(', '),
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
    name: route.title[LANG],
    description: route.description[LANG],
    inLanguage: ['pt-BR', 'en'],
    isPartOf: { '@id': `${seo.origin}/#website` },
    about: { '@id': `${seo.origin}/#organization` },
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website, page] })
}

function head(route) {
  const url = seo.origin + route.path
  const image = seo.origin + seo.ogImage
  const title = route.title[LANG]
  const description = route.description[LANG]
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    route.key === 'home' ? `<meta name="keywords" content="${esc(KEYWORDS)}" />` : '',
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TERA" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:locale:alternate" content="en_US" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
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

// dist/index.html é a home (/) e também o fallback da SPA.
for (const route of seo.routes) {
  const html = template.replace(marker, head(route)).replace(/<html lang="[^"]*"/, '<html lang="pt-BR"')
  const file = join(dist, route.path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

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
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seo.routes
  .map(
    (route) => `  <url>
    <loc>${seo.origin + route.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${route.key === 'home' ? '1.0' : '0.3'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)

console.log(`✓ metadados por rota: ${seo.routes.map((route) => route.path).join(', ')} + 404.html + sitemap.xml`)
