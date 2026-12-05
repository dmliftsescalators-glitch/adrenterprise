import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEO_PAGES, SITE_URL } from '../src/seo/pageRegistry.js'
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildLocalBusinessSchema,
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildCollectionPageSchema,
  buildProductSchema,
} from '../src/seo/schemaBuilders.js'
import { productCategories, dgSetsCategories } from '../src/data/productsData.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function safeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')
}

function buildPageSchemas(page) {
  const schemas = [buildOrganizationSchema()]
  if (page.kind === 'home') {
    schemas.push(buildLocalBusinessSchema(), buildWebSiteSchema())
    return schemas
  }

  schemas.push(buildBreadcrumbSchema(page.breadcrumbs))

  if (page.kind === 'service') {
    schemas.push(buildServiceSchema(page))
  } else if (page.kind === 'product-index') {
    const catItems = SEO_PAGES.filter((p) => p.kind === 'product-category').map((p) => ({
      name: p.h1,
      url: p.canonicalUrl,
    }))
    schemas.push(buildCollectionPageSchema(page, catItems))
  } else if (page.kind === 'product-category') {
    const cat = productCategories.find((c) => c.id === page.categoryId)
    const items = (cat?.products || []).map((prod) => {
      const dgPage =
        cat.id === 'dg-sets' ? SEO_PAGES.find((p) => p.productId === prod.id) : null
      return {
        name: prod.fullName || prod.name,
        ...(dgPage ? { url: dgPage.canonicalUrl } : {}),
      }
    })
    schemas.push(buildCollectionPageSchema(page, items))
  } else if (page.kind === 'product-detail') {
    const prod = dgSetsCategories.find((d) => d.id === page.productId)
    if (prod) {
      schemas.push(buildProductSchema(page, prod))
    }
  }

  return schemas
}

function buildPrerenderBodyHtml(page) {
  const crumbsHtml = (page.breadcrumbs || [])
    .map((b, i) => {
      const isLast = i === page.breadcrumbs.length - 1
      return isLast
        ? `<span>${escapeHtml(b.name)}</span>`
        : `<a href="${escapeHtml(b.path)}">${escapeHtml(b.name)}</a>`
    })
    .join(' / ')

  let bodySection = ''
  if (page.kind === 'product-index') {
    const cats = SEO_PAGES.filter((p) => p.kind === 'product-category')
    bodySection = `<ul>${cats
      .map(
        (c) =>
          `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.h1)}</a> — ${escapeHtml(
            c.description
          )}</li>`
      )
      .join('')}</ul>`
  } else if (page.kind === 'product-category') {
    const cat = productCategories.find((c) => c.id === page.categoryId)
    if (cat) {
      bodySection = `<p>${escapeHtml(cat.description)}</p><ul>${(cat.products || [])
        .map(
          (p) =>
            `<li><strong>${escapeHtml(p.fullName || p.name)}</strong>${
              p.brand ? ` (${escapeHtml(p.brand)})` : ''
            }: ${escapeHtml(p.description || p.typicalApplication || '')}</li>`
        )
        .join('')}</ul>`
    }
  } else if (page.kind === 'product-detail') {
    const prod = dgSetsCategories.find((d) => d.id === page.productId)
    if (prod) {
      const specsRows = (prod.specifications || [])
        .map(
          (s) =>
            `<tr><th>${escapeHtml(s.label)}</th><td>${escapeHtml(s.value)}</td></tr>`
        )
        .join('')
      bodySection = `<p>${escapeHtml(prod.description)}</p><p><strong>Typical Application:</strong> ${escapeHtml(
        prod.typicalApplication
      )}</p><p><strong>Capacities:</strong> ${escapeHtml(
        (prod.ratings || []).join(', ')
      )}</p><table><tbody>${specsRows}</tbody></table>`
    }
  }

  const relatedHtml = (page.relatedPaths || [])
    .map((p) => {
      const rel = SEO_PAGES.find((x) => x.path === p)
      return rel
        ? `<a href="${escapeHtml(rel.path)}">${escapeHtml(
            rel.breadcrumbs[rel.breadcrumbs.length - 1]?.name || rel.h1
          )}</a>`
        : ''
    })
    .filter(Boolean)
    .join(' | ')

  return `<main class="seo-prerender" style="font-family:'Plus Jakarta Sans',sans-serif;max-width:1100px;margin:0 auto;padding:2rem 1.5rem;color:#0f172a">
    <nav aria-label="Breadcrumb">${crumbsHtml}</nav>
    <p>${escapeHtml(page.eyebrow)}</p>
    <h1>${escapeHtml(page.h1)}</h1>
    <p>${escapeHtml(page.description)}</p>
    ${bodySection}
    <p><a href="/#contact">Request a Quotation</a> | <a href="/">ADR Enterprises Homepage</a></p>
    ${relatedHtml ? `<nav aria-label="Related Pages">${relatedHtml}</nav>` : ''}
  </main>`
}

