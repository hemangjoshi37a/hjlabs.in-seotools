/**
 * Shared components: head, styles, nav, footer — Enterprise Glassmorphism UI
 * Cyan/Blue SEO-tooling theme for seo.hjlabs.in
 */

export function getSharedHead(title, description, canonical = '', keywords = '') {
  const kw = keywords || 'seo tools, sitemap generator, robots txt generator, meta description generator, free seo tools, xml sitemap, technical seo, on-page seo, serp preview, seo utilities';
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${kw}">
<meta name="author" content="hjLabs.in">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="https://seo.hjlabs.in${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://seo.hjlabs.in${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SEO Tools by hjLabs.in">
<meta property="og:image" content="https://og.hjlabs.in/api/og?title=SEO+Tools&subtitle=Sitemap+%2B+Robots.txt+%2B+Meta+Generator&color1=%2306b6d4&color2=%233b82f6">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://og.hjlabs.in/api/og?title=SEO+Tools&subtitle=Sitemap+%2B+Robots.txt+%2B+Meta+Generator&color1=%2306b6d4&color2=%233b82f6">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%2306b6d4'/><text x='50' y='70' font-size='52' text-anchor='middle' font-family='Arial' font-weight='900' fill='%23041016'>SEO</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`;
}

export function getSharedStyles() {
  return `<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}

:root{
  --bg:#05080d;
  --bg-deep:#060a11;
  --surface:rgba(12,20,30,0.6);
  --surface-hover:rgba(16,28,42,0.7);
  --glass:rgba(255,255,255,0.03);
  --glass-hover:rgba(255,255,255,0.05);
  --border:rgba(255,255,255,0.08);
  --border-strong:rgba(255,255,255,0.15);
  --border-accent:rgba(6,182,212,0.4);
  --text:#ecfeff;
  --text-dim:#94a3b8;
  --text-muted:#64748b;
  --accent:#06b6d4;
  --accent-2:#3b82f6;
  --accent-3:#0ea5e9;
  --accent-glow:rgba(6,182,212,0.2);
  --success:#10b981;
  --warning:#f59e0b;
  --error:#ef4444;
  --grad:linear-gradient(135deg,#06b6d4 0%,#3b82f6 50%,#0ea5e9 100%);
  --grad-text:linear-gradient(135deg,#22d3ee 0%,#60a5fa 50%,#38bdf8 100%);
  --r-sm:8px;
  --r-md:14px;
  --r-lg:20px;
  --shadow-card:0 8px 32px rgba(0,0,0,0.4);
  --shadow-glow:0 4px 24px rgba(6,182,212,0.3);
  --code-bg:rgba(4,8,14,0.7);
}

html{scroll-behavior:smooth}
body{
  font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;
  background:var(--bg);
  color:var(--text);
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
  min-height:100vh;
  position:relative;
  overflow-x:hidden;
}
a{color:var(--accent);text-decoration:none;transition:color .2s}
a:hover{color:#22d3ee}

/* Background effects */
.bg-grid{position:fixed;inset:0;background-image:linear-gradient(rgba(6,182,212,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);pointer-events:none;z-index:0}
.orb{position:fixed;border-radius:50%;filter:blur(100px);pointer-events:none;z-index:0}
.orb.o1{width:500px;height:500px;background:radial-gradient(#06b6d4,transparent 70%);top:-150px;right:-100px;opacity:0.22;animation:float1 20s ease-in-out infinite}
.orb.o2{width:400px;height:400px;background:radial-gradient(#3b82f6,transparent 70%);bottom:-100px;left:-100px;opacity:0.2;animation:float2 25s ease-in-out infinite}
.orb.o3{width:350px;height:350px;background:radial-gradient(#0ea5e9,transparent 70%);top:40%;left:30%;opacity:0.15;animation:float3 18s ease-in-out infinite}
@keyframes float1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-80px,80px) scale(1.1)}}
@keyframes float2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-60px) scale(0.9)}}
@keyframes float3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-40px,-60px) scale(1.15)}66%{transform:translate(50px,30px) scale(0.95)}}

/* Glass */
.glass{
  background:var(--surface);
  backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);
  border:1px solid var(--border);
  border-radius:var(--r-lg);
  box-shadow:var(--shadow-card);
  position:relative;
  overflow:hidden;
}
.glass::before{content:'';position:absolute;inset:0;border-radius:var(--r-lg);padding:1px;background:linear-gradient(135deg,rgba(255,255,255,0.1),transparent 40%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}

/* Navigation */
nav.topnav{position:sticky;top:0;z-index:100;background:rgba(5,8,13,0.75);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border-bottom:1px solid var(--border);padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between}
.brand{font-weight:800;font-size:1.05rem;display:flex;align-items:center;gap:10px;color:var(--text)}
.brand .logo-box{width:32px;height:32px;border-radius:8px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#041016;box-shadow:0 4px 16px rgba(6,182,212,0.4)}
.brand span{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:6px;align-items:center}
.nav-links a{padding:8px 14px;border-radius:10px;color:var(--text-dim);font-size:0.88rem;font-weight:500;transition:all .15s}
.nav-links a:hover{color:var(--text);background:var(--glass)}
.nav-links a.active{color:var(--text);background:var(--glass)}
.nav-cta{padding:8px 18px!important;background:var(--grad)!important;color:#041016!important;font-weight:800;border-radius:10px;box-shadow:0 4px 16px rgba(6,182,212,0.3)}

/* Hero */
.hero{text-align:center;padding:60px 24px 30px;position:relative;z-index:1;max-width:960px;margin:0 auto}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:var(--glass);border:1px solid var(--border-strong);font-size:0.78rem;font-weight:600;color:var(--text-dim);margin-bottom:22px}
.hero-badge .dot{width:6px;height:6px;background:var(--success);border-radius:50%;box-shadow:0 0 10px var(--success);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
.hero h1{font-size:clamp(2rem,5vw,3.6rem);font-weight:900;line-height:1.1;letter-spacing:-0.035em;margin-bottom:16px}
.hero h1 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p.subtitle{font-size:clamp(0.98rem,1.5vw,1.15rem);color:var(--text-dim);max-width:680px;margin:0 auto 26px;line-height:1.6}
.hero-stats{display:inline-flex;gap:24px;padding:14px 28px;background:var(--glass);backdrop-filter:blur(20px);border:1px solid var(--border-strong);border-radius:99px;font-size:0.85rem;flex-wrap:wrap;justify-content:center}
.hero-stat{display:flex;align-items:center;gap:6px;color:var(--text-dim)}
.hero-stat strong{color:var(--text);font-weight:700}
.hero-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 22px;border-radius:var(--r-sm);font-weight:700;font-size:14px;border:none;cursor:pointer;transition:all .2s;font-family:inherit;text-decoration:none}
.btn-primary{background:var(--grad);color:#041016;box-shadow:0 4px 20px rgba(6,182,212,0.35)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 6px 28px rgba(6,182,212,0.55);text-decoration:none}
.btn-primary:disabled{opacity:0.5;cursor:not-allowed;transform:none!important;box-shadow:none!important}
.btn-ghost{background:var(--glass);color:var(--text);border:1px solid var(--border)}
.btn-ghost:hover{border-color:var(--border-strong);background:var(--glass-hover);text-decoration:none}
.btn-sm{padding:7px 14px;font-size:12px}
.btn-lg{padding:14px 28px;font-size:15px}
.btn-full{width:100%}

/* Code blocks */
code{background:var(--code-bg);padding:2px 6px;border-radius:4px;font-size:0.85em;font-family:'JetBrains Mono','SF Mono',Consolas,monospace;color:#22d3ee;border:1px solid var(--border)}
pre{background:var(--code-bg);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;overflow-x:auto;font-size:0.82rem;line-height:1.6;font-family:'JetBrains Mono','SF Mono',Consolas,monospace}
pre code{background:none;padding:0;color:#a5f3fc;border:none;font-size:inherit}

/* Forms (shared by tools) */
.field{margin-bottom:14px}
.field label{display:block;font-size:11px;color:var(--text-dim);font-weight:700;margin-bottom:6px;letter-spacing:0.5px;text-transform:uppercase}
.field input[type="text"],.field input[type="number"],.field input[type="url"],.field select,.field textarea{
  width:100%;padding:11px 13px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-sm);
  color:var(--text);font-size:13px;font-family:inherit;transition:border-color .15s,background .15s;outline:none;
}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--accent);background:var(--glass-hover)}
.field select{cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right 10px center;padding-right:32px}
.field select option{background:#0a141e;color:var(--text)}
.field textarea{font-family:'JetBrains Mono',monospace;font-size:12px;resize:vertical;min-height:120px}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.field .hint{font-size:11px;color:var(--text-muted);margin-top:5px;font-weight:400;text-transform:none;letter-spacing:0}
.chk{display:flex;align-items:center;gap:8px;padding:9px 12px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12.5px;cursor:pointer;font-weight:500;transition:all .15s;color:var(--text-dim)}
.chk:has(input:checked){background:rgba(6,182,212,0.1);border-color:var(--accent);color:#a5f3fc}
.chk input{accent-color:var(--accent);width:15px;height:15px;cursor:pointer;margin:0}

/* Tool layout */
.tool-wrap{max-width:1080px;margin:0 auto;padding:30px 24px 50px;position:relative;z-index:1}
.tool-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}
@media(max-width:880px){.tool-grid{grid-template-columns:1fr}}
.panel{padding:24px 26px}
.panel h2.panel-title{font-size:0.72rem;font-weight:800;color:var(--text-dim);letter-spacing:1.4px;text-transform:uppercase;margin-bottom:18px;display:flex;align-items:center;gap:8px}
.panel h2.panel-title::before{content:'';width:3px;height:13px;background:var(--grad);border-radius:2px}
.output-area{width:100%;min-height:300px;padding:16px;background:var(--bg-deep);border:1px solid var(--border);border-radius:var(--r-md);color:#a5f3fc;font-family:'JetBrains Mono','SF Mono',monospace;font-size:12px;line-height:1.6;resize:vertical;outline:none;white-space:pre}
.output-area:focus{border-color:var(--accent)}
.output-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(80px);background:var(--grad);color:#041016;padding:12px 24px;border-radius:99px;font-weight:700;font-size:13px;box-shadow:0 8px 28px rgba(6,182,212,0.4);z-index:9999;transition:transform .3s;pointer-events:none}
.toast.show{transform:translateX(-50%) translateY(0)}

/* Content/SEO prose */
.prose{max-width:860px;margin:0 auto;padding:10px 24px 20px;position:relative;z-index:1}
.prose h2{font-size:1.5rem;font-weight:800;margin:36px 0 14px;letter-spacing:-0.02em;color:var(--text)}
.prose h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.prose h3{font-size:1.15rem;font-weight:700;margin:24px 0 10px;color:var(--text)}
.prose p{color:var(--text-dim);font-size:14.5px;line-height:1.8;margin-bottom:14px}
.prose p strong,.prose li strong{color:var(--text)}
.prose ul,.prose ol{padding-left:24px;margin-bottom:16px}
.prose li{color:var(--text-dim);font-size:14.5px;line-height:1.8;margin-bottom:7px}
.prose table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13.5px}
.prose th,.prose td{padding:11px 14px;text-align:left;border-bottom:1px solid var(--border)}
.prose th{background:var(--glass);color:var(--accent);font-size:11.5px;text-transform:uppercase;letter-spacing:0.8px;font-weight:800}
.prose td{color:var(--text-dim)}

/* FAQ */
.faq-item{padding:18px 22px;margin-bottom:12px}
.faq-item h3{font-size:15px;font-weight:700;color:var(--text);margin-bottom:8px}
.faq-item p{color:var(--text-dim);font-size:13.5px;line-height:1.7;margin:0}

/* Tool cards (homepage) */
.tool-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;max-width:1080px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.tool-card{padding:28px 26px;text-decoration:none;display:block;transition:transform .2s,border-color .2s}
.tool-card:hover{transform:translateY(-4px);border-color:var(--border-accent);text-decoration:none}
.tool-card .tc-icon{width:48px;height:48px;border-radius:12px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:16px;box-shadow:0 4px 16px rgba(6,182,212,0.35)}
.tool-card h3{font-size:1.2rem;font-weight:800;color:var(--text);margin-bottom:8px;letter-spacing:-0.01em}
.tool-card p{color:var(--text-dim);font-size:13.5px;line-height:1.65;margin:0}
.tool-card .tc-go{margin-top:16px;font-size:13px;font-weight:700;color:var(--accent);display:inline-flex;align-items:center;gap:6px}

/* Callout */
.callout{padding:16px 20px;background:rgba(6,182,212,0.08);border-left:3px solid var(--accent);border-radius:8px;margin:18px 0}
.callout strong{color:var(--accent);display:block;margin-bottom:4px;font-size:12px;text-transform:uppercase;letter-spacing:1px}
.callout p{margin:0;color:var(--text-dim);font-size:13.5px;line-height:1.7}

/* SEO Footer */
footer.seo{padding:50px 24px 30px;margin-top:40px;border-top:1px solid var(--border);position:relative;z-index:1;max-width:1000px;margin-left:auto;margin-right:auto}
footer.seo h2{font-size:1.25rem;font-weight:800;margin-bottom:10px;background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:inline-block}
footer.seo p{color:var(--text-dim);font-size:13px;line-height:1.8;margin-bottom:10px}
footer.seo strong{color:var(--text)}
.seo-keywords{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px;justify-content:center}
.seo-keywords span{font-size:11px;padding:4px 10px;background:var(--glass);border:1px solid var(--border);border-radius:14px;color:var(--text-muted)}
.seo-footer-links{display:flex;gap:16px;justify-content:center;padding-top:20px;margin-top:20px;border-top:1px solid var(--border);flex-wrap:wrap}
.seo-footer-links a{color:var(--text-muted);font-size:12px}
.seo-footer-links a:hover{color:var(--accent)}
.seo-footer-links a[aria-current="page"]{color:var(--accent);font-weight:700}

/* Breadcrumb */
.breadcrumb{max-width:1080px;margin:0 auto;padding:14px 24px 0;position:relative;z-index:2}
.breadcrumb ol{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:7px;font-size:12.5px;padding:0;margin:0}
.breadcrumb li{display:flex;align-items:center;gap:7px;color:var(--text-muted)}
.breadcrumb a{color:var(--text-dim);font-weight:500}
.breadcrumb a:hover{color:var(--accent)}
.breadcrumb .sep{color:var(--text-muted);opacity:0.6}
.breadcrumb li[aria-current="page"]{color:var(--text-dim);font-weight:600}

/* Related tools */
.related{max-width:1080px;margin:10px auto 0;padding:14px 24px 0;position:relative;z-index:1}
.related h2{font-size:1.35rem;font-weight:800;letter-spacing:-0.02em;margin-bottom:6px;text-align:center}
.related h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.related .rel-sub{text-align:center;color:var(--text-dim);font-size:13.5px;margin-bottom:20px}
.rel-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.rel-card{padding:18px 20px;text-decoration:none;display:flex;align-items:flex-start;gap:13px;transition:transform .2s,border-color .2s}
.rel-card:hover{transform:translateY(-3px);border-color:var(--border-accent);text-decoration:none}
.rel-card .rc-icon{width:38px;height:38px;border-radius:10px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;box-shadow:0 4px 14px rgba(6,182,212,0.3)}
.rel-card .rc-body{min-width:0}
.rel-card h3{font-size:0.98rem;font-weight:700;color:var(--text);margin-bottom:3px;line-height:1.25}
.rel-card p{color:var(--text-dim);font-size:12.5px;line-height:1.5;margin:0}
.rel-card .rc-ext{font-size:10px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:0.5px}
.seo-copy{text-align:center;color:var(--text-muted);font-size:11px;margin-top:14px}

/* Utility */
.container{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.text-center{text-align:center}
.mt-40{margin-top:40px}
.mb-40{margin-bottom:40px}

@media(max-width:640px){
  nav.topnav{padding:0 16px}
  .nav-links a:not(.nav-cta){display:none}
  .hero{padding:40px 16px 20px}
  .container{padding:0 16px}
  .panel{padding:20px 18px}
}
</style>`;
}

