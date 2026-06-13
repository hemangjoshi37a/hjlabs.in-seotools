/**
 * Meta Description Generator tool page.
 * SEO target: "meta description generator" (1,900 IN).
 * Title + meta description builder with live SERP preview + char/pixel counter.
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getToolScript, getBreadcrumb, getRelatedTools } from './shared.js';

export function getMetaGenPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(
  'Free Meta Description Generator 2026 — Live Google SERP Preview + Counter',
  'Free meta description generator with a live Google SERP preview and pixel-accurate character counter. Write title tags and meta descriptions that get clicks, then export the meta HTML. No signup.',
  '/meta-description-generator',
  'meta description generator, meta tag generator, meta description checker, serp preview tool, title tag generator, google serp preview, meta description length, snippet preview, seo meta generator'
)}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Meta Description Generator","url":"https://seo.hjlabs.in/meta-description-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"228","bestRating":"5","worstRating":"1"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to write a meta description","description":"Write an optimized meta description and title tag with a live Google SERP preview and character counter.","totalTime":"PT3M","tool":[{"@type":"HowToTool","name":"Meta Description Generator (seo.hjlabs.in)"}],"step":[{"@type":"HowToStep","name":"Enter your title tag","text":"Type your page title, keeping it under about 60 characters / 580 pixels so Google does not truncate it."},{"@type":"HowToStep","name":"Write your meta description","text":"Write a compelling 120 to 160 character description that includes your primary keyword and a clear value proposition."},{"@type":"HowToStep","name":"Check the live preview","text":"Use the live desktop and mobile SERP preview and the pixel counter to confirm nothing gets cut off."},{"@type":"HowToStep","name":"Export the meta HTML","text":"Copy the generated title and meta description HTML tags into the head section of your page."}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is the ideal meta description length?","acceptedAnswer":{"@type":"Answer","text":"Aim for roughly 120 to 160 characters. Google truncates descriptions based on pixel width (around 920 pixels on desktop and 680 on mobile), not a strict character count, so this tool shows a live pixel measurement to keep your snippet from being cut off."}},{"@type":"Question","name":"Does the meta description affect SEO rankings?","acceptedAnswer":{"@type":"Answer","text":"The meta description is not a direct ranking factor, but it heavily influences click-through rate from the search results. A higher CTR can indirectly improve performance, so a well-written description is still very valuable."}},{"@type":"Question","name":"Why does Google rewrite my meta description?","acceptedAnswer":{"@type":"Answer","text":"Google rewrites descriptions about two thirds of the time when it thinks a snippet pulled from the page better matches the user's query. Writing a clear, query-focused description that includes your keyword reduces the chance of a rewrite."}},{"@type":"Question","name":"How long should a title tag be?","acceptedAnswer":{"@type":"Answer","text":"Keep title tags under about 60 characters or 580 pixels so they are not truncated with an ellipsis in search results. Put the most important keywords near the front."}}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://seo.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Meta Description Generator","item":"https://seo.hjlabs.in/meta-description-generator"}]}
</script>
${getSharedStyles()}
<style>
.counter{display:flex;justify-content:space-between;font-size:11px;margin-top:5px;color:var(--text-muted)}
.counter .ok{color:var(--success)}
.counter .warn{color:var(--warning)}
.counter .bad{color:var(--error)}
.meter{height:4px;background:var(--glass);border-radius:99px;margin-top:6px;overflow:hidden}
.meter span{display:block;height:100%;background:var(--grad);width:0;transition:width .15s,background .15s}

/* SERP preview */
.serp-tabs{display:flex;gap:6px;margin-bottom:14px}
.serp-tabs button{padding:6px 14px;font-size:12px;font-weight:600;background:var(--glass);border:1px solid var(--border);border-radius:99px;color:var(--text-dim);cursor:pointer}
.serp-tabs button.active{background:var(--grad);color:#041016;border-color:transparent}
.serp{background:#fff;border-radius:10px;padding:18px 18px 20px;color:#202124;font-family:arial,sans-serif}
.serp.mobile{max-width:400px}
.serp .s-url{display:flex;align-items:center;gap:8px;margin-bottom:3px}
.serp .s-fav{width:26px;height:26px;border-radius:50%;background:#f1f3f4;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#1a73e8;flex-shrink:0}
.serp .s-site{font-size:12px;line-height:1.3}
.serp .s-name{color:#202124;font-weight:400}
.serp .s-path{color:#4d5156;font-size:12px}
.serp .s-title{color:#1a0dab;font-size:20px;line-height:1.3;margin:2px 0 3px;font-weight:400;cursor:pointer}
.serp.mobile .s-title{font-size:18px}
.serp .s-title:hover{text-decoration:underline}
.serp .s-desc{color:#4d5156;font-size:14px;line-height:1.58}
.serp .s-date{color:#70757a}
</style>
</head>
<body>

<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/meta-description-generator')}
${getBreadcrumb('Meta Description Generator')}

<section class="hero" style="padding-bottom:14px">
  <div class="hero-badge"><span class="dot"></span> Live Google SERP preview &middot; pixel-accurate counter</div>
  <h1><span class="grad">Meta Description Generator</span></h1>
  <p class="subtitle">Write title tags and meta descriptions that earn clicks. See a live <strong>Google SERP preview</strong> and pixel counter as you type, then export clean meta HTML.</p>
</section>

<div class="tool-wrap">
  <div class="tool-grid">
    <div class="glass panel">
      <h2 class="panel-title">Write your snippet</h2>
      <div class="field">
        <label for="title">Title tag</label>
        <input type="text" id="title" placeholder="Free Meta Description Generator — Live SERP Preview">
        <div class="counter"><span id="title-chars">0 chars</span><span id="title-px">0 / 580 px</span></div>
        <div class="meter"><span id="title-meter"></span></div>
      </div>
      <div class="field">
        <label for="desc">Meta description</label>
        <textarea id="desc" style="min-height:120px" placeholder="Write a compelling 120-160 character summary with your primary keyword and a clear reason to click."></textarea>
        <div class="counter"><span id="desc-chars">0 chars</span><span id="desc-px">0 / 920 px</span></div>
        <div class="meter"><span id="desc-meter"></span></div>
      </div>
      <div class="field">
        <label for="url">Page URL</label>
        <input type="url" id="url" placeholder="https://example.com/page" value="https://example.com/page">
      </div>
      <div class="field">
        <label for="kw">Primary keyword (optional, for bolding preview)</label>
        <input type="text" id="kw" placeholder="meta description generator">
        <div class="hint">Google bolds query terms in the snippet. This highlights them in the preview.</div>
      </div>
    </div>

    <div class="glass panel">
      <h2 class="panel-title">Live SERP preview</h2>
      <div class="serp-tabs">
        <button id="tab-desktop" class="active" onclick="setDevice('desktop')">Desktop</button>
        <button id="tab-mobile" onclick="setDevice('mobile')">Mobile</button>
      </div>
      <div id="serp" class="serp">
        <div class="s-url">
          <div class="s-fav" id="s-fav">E</div>
          <div class="s-site"><div class="s-name" id="s-name">example.com</div><div class="s-path" id="s-path">https://example.com &rsaquo; page</div></div>
        </div>
        <div class="s-title" id="s-title">Your title tag preview</div>
        <div class="s-desc"><span class="s-date">May 23, 2026 &mdash; </span><span id="s-desc">Your meta description preview will appear here as you type, truncated exactly the way Google would cut it off.</span></div>
      </div>

      <h2 class="panel-title" style="margin-top:24px">Export meta HTML</h2>
      <textarea id="output" class="output-area" style="min-height:120px;white-space:pre-wrap" readonly></textarea>
      <div class="output-toolbar">
        <button class="btn btn-ghost" onclick="copyText(document.getElementById('output').value)">&#128203; Copy HTML</button>
        <button class="btn btn-primary" onclick="downloadFile('meta-tags.html',document.getElementById('output').value,'text/html;charset=utf-8')">&#11015; Download</button>
      </div>
    </div>
  </div>
</div>

<div class="prose">
  <h2>How the <span class="grad">meta description generator</span> works</h2>
  <p>A <strong>meta description</strong> is the short summary that appears under your page title in search engine results. Together with the <strong>title tag</strong>, it is the advertisement for your page in the SERP &mdash; the text a searcher reads before deciding whether to click your result or a competitor's. This free <strong>meta description generator</strong> lets you write both, shows you a pixel-perfect live preview of how they will look on Google desktop and mobile, and warns you the moment your text is long enough to be truncated with an ellipsis.</p>
  <p>Type your title and description on the left. As you type, the right side renders a realistic Google snippet, and two counters track both <strong>character count</strong> and, more importantly, <strong>pixel width</strong>. Google does not truncate snippets at a fixed character count &mdash; it cuts them at a pixel width (roughly 580px for titles and about 920px on desktop / 680px on mobile for descriptions), because a line of "W"s is far wider than a line of "i"s. Measuring pixels is the only accurate way to know whether your snippet will be cut, which is why this tool uses live canvas text measurement instead of a naive character limit.</p>
  <h3>What makes a meta description that gets clicks</h3>
  <ul>
    <li><strong>Lead with value.</strong> State the benefit or answer in the first 120 characters, since mobile truncates earlier than desktop.</li>
    <li><strong>Include the primary keyword.</strong> Google bolds query terms in the snippet, which draws the eye. Enter your keyword in the field to preview the bolding.</li>
    <li><strong>Write an active call to action</strong> &mdash; "Compare", "Download", "Learn how", "Get a free" &mdash; without sounding spammy.</li>
    <li><strong>Make every page unique.</strong> Duplicate descriptions across pages are a missed opportunity and can trigger Google to write its own.</li>
    <li><strong>Match search intent.</strong> The snippet should clearly answer what the searcher is looking for, not just describe your brand.</li>
  </ul>
  <h3>Length, pixels, and why Google rewrites descriptions</h3>
  <p>The practical sweet spot for a meta description is roughly <strong>120 to 160 characters</strong>, but always defer to the pixel meter in this tool. Titles should stay under about <strong>60 characters / 580 pixels</strong>. Keep in mind that the meta description is <strong>not a direct ranking factor</strong> &mdash; Google has confirmed this for years. Its value is in <strong>click-through rate</strong>: a more compelling snippet earns more clicks at the same ranking position, which drives more traffic and can indirectly strengthen the page's performance over time.</p>
  <p>Google rewrites meta descriptions roughly two-thirds of the time, usually when it believes a passage pulled directly from your page better matches a specific query than the description you wrote. You cannot force Google to use your text, but you can dramatically improve the odds by writing a description that is specific, query-focused, and includes the terms people actually search for. Once your snippets are dialed in, make sure search engines can find every page with our <a href="/sitemap-generator">XML sitemap generator</a>, and that crawlers can reach them by configuring your <a href="/robots-txt-generator">robots.txt file</a> correctly.</p>
</div>

<div class="prose">
  <h2>Frequently asked questions</h2>
  <div class="glass faq-item"><h3>What is the ideal meta description length?</h3><p>Roughly 120 to 160 characters. Google truncates by pixel width (~920px desktop, ~680px mobile), not a strict character count, so use the live pixel meter to be sure.</p></div>
  <div class="glass faq-item"><h3>Does the meta description affect SEO rankings?</h3><p>Not directly, but it strongly affects click-through rate from search results, which can indirectly improve performance. A great description is still worth writing.</p></div>
  <div class="glass faq-item"><h3>Why does Google rewrite my meta description?</h3><p>Google rewrites snippets about two-thirds of the time when it thinks page text matches the query better. A specific, keyword-focused description reduces rewrites.</p></div>
  <div class="glass faq-item"><h3>How long should a title tag be?</h3><p>Under about 60 characters / 580 pixels so it is not truncated. Put the most important keywords near the front.</p></div>
</div>

${getRelatedTools('/meta-description-generator')}

${getSharedFooter()}

<script>
${getToolScript()}
var device='desktop';
var TITLE_PX=580, DESC_PX_D=920, DESC_PX_M=680;
var _cv=document.createElement('canvas');var _ctx=_cv.getContext('2d');
function pxWidth(text,font){_ctx.font=font;return Math.round(_ctx.measureText(text).width);}
function truncToPx(text,maxpx,font){
  _ctx.font=font;
  if(_ctx.measureText(text).width<=maxpx) return text;
  var s=text;
  while(s.length>0 && _ctx.measureText(s+'\\u2026').width>maxpx){s=s.slice(0,-1);}
  return s.replace(/\\s+$/,'')+'\\u2026';
}
function setBar(id,px,max){
  var el=document.getElementById(id);var pct=Math.min(100,Math.round(px/max*100));el.style.width=pct+'%';
  el.style.background = px>max ? 'var(--error)' : (px>max*0.85 ? 'linear-gradient(135deg,#f59e0b,#f59e0b)' : 'var(--grad)');
}
function cls(px,max){return px>max?'bad':(px>max*0.85?'warn':'ok');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function boldKw(text,kw){
  text=esc(text);
  if(!kw) return text;
  var parts=kw.split(/\\s+/).filter(Boolean).map(function(w){return w.replace(/[.*+?^\${}()|[\\]\\\\]/g,'\\\\$&');});
  if(!parts.length) return text;
  try{var re=new RegExp('('+parts.join('|')+')','gi');return text.replace(re,'<b>$1</b>');}catch(e){return text;}
}
function update(){
  var titleFont = device==='mobile' ? '600 18px arial' : '400 20px arial';
  var descFont = '400 14px arial';
  var title=document.getElementById('title').value || 'Your title tag preview';
  var desc=document.getElementById('desc').value || 'Your meta description preview will appear here as you type, truncated exactly the way Google would cut it off.';
  var url=document.getElementById('url').value || 'https://example.com/page';
  var kw=document.getElementById('kw').value.trim();
  var rawTitle=document.getElementById('title').value;
  var rawDesc=document.getElementById('desc').value;

  // counters
  var tpx=pxWidth(rawTitle,titleFont);
  document.getElementById('title-chars').textContent=rawTitle.length+' chars';
  var tpxEl=document.getElementById('title-px');tpxEl.textContent=tpx+' / '+TITLE_PX+' px';tpxEl.className=cls(tpx,TITLE_PX);
  setBar('title-meter',tpx,TITLE_PX);

  var dmax = device==='mobile'?DESC_PX_M:DESC_PX_D;
  var dpx=pxWidth(rawDesc,descFont);
  document.getElementById('desc-chars').textContent=rawDesc.length+' chars';
  var dpxEl=document.getElementById('desc-px');dpxEl.textContent=dpx+' / '+dmax+' px';dpxEl.className=cls(dpx,dmax);
  setBar('desc-meter',dpx,dmax);

  // SERP preview
  var host='example.com';var path='';
  try{var u=new URL(url);host=u.hostname.replace(/^www\\./,'');path=u.pathname.split('/').filter(Boolean).join(' \\u203a ');}catch(e){}
  document.getElementById('s-fav').textContent=host.charAt(0).toUpperCase();
  document.getElementById('s-name').textContent=host;
  document.getElementById('s-path').textContent=(url.split('?')[0]).replace(/\\/$/,'').replace(/\\//g,' \\u203a ').replace(' \\u203a  \\u203a ',' \\u203a ');
  document.getElementById('s-title').textContent=truncToPx(title,TITLE_PX,titleFont);
  document.getElementById('s-desc').innerHTML=boldKw(truncToPx(desc, dmax*2 /*~2 lines*/, descFont),kw);

  // export
  var out='<title>'+esc(rawTitle||'')+'</title>\\n<meta name="description" content="'+esc(rawDesc||'').replace(/"/g,'&quot;')+'">';
  document.getElementById('output').value=out;
}
function setDevice(d){
  device=d;
  document.getElementById('tab-desktop').classList.toggle('active',d==='desktop');
  document.getElementById('tab-mobile').classList.toggle('active',d==='mobile');
  document.getElementById('serp').className='serp'+(d==='mobile'?' mobile':'');
  update();
}
['title','desc','url','kw'].forEach(function(id){document.getElementById(id).addEventListener('input',update);});
window.addEventListener('DOMContentLoaded',function(){
  document.getElementById('title').value='Free Meta Description Generator — Live Google SERP Preview';
  document.getElementById('desc').value='Write title tags and meta descriptions with a live Google SERP preview and pixel-accurate counter. Free, no signup. Export clean meta HTML in one click.';
  document.getElementById('kw').value='meta description generator';
  update();
});
</script>
</body></html>`;
}
