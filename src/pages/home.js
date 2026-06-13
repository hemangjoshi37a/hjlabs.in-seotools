/**
 * Homepage / hub — links all 3 SEO tools.
 * SEO: free seo tools, sitemap generator, robots txt generator, meta description generator
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter } from './shared.js';

export function getHomePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Free SEO Tools 2026 — Sitemap, Robots.txt & Meta Description Generator',
  'Free online SEO tools: XML sitemap generator, robots.txt generator, and meta description generator with live SERP preview. 100% client-side, no signup, instant results.',
  '',
  'free seo tools, sitemap generator, robots txt generator, meta description generator, xml sitemap generator online, seo tools free, technical seo tools, serp preview, meta tag generator'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"SEO Tools by hjLabs.in","url":"https://seo.hjlabs.in/","description":"Free online SEO tools: XML sitemap generator, robots.txt generator and meta description generator.","publisher":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"},"potentialAction":{"@type":"SearchAction","target":"https://seo.hjlabs.in/?q={search_term_string}","query-input":"required name=search_term_string"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"ItemList","name":"Free SEO Tools","itemListElement":[{"@type":"ListItem","position":1,"name":"XML Sitemap Generator","url":"https://seo.hjlabs.in/sitemap-generator"},{"@type":"ListItem","position":2,"name":"Robots.txt Generator","url":"https://seo.hjlabs.in/robots-txt-generator"},{"@type":"ListItem","position":3,"name":"Meta Description Generator","url":"https://seo.hjlabs.in/meta-description-generator"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Are these SEO tools free?","acceptedAnswer":{"@type":"Answer","text":"Yes. Every tool on seo.hjlabs.in is 100% free with no signup, no account and no usage limits. All processing happens in your browser."}},{"@type":"Question","name":"Do you upload my URLs or data to a server?","acceptedAnswer":{"@type":"Answer","text":"No. The sitemap generator, robots.txt generator and meta description generator all run entirely client-side in JavaScript. Your URLs and content never leave your device."}},{"@type":"Question","name":"What SEO tools are included?","acceptedAnswer":{"@type":"Answer","text":"An XML sitemap generator, a visual robots.txt generator with WordPress and common presets, and a meta description generator with a live Google SERP preview and pixel-accurate character counter."}}]}
</script>
${getSharedStyles()}
</head>
<body>

<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/')}

<section class="hero">
  <div class="hero-badge"><span class="dot"></span> 3 free tools &middot; no signup &middot; runs in your browser</div>
  <h1>Free <span class="grad">SEO Tools</span> for Developers &amp; Marketers</h1>
  <p class="subtitle">Generate a valid <strong>XML sitemap</strong>, build a <strong>robots.txt</strong> file visually, and write optimized <strong>meta descriptions</strong> with a live Google SERP preview. Fast, private, and completely free.</p>
  <div class="hero-stats">
    <span class="hero-stat"><strong>100%</strong> client-side</span>
    <span class="hero-stat"><strong>0</strong> signup</span>
    <span class="hero-stat"><strong>3</strong> tools &amp; growing</span>
  </div>
</section>

<div class="tool-cards mt-40">
  <a href="/sitemap-generator" class="glass tool-card">
    <div class="tc-icon">&#128506;</div>
    <h3>XML Sitemap Generator</h3>
    <p>Paste a list of URLs and instantly build a valid <code>sitemap.xml</code> with lastmod, changefreq and priority. Download ready for Search Console.</p>
    <span class="tc-go">Open tool &rarr;</span>
  </a>
  <a href="/robots-txt-generator" class="glass tool-card">
    <div class="tc-icon">&#129302;</div>
    <h3>Robots.txt Generator</h3>
    <p>Visually allow or disallow paths, set crawl-delay, add your sitemap, and apply WordPress / e-commerce presets. Copy or download <code>robots.txt</code>.</p>
    <span class="tc-go">Open tool &rarr;</span>
  </a>
  <a href="/meta-description-generator" class="glass tool-card">
    <div class="tc-icon">&#128269;</div>
    <h3>Meta Description Generator</h3>
    <p>Write title tags and meta descriptions with a live Google SERP preview and a pixel-accurate character counter. Export the meta HTML in one click.</p>
    <span class="tc-go">Open tool &rarr;</span>
  </a>
</div>

<div class="prose mt-40">
  <h2>The free <span class="grad">SEO toolkit</span> that respects your privacy</h2>
  <p>Search engine optimization does not need to start with a paid subscription or a tool that harvests your data. The three utilities in this hub cover the foundational, technical, and on-page tasks that every website needs &mdash; and they all run entirely in your browser using plain JavaScript. Nothing you type is uploaded to a server, logged, or stored. When you close the tab, it is gone. That makes these tools safe for client work, internal staging URLs, and unpublished content alike.</p>
  <p>The <strong>XML sitemap generator</strong> turns a flat list of URLs into a standards-compliant <code>sitemap.xml</code> file. Search engines such as Google and Bing use sitemaps to discover pages they might otherwise miss, to understand how often content changes, and to prioritize crawling. A clean sitemap is one of the simplest ways to improve indexation, especially for large sites, new sites with few backlinks, or sites with deep page hierarchies. Our generator lets you set <code>lastmod</code>, <code>changefreq</code> and <code>priority</code> globally, validates each URL, and produces output you can paste straight into your repository or upload to your web root.</p>
  <p>The <strong>robots.txt generator</strong> gives you a visual builder for the file that controls crawler access to your site. Getting robots.txt wrong is one of the most common and most damaging technical SEO mistakes &mdash; a single stray <code>Disallow: /</code> can deindex an entire domain. Our builder lets you add allow and disallow rules per user-agent, set a crawl-delay, declare your sitemap location, and apply battle-tested presets for WordPress, e-commerce platforms, and "block everything" staging environments. The output is always valid and ready to drop at <code>yourdomain.com/robots.txt</code>.</p>
  <p>The <strong>meta description generator</strong> helps you write the title tag and meta description that appear in search results. These two snippets are your storefront in the SERP: they do not directly rank your page, but they heavily influence click-through rate, which in turn is a strong ranking and revenue signal. The tool shows a live Google desktop and mobile SERP preview as you type, plus a pixel-width counter so you know exactly when Google will truncate your text with an ellipsis. Write once, see precisely how it looks, then export clean meta HTML.</p>
  <h3>Who these tools are for</h3>
  <p>Whether you are a <strong>developer</strong> shipping a new site, a <strong>marketer</strong> optimizing landing pages, an <strong>agency</strong> auditing a client, or a <strong>blogger</strong> on WordPress, these utilities remove friction from the repetitive parts of SEO. There is no learning curve, no rate limit, and no upsell wall. Pick a tool above and get a result in seconds.</p>
</div>

${getSharedFooter()}
</body></html>`;
}