export function getSharedNav(activePath = '/') {
  const links = [
    { href: '/', label: 'Home' },
    { href: '/sitemap-generator', label: 'Sitemap' },
    { href: '/robots-txt-generator', label: 'Robots.txt' },
    { href: '/meta-description-generator', label: 'Meta Tags' }
  ];
  return `<nav class="topnav">
  <a href="/" class="brand">
    <div class="logo-box">SEO</div>
    <span>seo.hjlabs.in</span>
  </a>
  <div class="nav-links">
    ${links.map(l => `<a href="${l.href}" class="${l.href === activePath ? 'active' : ''}">${l.label}</a>`).join('')}
    <a href="/sitemap-generator" class="nav-cta">Free Tools &rarr;</a>
  </div>
</nav>`;
}

// Visible breadcrumb (Home / {Tool}). JSON-LD BreadcrumbList lives in each tool page head.
export function getBreadcrumb(toolName) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li class="sep" aria-hidden="true">&rsaquo;</li>
    <li aria-current="page">${toolName}</li>
  </ol>
</nav>`;
}

// "Related tools" section — sibling seotools + a couple of cross-domain hjLabs tools.
// `current` is the path of the page so it can be excluded from its own related list.
export function getRelatedTools(current = '') {
  const tools = [
    { href: '/sitemap-generator', icon: '&#128506;', title: 'XML Sitemap Generator', desc: 'Build a valid sitemap.xml from a list of URLs.', ext: false },
    { href: '/robots-txt-generator', icon: '&#129302;', title: 'Robots.txt Generator', desc: 'Visual robots.txt builder with presets.', ext: false },
    { href: '/meta-description-generator', icon: '&#128269;', title: 'Meta Description Generator', desc: 'Title + meta tags with live SERP preview.', ext: false },
    { href: 'https://schema.hjlabs.in', icon: '&#128221;', title: 'Schema Generator', desc: 'JSON-LD structured data for rich results.', ext: true },
    { href: 'https://og.hjlabs.in', icon: '&#127912;', title: 'OG & Favicon Generator', desc: 'Social preview images and favicons.', ext: true },
  ];
  const cards = tools
    .filter(t => t.href !== current)
    .map(t => `    <a href="${t.href}"${t.ext ? ' target="_blank" rel="noopener"' : ''} class="glass rel-card">
      <div class="rc-icon">${t.icon}</div>
      <div class="rc-body">
        <h3>${t.title}${t.ext ? ' <span class="rc-ext">&#8599;</span>' : ''}</h3>
        <p>${t.desc}</p>
      </div>
    </a>`)
    .join('\n');
  return `<section class="related">
  <h2>Related <span class="grad">SEO &amp; developer tools</span></h2>
  <p class="rel-sub">Free, privacy-first tools from the hjLabs.in suite &mdash; no signup, runs in your browser.</p>
  <div class="rel-grid">
