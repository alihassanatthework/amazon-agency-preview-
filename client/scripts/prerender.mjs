/**
 * Writes a real HTML document for each service route after `vite build`.
 *
 * Why: this is a single-page app, so every URL is served the same 1.4 KB
 * shell and all content — copy, metadata, JSON-LD — is injected by React once
 * the bundle runs. A browser sees the full page; anything fetching the URL
 * without executing JavaScript sees an empty document.
 *
 * That is almost certainly why four Solution Provider applications came back
 * saying the site did not describe the service offerings. It did, in the
 * browser. It did not in the response.
 *
 * So each service route gets its own document with the title, description,
 * canonical, social tags and the full OfferCatalog baked into the markup. The
 * React app still boots and takes over; `Seo` rewrites the same tags to the
 * same values on mount, so the two cannot disagree.
 *
 * The catalogue is read from `src/data/services.ts` — the module the page
 * itself renders from — through Vite's SSR loader, so there is no second copy
 * of the copy to drift. No new dependency: Vite is already the build tool.
 *
 * Scope is deliberate. Only the routes Amazon is assessing are prerendered.
 * Extending it to the rest of the site means giving every page's metadata a
 * shared source first; today those strings live inside each page component,
 * and duplicating them here would reintroduce exactly the drift this avoids.
 */
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ORIGIN = 'https://www.blazonpros.com';

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/** JSON-LD sits in a <script>, so the one sequence that can break out of it must go. */
const ld = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

async function loadServices() {
  const server = await createServer({
    root, configFile: resolve(root, 'vite.config.ts'),
    server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent',
  });
  try {
    const [services, site] = await Promise.all([
      server.ssrLoadModule('/src/data/services.ts'),
      server.ssrLoadModule('/src/data/site.ts'),
    ]);
    return { ...services, site: site.site, spn: site.spn };
  } finally {
    await server.close();
  }
}

function head({ title, description, path, schema }) {
  const url = `${ORIGIN}${path}`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BLAZON" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<script type="application/ld+json">${ld(schema)}</script>`,
  ].join('\n    ');
}

/** Replaces the shell's own title and description rather than adding a second of each. */
function render(shell, injected) {
  return shell
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace('</head>', `  ${injected}\n  </head>`);
}

const serviceSchema = (g, site, spn) => ({
  '@context': 'https://schema.org', '@type': 'Service',
  '@id': `${ORIGIN}/services/${g.slug}#service`,
  url: `${ORIGIN}/services/${g.slug}`,
  name: g.title, serviceType: g.title,
  provider: {
    '@type': 'Organization', name: 'BLAZON', url: ORIGIN,
    telephone: site.phone, areaServed: 'US', sameAs: [spn.url],
  },
  areaServed: 'US', description: g.summary,
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: `${g.title} — services included`,
    itemListElement: g.items.map((it, i) => ({
      '@type': 'Offer', position: i + 1,
      itemOffered: {
        '@type': 'Service', name: it.name,
        ...(it.description ? { description: it.description } : {}),
      },
    })),
  },
});

async function main() {
  const shell = await readFile(resolve(dist, 'index.html'), 'utf8');
  const { services, totalServices, site, spn } = await loadServices();

  const pages = [
    {
      path: '/services',
      title: `${totalServices} Amazon services, one account team — BLAZON`,
      description: 'Six disciplines run as one system on your Amazon account: account setup, listing optimization, account health, advertising & marketing, value adds and team trainings.',
      schema: {
        '@context': 'https://schema.org', '@type': 'OfferCatalog',
        name: 'BLAZON Amazon services',
        provider: { '@type': 'Organization', name: 'BLAZON', url: ORIGIN, sameAs: [spn.url] },
        itemListElement: services.map((g, i) => ({
          '@type': 'Offer', position: i + 1,
          itemOffered: {
            '@type': 'Service', name: g.title, description: g.summary,
            url: `${ORIGIN}/services/${g.slug}`, areaServed: 'US',
          },
        })),
      },
    },
    ...services.map((g) => ({
      path: `/services/${g.slug}`,
      title: `${g.title} — BLAZON`,
      description: g.summary,
      schema: serviceSchema(g, site, spn),
    })),
  ];

  for (const page of pages) {
    const out = resolve(dist, page.path.replace(/^\//, ''), 'index.html');
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, render(shell, head(page)), 'utf8');
    console.log(`prerendered ${page.path}`);
  }
  console.log(`\n${pages.length} routes written`);
}

main().catch((err) => { console.error(err); process.exit(1); });
