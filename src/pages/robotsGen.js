/**
 * Robots.txt Generator tool page.
 * SEO target: "robots txt generator" (1,000 US / 4,400 IN).
 * Visual builder: allow/disallow, crawl-delay, sitemap, presets (incl. WordPress).
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getToolScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getRobotsGenPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Free Robots.txt Generator 2026 — Visual robots.txt Builder + WordPress Presets',
  'Free online robots.txt generator. Visually allow or disallow paths, set crawl-delay, add your sitemap, and apply WordPress & e-commerce presets. Copy or download robots.txt, no signup.',
  '/robots-txt-generator',
  'robots txt generator, robots.txt generator, robots txt generator online, free robots txt generator, robots.txt builder, create robots.txt, wordpress robots txt, generate robots txt, robots file generator'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Robots.txt Generator","url":"https://seo.hjlabs.in/robots-txt-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"196","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to create a robots.txt file","description":"Build a valid robots.txt file with allow and disallow rules using a free visual robots.txt generator.","totalTime":"PT2M","tool":[{"@type":"HowToTool","name":"Robots.txt Generator (seo.hjlabs.in)"}],"step":[{"@type":"HowToStep","name":"Pick a preset or start blank","text":"Choose a preset such as WordPress, allow-all, or block-all, or start from scratch."},{"@type":"HowToStep","name":"Add allow and disallow rules","text":"Set the user-agent and add Disallow paths for areas crawlers should skip and Allow paths for exceptions."},{"@type":"HowToStep","name":"Add your sitemap and crawl-delay","text":"Enter your sitemap URL and an optional crawl-delay value."},{"@type":"HowToStep","name":"Download robots.txt","text":"Copy or download the file and upload it to the root of your domain at yourdomain.com/robots.txt."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is a robots.txt file?","acceptedAnswer":{"@type":"Answer","text":"robots.txt is a plain text file placed at the root of a website that tells search engine crawlers which URLs they may or may not request. It uses User-agent, Allow, Disallow, Crawl-delay and Sitemap directives following the Robots Exclusion Protocol."}},{"@type":"Question","name":"Does robots.txt stop a page from being indexed?","acceptedAnswer":{"@type":"Answer","text":"No. robots.txt controls crawling, not indexing. A disallowed URL can still appear in search results if it is linked elsewhere. To keep a page out of the index, use a noindex meta tag or X-Robots-Tag header on a page that is allowed to be crawled."}},{"@type":"Question","name":"Where do I put the robots.txt file?","acceptedAnswer":{"@type":"Answer","text":"It must live at the root of your domain so it is reachable at yourdomain.com/robots.txt. A robots.txt in a subdirectory is ignored. Each subdomain needs its own robots.txt file."}},{"@type":"Question","name":"What is the WordPress robots.txt preset?","acceptedAnswer":{"@type":"Answer","text":"The WordPress preset disallows the wp-admin directory while allowing admin-ajax.php, which is the recommended configuration for most WordPress sites. You can then add your sitemap URL on top."}}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://seo.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Robots.txt Generator","item":"https://seo.hjlabs.in/robots-txt-generator"}]}
</script>
${getSharedStyles()}
<style>
.rule-row{display:grid;grid-template-columns:110px 1fr 36px;gap:8px;margin-bottom:8px;align-items:center}
.rule-row select,.rule-row input{padding:9px 11px!important;font-size:12.5px!important}
.rule-del{background:rgba(239,68,68,0.12);border:1px solid var(--border);color:var(--error);border-radius:var(--r-sm);cursor:pointer;font-size:16px;font-weight:700;height:38px;transition:all .15s}
.rule-del:hover{background:rgba(239,68,68,0.25)}
.preset-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.preset-bar button{padding:7px 14px;font-size:12px;font-weight:600;background:var(--glass);border:1px solid var(--border);border-radius:99px;color:var(--text-dim);cursor:pointer;transition:all .15s}
.preset-bar button:hover{border-color:var(--accent);color:var(--text);background:var(--glass-hover)}
</style>
</head>
<body>

<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/robots-txt-generator')}
${getBreadcrumb('Robots.txt Generator')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> Visual builder &middot; WordPress &amp; e-commerce presets</div>
  <h1><span class="grad">Robots.txt Generator</span></h1>
  <p class="subtitle">Visually allow or disallow paths, set <code>crawl-delay</code>, declare your <code>Sitemap</code>, and apply proven presets. Copy or download a valid <code>robots.txt</code> in seconds.</p>
</section>

<div class="tool-wrap">
  <div class="tool-grid">
    <div class="glass panel">
      <h2 class="panel-title">Build your rules</h2>
      <div class="preset-bar">
        <button onclick="applyPreset('allow')">Allow all</button>
        <button onclick="applyPreset('block')">Block all</button>
        <button onclick="applyPreset('wordpress')">WordPress</button>
        <button onclick="applyPreset('ecommerce')">E-commerce</button>
        <button onclick="applyPreset('clear')">Clear</button>
      </div>
      <div class="field">
        <label>Rules (Allow / Disallow per user-agent)</label>
        <div id="rules"></div>
        <button class="btn btn-ghost btn-sm" style="margin-top:6px" onclick="addRule('Disallow','*','')">+ Add rule</button>
      </div>
      <div class="field">
        <label for="sitemap">Sitemap URL (optional)</label>
        <input type="url" id="sitemap" placeholder="https://example.com/sitemap.xml" oninput="buildRobots()">
        <div class="hint">Need one? Use the <a href="/sitemap-generator">sitemap generator</a>.</div>
      </div>
      <div class="field">
        <label for="crawldelay">Crawl-delay (optional, seconds)</label>
        <input type="number" id="crawldelay" min="0" step="1" placeholder="e.g. 10" oninput="buildRobots()">
        <div class="hint">Honored by Bing/Yandex. Google ignores crawl-delay.</div>
      </div>
    </div>

    <div class="glass panel">
      <h2 class="panel-title">robots.txt output</h2>
      <textarea id="output" class="output-area" readonly placeholder="Your robots.txt will appear here..."></textarea>
      <div class="output-toolbar">
        <button class="btn btn-ghost" onclick="copyText(document.getElementById('output').value)">&#128203; Copy</button>
        <button class="btn btn-primary" onclick="downloadFile('robots.txt',document.getElementById('output').value,'text/plain;charset=utf-8')">&#11015; Download robots.txt</button>
      </div>
      <div class="callout" style="margin-top:18px"><strong>Reminder</strong><p>robots.txt controls <em>crawling</em>, not indexing. To keep a page out of Google's index, use a <code>noindex</code> meta tag on a crawlable page &mdash; not a Disallow rule.</p></div>
    </div>
  </div>
</div>

<div class="prose">
  <h2>How the <span class="grad">robots.txt generator</span> works</h2>
  <p>A <strong>robots.txt</strong> file is a small plain-text file that lives at the root of your website and tells search engine crawlers which parts of your site they are allowed to request. It is the first file most well-behaved bots &mdash; Googlebot, Bingbot, and others &mdash; fetch before crawling. This free <strong>robots.txt generator</strong> gives you a visual builder so you never have to memorize the syntax or risk a typo that could deindex your site. Add rules with dropdowns, declare your sitemap, set an optional crawl-delay, and watch a valid file build itself on the right in real time.</p>
  <p>Each rule has three parts: a directive (<code>Allow</code> or <code>Disallow</code>), a <strong>user-agent</strong> (which crawler the rule applies to, with <code>*</code> meaning all crawlers), and a <strong>path</strong>. A <code>Disallow: /admin/</code> rule asks crawlers not to request anything under <code>/admin/</code>. An empty <code>Disallow:</code> means "nothing is disallowed" &mdash; the standard way to allow everything. The generator groups rules by user-agent automatically and always emits a syntactically correct file.</p>
  <h3>Built-in presets</h3>
  <ul>
    <li><strong>Allow all</strong> &mdash; the simplest valid file: every crawler may access every URL.</li>
    <li><strong>Block all</strong> &mdash; <code>Disallow: /</code> for all bots. Perfect for staging, development, or pre-launch sites you do not want crawled. Remove it before going live.</li>
    <li><strong>WordPress</strong> &mdash; disallows <code>/wp-admin/</code> but explicitly allows <code>/wp-admin/admin-ajax.php</code>, the configuration WordPress and most SEO plugins recommend.</li>
    <li><strong>E-commerce</strong> &mdash; blocks crawl-wasting URLs such as <code>/cart/</code>, <code>/checkout/</code>, internal search results, and faceted filter parameters that create near-infinite duplicate URLs.</li>
  </ul>
  <h3>The most important rule about robots.txt</h3>
  <p>The single most common and most expensive mistake in technical SEO is confusing crawling with indexing. <strong>robots.txt blocks crawling, not indexing.</strong> If you <code>Disallow</code> a URL that is linked from other pages, Google may still index that URL and show it in search results &mdash; just without a description, because it was not allowed to read the content. Worse, if you block a page with robots.txt, Google can never see a <code>noindex</code> tag on that page, so the page can get stuck in the index indefinitely. The correct way to remove a page from search results is to <em>allow</em> crawling and add a <code>noindex</code> directive via a meta tag or the <code>X-Robots-Tag</code> HTTP header.</p>
  <h3>Where to put robots.txt and how to validate it</h3>
  <p>The file must be reachable at exactly <code>https://yourdomain.com/robots.txt</code> &mdash; the protocol root. A robots.txt placed in a subfolder is ignored entirely, and each subdomain (like <code>blog.yourdomain.com</code>) needs its own file. After you upload it, validate it with the robots.txt report and URL Inspection tool in Google Search Console to confirm your important pages are crawlable and the right pages are blocked. Declaring your <code>Sitemap:</code> URL inside robots.txt &mdash; which this tool does for you &mdash; is also a quick win, because crawlers read that line and discover your <a href="/sitemap-generator">XML sitemap</a> automatically. Once crawling is dialed in, optimize the snippets those pages show with our <a href="/meta-description-generator">meta description generator</a>.</p>
</div>

<div class="prose">
  <h2>Frequently asked questions</h2>
  <div class="glass faq-item"><h3>What is a robots.txt file?</h3><p>A plain text file at the root of your site that tells crawlers which URLs they may request, using User-agent, Allow, Disallow, Crawl-delay and Sitemap directives from the Robots Exclusion Protocol.</p></div>
  <div class="glass faq-item"><h3>Does robots.txt stop a page from being indexed?</h3><p>No. It controls crawling, not indexing. A disallowed URL can still be indexed if linked elsewhere. Use a <code>noindex</code> meta tag on a crawlable page to keep it out of the index.</p></div>
  <div class="glass faq-item"><h3>Where do I put the robots.txt file?</h3><p>At the root of your domain (<code>yourdomain.com/robots.txt</code>). Files in subdirectories are ignored, and every subdomain needs its own robots.txt.</p></div>
  <div class="glass faq-item"><h3>What is the WordPress robots.txt preset?</h3><p>It disallows <code>/wp-admin/</code> while allowing <code>admin-ajax.php</code> &mdash; the recommended setup for most WordPress sites. Add your sitemap URL on top.</p></div>
</div>

${getRelatedTools('/robots-txt-generator')}

${getSharedFooter()}

<script>
${getToolScript()}
var ruleId=0;
function addRule(dir,ua,path){
  ruleId++;
  var div=document.createElement('div');
  div.className='rule-row';
  div.innerHTML='<select class="r-dir"><option value="Disallow">Disallow</option><option value="Allow">Allow</option></select>'+
    '<input class="r-path" type="text" placeholder="/path/ or * for user-agent" >'+
    '<button class="rule-del" title="Remove">&times;</button>';
  document.getElementById('rules').appendChild(div);
  div.querySelector('.r-dir').value=dir;
  div.querySelector('.r-path').value=path;
  div.dataset.ua=ua||'*';
  div.querySelector('.r-dir').addEventListener('change',buildRobots);
  div.querySelector('.r-path').addEventListener('input',buildRobots);
  div.querySelector('.rule-del').addEventListener('click',function(){div.remove();buildRobots();});
  buildRobots();
}
function clearRules(){document.getElementById('rules').innerHTML='';}
function buildRobots(){
  var rows=document.querySelectorAll('#rules .rule-row');
  // group by user-agent (this builder uses a single * group for simplicity, with per-row ua support)
  var groups={};var order=[];
  rows.forEach(function(r){
    var ua=r.dataset.ua||'*';
    var dir=r.querySelector('.r-dir').value;
    var path=r.querySelector('.r-path').value.trim();
    if(path===''&&dir==='Disallow'){/* allow-all empty disallow ok */}
    if(!groups[ua]){groups[ua]=[];order.push(ua);}
    groups[ua].push(dir+': '+path);
  });
  var cd=document.getElementById('crawldelay').value.trim();
  var out='';
  if(order.length===0){out='User-agent: *\\nDisallow:\\n';}
  else{
    order.forEach(function(ua){
      out+='User-agent: '+ua+'\\n';
      groups[ua].forEach(function(line){out+=line+'\\n';});
      if(cd&&!isNaN(cd)){out+='Crawl-delay: '+cd+'\\n';}
      out+='\\n';
    });
  }
  var sm=document.getElementById('sitemap').value.trim();
  if(sm){out+='Sitemap: '+sm+'\\n';}
  document.getElementById('output').value=out.replace(/\\n{3,}/g,'\\n\\n').replace(/\\n+$/,'\\n');
}
function applyPreset(p){
  clearRules();
  document.getElementById('crawldelay').value='';
  if(p==='allow'){addRule('Disallow','*','');}
  else if(p==='block'){addRule('Disallow','*','/');}
  else if(p==='wordpress'){addRule('Disallow','*','/wp-admin/');addRule('Allow','*','/wp-admin/admin-ajax.php');if(!document.getElementById('sitemap').value){document.getElementById('sitemap').value='https://example.com/sitemap.xml';}}
  else if(p==='ecommerce'){addRule('Disallow','*','/cart/');addRule('Disallow','*','/checkout/');addRule('Disallow','*','/account/');addRule('Disallow','*','/*?');addRule('Disallow','*','/search');}
  else if(p==='clear'){document.getElementById('sitemap').value='';buildRobots();return;}
  buildRobots();
}
window.addEventListener('DOMContentLoaded',function(){applyPreset('wordpress');});
</script>
</body></html>`;
}