${cards}
  </div>
</section>`;
}

export function getSharedFooter() {
  return `<footer class="seo">
  <div class="text-center">
    <h2>Free SEO Tools &mdash; Sitemap, Robots.txt &amp; Meta Tag Generators</h2>
    <p>A free suite of <strong>online SEO tools</strong> for developers, marketers and webmasters: build a valid <strong>XML sitemap</strong>, generate a <strong>robots.txt</strong> file visually, and write optimized <strong>meta descriptions</strong> with a live Google SERP preview. Everything runs 100% in your browser &mdash; no signup, no upload, no data leaves your device.</p>
    <div class="seo-keywords">
      <span>sitemap generator</span>
      <span>xml sitemap generator</span>
      <span>robots txt generator</span>
      <span>meta description generator</span>
      <span>free seo tools</span>
      <span>serp preview tool</span>
      <span>meta tag generator</span>
      <span>robots.txt builder</span>
      <span>sitemap.xml maker</span>
      <span>technical seo tools</span>
      <span>on-page seo</span>
      <span>title tag generator</span>
    </div>
  </div>
  <div class="seo-footer-links" aria-label="All hjLabs tools">
    <a href="https://hjlabs.in">hjLabs Home</a>
    <a href="https://og.hjlabs.in">OG &amp; Favicon Generator</a>
    <a href="https://fmt.hjlabs.in">JSON &amp; Dev Tools</a>
    <a href="https://enhance.hjlabs.in">AI Image Enhancer</a>
    <a href="https://compliance.hjlabs.in">DPDPA Compliance</a>
    <a href="https://pixel.hjlabs.in">Image to C++</a>
    <a href="https://calc.hjlabs.in">Developer Calculators</a>
    <a href="https://time.hjlabs.in">Time &amp; Cron Tools</a>
    <a href="https://seo.hjlabs.in" aria-current="page">SEO Tools</a>
    <a href="https://schema.hjlabs.in">Schema Generator</a>
    <a href="https://devtools.hjlabs.in">Config Generators</a>
    <a href="https://aitools.hjlabs.in">AI Web Tools</a>
    <a href="https://hjlabs.in/AIML/" target="_blank" rel="noopener" title="AI/ML consulting services">AI/ML Services</a>
    <a href="https://github.com/hemangjoshi37a" target="_blank" rel="noopener" title="GitHub"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:4px"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>GitHub</a>
  </div>
  <p class="seo-copy">&copy; ${new Date().getFullYear()} hjLabs.in &mdash; Free SEO tools for developers &amp; marketers.</p>
</footer>`;
}

// Small shared helper injected into tool pages for copy/download/toast.
export function getToolScript() {
  return `
function showToast(msg){var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.textContent=msg||'Copied!';t.classList.add('show');clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove('show');},1900);}
function copyText(text){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){showToast('Copied to clipboard');},function(){fallbackCopy(text);});}else{fallbackCopy(text);}}
function fallbackCopy(text){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');showToast('Copied to clipboard');}catch(e){showToast('Copy failed');}document.body.removeChild(ta);}
function downloadFile(filename,text,mime){var blob=new Blob([text],{type:mime||'text/plain;charset=utf-8'});var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url);},1500);showToast('Downloaded '+filename);}
function escapeXml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');}
`;
}
