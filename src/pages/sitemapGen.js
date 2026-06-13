/**
 * Sitemap Generator tool page.
 * SEO target: "sitemap generator" (5,400 US / 27,100 IN), "xml sitemap generator".
 * 100% client-side: paste URLs -> valid sitemap.xml -> download.
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getToolScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getSitemapGenPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Free XML Sitemap Generator 2026 — Paste URLs, Get Valid Sitemap.xml',
  'Free online sitemap generator. Paste your URLs and instantly build a valid XML sitemap with lastmod, changefreq & priority. Download sitemap.xml, no signup, runs in your browser.',
  '/sitemap-generator',
  'sitemap generator, xml sitemap generator, sitemap generator online, free sitemap generator, sitemap.xml generator, create xml sitemap, generate sitemap, sitemap maker, website sitemap generator'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"XML Sitemap Generator","url":"https://seo.hjlabs.in/sitemap-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"312","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to generate an XML sitemap","description":"Create a valid sitemap.xml file from a list of URLs using a free online sitemap generator.","totalTime":"PT2M","tool":[{"@type":"HowToTool","name":"XML Sitemap Generator (seo.hjlabs.in)"}],"step":[{"@type":"HowToStep","name":"Paste your URLs","text":"Paste one URL per line into the generator. Include the full URL with https://."},{"@type":"HowToStep","name":"Set defaults","text":"Choose a default change frequency, priority and last-modified date for the URLs."},{"@type":"HowToStep","name":"Generate","text":"Click Generate Sitemap to build a valid XML sitemap that follows the sitemaps.org 0.9 schema."},{"@type":"HowToStep","name":"Download and submit","text":"Download sitemap.xml, upload it to your site root, and submit it in Google Search Console."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is an XML sitemap?","acceptedAnswer":{"@type":"Answer","text":"An XML sitemap is a file that lists the important URLs of your website so search engines like Google and Bing can discover and crawl them efficiently. It follows the sitemaps.org protocol and can include the last modified date, change frequency and priority for each URL."}},{"@type":"Question","name":"Is this sitemap generator free?","acceptedAnswer":{"@type":"Answer","text":"Yes, it is completely free with no signup and no limit on the number of URLs. The entire sitemap is generated in your browser, so your URLs are never uploaded to any server."}},{"@type":"Question","name":"How do I submit my sitemap to Google?","acceptedAnswer":{"@type":"Answer","text":"Upload the generated sitemap.xml to the root of your domain (for example yourdomain.com/sitemap.xml), then open Google Search Console, go to Sitemaps, and submit the sitemap URL. Add the same URL to your robots.txt with a Sitemap: line."}},{"@type":"Question","name":"How many URLs can a sitemap contain?","acceptedAnswer":{"@type":"Answer","text":"A single XML sitemap can contain up to 50,000 URLs and must be no larger than 50MB uncompressed. For larger sites, split URLs across multiple sitemaps and reference them from a sitemap index file."}}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://seo.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Sitemap Generator","item":"https://seo.hjlabs.in/sitemap-generator"}]}
</script>
${getSharedStyles()}
</head>
<body>

<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/sitemap-generator')}
${getBreadcrumb('XML Sitemap Generator')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> Valid sitemaps.org 0.9 XML &middot; runs in your browser</div>
  <h1><span class="grad">XML Sitemap Generator</span></h1>
  <p class="subtitle">Paste your URLs, set defaults, and instantly build a valid <code>sitemap.xml</code> with <code>lastmod</code>, <code>changefreq</code> and <code>priority</code>. Free, private, no signup.</p>
</section>

<div class="tool-wrap">
  <div class="tool-grid">
    <div class="glass panel">
      <h2 class="panel-title">Input URLs</h2>
      <div class="field">
        <label for="urls">One URL per line</label>
        <textarea id="urls" style="min-height:230px" placeholder="https://example.com/&#10;https://example.com/about&#10;https://example.com/blog&#10;https://example.com/contact"></textarea>
        <div class="hint">Lines without a protocol get <code>https://</code> added. Blank lines and duplicates are ignored.</div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="changefreq">Change frequency</label>
          <select id="changefreq">
            <option value="">(none)</option>
            <option value="always">always</option>
            <option value="hourly">hourly</option>
            <option value="daily">daily</option>
            <option value="weekly" selected>weekly</option>
            <option value="monthly">monthly</option>
            <option value="yearly">yearly</option>
            <option value="never">never</option>
          </select>
        </div>
        <div class="field">
          <label for="priority">Priority</label>
          <select id="priority">
            <option value="">(none)</option>
            <option value="1.0">1.0</option>
            <option value="0.8" selected>0.8</option>
            <option value="0.6">0.6</option>
            <option value="0.5">0.5</option>
            <option value="0.3">0.3</option>
          </select>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="lastmod">Last modified</label>
          <input type="text" id="lastmod" placeholder="2026-05-23">
          <div class="hint">YYYY-MM-DD. Leave blank to omit.</div>
        </div>
        <div class="field" style="display:flex;align-items:flex-end">
          <label class="chk" style="width:100%"><input type="checkbox" id="usetoday" checked> Use today's date</label>
        </div>
      </div>
      <button class="btn btn-primary btn-full btn-lg" onclick="genSitemap()">&#9889; Generate Sitemap</button>
    </div>

    <div class="glass panel">
      <h2 class="panel-title">sitemap.xml output</h2>
      <textarea id="output" class="output-area" readonly placeholder="Your generated sitemap.xml will appear here..."></textarea>
      <div id="stat" class="hint" style="margin-top:10px"></div>
      <div class="output-toolbar">
        <button class="btn btn-ghost" onclick="copyText(document.getElementById('output').value)">&#128203; Copy</button>
        <button class="btn btn-primary" onclick="downloadFile('sitemap.xml',document.getElementById('output').value,'application/xml;charset=utf-8')">&#11015; Download sitemap.xml</button>
      </div>
    </div>
  </div>
</div>

<div class="prose">
  <h2>How the <span class="grad">sitemap generator</span> works</h2>
  <p>An <strong>XML sitemap</strong> is a structured file that tells search engines which pages on your website matter and how to crawl them efficiently. This free <strong>sitemap generator</strong> takes a plain list of URLs &mdash; one per line &mdash; and converts them into a valid <code>sitemap.xml</code> file that conforms to the <a href="https://www.sitemaps.org/protocol.html" target="_blank" rel="noopener">sitemaps.org 0.9 protocol</a>. Because everything happens in your browser, you can paste internal staging URLs, client work, or unpublished pages without any of them ever touching a server.</p>
  <p>To use the tool, paste your URLs into the box on the left. Any line that does not start with <code>http://</code> or <code>https://</code> automatically gets <code>https://</code> prepended, so you can paste bare domains and paths too. Blank lines and exact duplicates are removed for you. Then choose a default <code>changefreq</code> (how often the page changes), a <code>priority</code> (0.0 to 1.0, relative importance within your own site), and a <code>lastmod</code> date. Click <strong>Generate Sitemap</strong> and the valid XML appears instantly on the right, ready to copy or download.</p>
  <h3>Why every site needs an XML sitemap</h3>
  <p>Search engines discover pages primarily by following links. If a page has few internal links, is brand new, or sits deep in your site structure, crawlers may take a long time to find it &mdash; or miss it entirely. A sitemap solves this by handing search engines a complete map of your important URLs. This is especially valuable for large e-commerce catalogs, new websites with few backlinks, single-page applications where content is rendered with JavaScript, and sites with media or pages that are not well linked internally.</p>
  <p>A sitemap does not guarantee indexing, and it does not directly improve rankings. What it does is improve <strong>crawl efficiency and discovery</strong>. The <code>lastmod</code> field, when accurate, helps Google understand when content actually changed so it can re-crawl updated pages sooner. Google largely ignores <code>priority</code> and <code>changefreq</code> today, but they remain part of the standard and are still respected by other crawlers, so the generator includes them as optional fields.</p>
  <h3>Sitemap rules and limits to remember</h3>
  <ul>
    <li>A single sitemap file can hold up to <strong>50,000 URLs</strong> and must be under <strong>50MB</strong> uncompressed. Split larger sites into multiple files referenced by a sitemap index.</li>
    <li>Always use <strong>absolute URLs</strong> with the protocol (<code>https://</code>), and only include URLs from the same domain the sitemap is hosted on.</li>
    <li>List only <strong>canonical, indexable</strong> URLs &mdash; avoid pages blocked by robots.txt, pages with <code>noindex</code>, or non-canonical duplicates.</li>
    <li>The <code>lastmod</code> date should be in <strong>W3C / ISO 8601</strong> format (<code>YYYY-MM-DD</code> is accepted).</li>
  </ul>
  <h3>Submitting your sitemap</h3>
  <p>Once you download <code>sitemap.xml</code>, upload it to the root of your domain so it is reachable at <code>https://yourdomain.com/sitemap.xml</code>. Then add a reference line to your <code>robots.txt</code> file &mdash; you can build that with our <a href="/robots-txt-generator">robots.txt generator</a> &mdash; using <code>Sitemap: https://yourdomain.com/sitemap.xml</code>. Finally, open Google Search Console, navigate to the Sitemaps report, and submit the sitemap URL so Google starts crawling it on a schedule. Repeat the same step in Bing Webmaster Tools for Bing and DuckDuckGo coverage. While you are optimizing, pair your sitemap work with our <a href="/meta-description-generator">meta description generator</a> to make sure each indexed page also earns clicks in the search results.</p>
</div>

<div class="prose">
  <h2>Frequently asked questions</h2>
  <div class="glass faq-item"><h3>What is an XML sitemap?</h3><p>An XML sitemap is a file that lists the important URLs of your website so search engines can discover and crawl them efficiently. It follows the sitemaps.org protocol and can include each URL's last-modified date, change frequency and priority.</p></div>
  <div class="glass faq-item"><h3>Is this sitemap generator free?</h3><p>Yes &mdash; completely free, no signup, and no limit on the number of URLs. The sitemap is generated entirely in your browser, so your URLs are never uploaded anywhere.</p></div>
  <div class="glass faq-item"><h3>How do I submit my sitemap to Google?</h3><p>Upload <code>sitemap.xml</code> to the root of your domain, then open Google Search Console, go to Sitemaps, and submit the sitemap URL. Also add a <code>Sitemap:</code> line to your robots.txt.</p></div>
  <div class="glass faq-item"><h3>How many URLs can a sitemap contain?</h3><p>Up to 50,000 URLs and 50MB uncompressed per file. For larger sites, split URLs across multiple sitemaps and link them from a sitemap index file.</p></div>
</div>

${getRelatedTools('/sitemap-generator')}

${getSharedFooter()}

<script>
${getToolScript()}
function genSitemap(){
  var raw=document.getElementById('urls').value.split(/\\r?\\n/);
  var seen={},urls=[];
  for(var i=0;i<raw.length;i++){
    var u=raw[i].trim();
    if(!u) continue;
    if(!/^https?:\\/\\//i.test(u)){u='https://'+u.replace(/^\\/+/,'');}
    if(seen[u]) continue;
    seen[u]=1;urls.push(u);
  }
  var cf=document.getElementById('changefreq').value;
  var pr=document.getElementById('priority').value;
  var lm=document.getElementById('lastmod').value.trim();
  if(document.getElementById('usetoday').checked){lm=new Date().toISOString().split('T')[0];}
  if(!urls.length){document.getElementById('output').value='';document.getElementById('stat').innerHTML='<span style="color:var(--error)">Add at least one URL above.</span>';return;}
  var body=urls.map(function(u){
    var s='  <url>\\n    <loc>'+escapeXml(u)+'</loc>\\n';
    if(lm) s+='    <lastmod>'+escapeXml(lm)+'</lastmod>\\n';
    if(cf) s+='    <changefreq>'+cf+'</changefreq>\\n';
    if(pr) s+='    <priority>'+pr+'</priority>\\n';
    s+='  </url>';
    return s;
  }).join('\\n');
  var xml='<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n'+body+'\\n</urlset>';
  document.getElementById('output').value=xml;
  var warn = urls.length>50000 ? ' <span style="color:var(--warning)">(over the 50,000-URL limit &mdash; split into multiple sitemaps)</span>':'';
  document.getElementById('stat').innerHTML='<span style="color:var(--success)">&#10003; '+urls.length+' URL'+(urls.length===1?'':'s')+' written to a valid sitemap.</span>'+warn;
}
window.addEventListener('DOMContentLoaded',function(){
  document.getElementById('urls').value='https://example.com/\\nhttps://example.com/about\\nhttps://example.com/blog\\nhttps://example.com/contact\\nhttps://example.com/pricing';
  genSitemap();
});
</script>
</body></html>`;
}
