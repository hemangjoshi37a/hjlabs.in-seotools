/**
 * hjLabs.in SEO Tools — Main Worker Entry Point (seo.hjlabs.in)
 *
 *   /                              -> Hub homepage (links all 3 tools)
 *   /sitemap-generator             -> XML sitemap generator tool
 *   /robots-txt-generator          -> Visual robots.txt generator tool
 *   /meta-description-generator    -> Meta description + SERP preview tool
 *   /sitemap.xml                   -> This site's own sitemap (NO noindex header)
 *   /robots.txt                    -> This site's own robots.txt
 *   /llms.txt                      -> LLM discovery file
 *
 * All tool logic is 100% client-side JS. No external servers, no data upload.
 * No rate limiting / bot blocking on page routes — required for SEO (Googlebot).
 */

import { getHomePage } from './pages/home.js';
import { getSitemapGenPage } from './pages/sitemapGen.js';
import { getRobotsGenPage } from './pages/robotsGen.js';
import { getMetaGenPage } from './pages/metaGen.js';
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter } from './pages/shared.js';
import {
  validateRequest,
  withSecurityHeaders,
  handleCorsPrefilght,
  getCorsHeaders,
} from '../../../packages/shared/security/security.js';

const PRODUCT = 'seotools';
const BASE = 'https://seo.hjlabs.in';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';

    if (request.method === 'OPTIONS') {
      return handleCorsPrefilght(request);
    }

    const validation = validateRequest(request, {
      allowedMethods: ['GET', 'HEAD'],
      requireContentType: false,
    });
    if (!validation.valid) {
      return withSecurityHeaders(
        new Response(validation.error, {
          status: validation.status,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET, HEAD' },
        }),
        PRODUCT
      );
    }

    ctx.waitUntil(trackPageview(env, url, request));

    switch (path) {
      case '/':
        return html(getHomePage());
      case '/sitemap-generator':
        return html(getSitemapGenPage());
      case '/robots-txt-generator':
        return html(getRobotsGenPage());
      case '/meta-description-generator':
        return html(getMetaGenPage());

      case '/sitemap.xml':
        // IMPORTANT: do NOT set X-Robots-Tag: noindex here — the sitemap must be crawlable.
        return withSecurityHeaders(
          new Response(getSitemap(), {
            headers: {
              'Content-Type': 'application/xml; charset=utf-8',
              'Cache-Control': 'public, max-age=3600',
              ...getCorsHeaders(request),
            },
          }),
          PRODUCT
        );

      case '/hjlabs2026sept09abc4567def8901234567890fedcba.txt':
        return new Response('hjlabs2026sept09abc4567def8901234567890fedcba', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable' },
        });
      case '/robots.txt':
        return withSecurityHeaders(
          new Response(
            `User-agent: *\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`,
            {
              headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'public, max-age=3600',
                ...getCorsHeaders(request),
              },
            }
          ),
          PRODUCT
        );

      case '/llms.txt':
        return new Response(getLlmsTxt(), {
          headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
        });

      default:
        return html(get404Page(), 404);
    }
  },
};

function html(body, status = 200) {
  const response = new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
  return withSecurityHeaders(response, PRODUCT);
}

async function trackPageview(env, url, request) {
  try {
    if (!env.DB_ANALYTICS) return;
    const stmt = env.DB_ANALYTICS.prepare(
      'INSERT INTO pageviews (site, path, referrer, ua, country, ts) VALUES (?, ?, ?, ?, ?, ?)'
    );
    await stmt.bind(
      'seo.hjlabs.in',
      url.pathname,
      request.headers.get('referer') || '',
      (request.headers.get('user-agent') || '').slice(0, 256),
      request.cf?.country || '',
      new Date().toISOString()
    ).run();
  } catch (e) { /* analytics should never break the site */ }
}

function getSitemap() {
  const lastmod = new Date().toISOString().split('T')[0];
  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/sitemap-generator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/robots-txt-generator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/meta-description-generator', priority: '0.9', changefreq: 'weekly' },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${BASE}${p.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
}

function getLlmsTxt() {
  return `# seo.hjlabs.in - Free SEO Tools (Sitemap, Robots.txt & Meta Description Generators)

> Free, privacy-first, 100% client-side SEO tools: an XML sitemap generator, a visual robots.txt generator (with WordPress and e-commerce presets), and a meta description generator with a live Google SERP preview and pixel-accurate character counter. No signup, no upload, nothing leaves the browser.

Built for developers, marketers, agencies, and bloggers who need fast, accurate technical and on-page SEO utilities without a paid subscription.

## Primary tools
- [XML Sitemap Generator](${BASE}/sitemap-generator): Paste a list of URLs and build a valid sitemap.xml (lastmod, changefreq, priority) following the sitemaps.org 0.9 protocol. Download ready for Google Search Console.
- [Robots.txt Generator](${BASE}/robots-txt-generator): Visually allow/disallow paths, set crawl-delay, declare your sitemap, and apply presets (WordPress, e-commerce, allow-all, block-all). Copy or download robots.txt.
- [Meta Description Generator](${BASE}/meta-description-generator): Write title tags and meta descriptions with a live desktop/mobile Google SERP preview and a pixel-width counter so snippets never get truncated. Export meta HTML.

## Key pages
- [Homepage / Tools Hub](${BASE}/): Overview and links to all three free SEO tools.

## Sister tools
- [Favicon and OG Image Generator](https://og.hjlabs.in)
- [JSON Formatter and 14 dev tools](https://fmt.hjlabs.in)
- [AI Image Enhancer](https://enhance.hjlabs.in)
- [DPDPA Privacy Policy Generator](https://compliance.hjlabs.in)
- [Image to C++ Converter for Arduino](https://pixel.hjlabs.in)
`;
}

function get404Page() {
  return `<!DOCTYPE html><html lang="en"><head>
${getSharedHead('Page Not Found - SEO Tools by hjLabs.in', 'Page not found.', '/404')}
${getSharedStyles()}
</head><body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav()}
<main style="max-width:700px;margin:100px auto;text-align:center;padding:40px 20px;position:relative;z-index:1">
  <h1 style="font-size:5rem;font-weight:900;background:linear-gradient(135deg,#22d3ee 0%,#60a5fa 50%,#38bdf8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:12px">404</h1>
  <p style="color:var(--text-dim);margin:20px 0;font-size:15px">The page you are looking for does not exist.</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
    <a href="/" class="btn btn-primary">Back to Home</a>
    <a href="/sitemap-generator" class="btn btn-ghost">Sitemap Generator</a>
  </div>
</main>
${getSharedFooter()}
</body></html>`;
}