function replaceMetaAndSchema(templateHtml, page) {
  const schemas = buildPageSchemas(page)
  const schemaScripts = schemas
    .map((s) => `    <script type="application/ld+json">\n${safeJsonLd(s)}\n    </script>`)
    .join('\n')

  let html = templateHtml
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  )
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(page.canonicalUrl)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(page.canonicalUrl)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  )
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(page.ogImage)}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  )
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />`
  )
  html = html.replace(
    /\s*<!-- Organization Structured Data[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `\n    <!-- Structured Data (Page Registry) -->\n${schemaScripts}`
  )

  if (page.kind === 'home') {
    const assetsDir = path.join(DIST_DIR, 'assets')
    if (fs.existsSync(assetsDir)) {
      const files = fs.readdirSync(assetsDir)
      const mobileHero = files.find((f) => /^hero-combined-mobile-.*\.webp$/.test(f))
      const desktopHero = files.find((f) => /^hero-combined-bg-.*\.webp$/.test(f))
      const preloads = [
        mobileHero
          ? `    <link rel="preload" as="image" href="/assets/${mobileHero}" type="image/webp" media="(max-width: 767px)" fetchpriority="high" />`
          : '',
        desktopHero
          ? `    <link rel="preload" as="image" href="/assets/${desktopHero}" type="image/webp" media="(min-width: 768px)" fetchpriority="high" />`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
      if (preloads) {
        html = html.replace('</head>', `${preloads}\n  </head>`)
      }
    }
  } else {
    html = html.replace(
      /<div id="root"><\/div>/i,
      `<div id="root">${buildPrerenderBodyHtml(page)}</div>`
    )
  }

  return html
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = SEO_PAGES.filter((p) => p.indexable).map((p) => {
    const priority = p.path === '/' ? '1.0' : p.kind === 'product-index' ? '0.9' : '0.8'
    return `  <url>\n    <loc>${escapeHtml(p.canonicalUrl)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    '\n'
  )}\n</urlset>\n`
}

export function generateSeoArtifacts() {
  const baseIndexPath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(baseIndexPath)) {
    throw new Error(`dist/index.html not found at ${baseIndexPath}`)
  }

  const templateHtml = fs.readFileSync(baseIndexPath, 'utf8')
  let generatedCount = 0

  for (const page of SEO_PAGES) {
    const pageHtml = replaceMetaAndSchema(templateHtml, page)
    if (page.path === '/') {
      fs.writeFileSync(baseIndexPath, pageHtml, 'utf8')
    } else {
      const relDir = page.path.replace(/^\/+|\/+$/g, '')
      const outDir = path.join(DIST_DIR, relDir)
      fs.mkdirSync(outDir, { recursive: true })
      fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8')
    }
    generatedCount += 1
  }

  const sitemapXml = buildSitemapXml()
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')
  if (fs.existsSync(PUBLIC_DIR)) {
    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8')
  }

  return { generatedCount, sitemapUrls: SEO_PAGES.filter((p) => p.indexable).length }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = generateSeoArtifacts()
  console.log(`Generated ${res.generatedCount} SEO HTML pages and ${res.sitemapUrls} sitemap URLs.`)
}
