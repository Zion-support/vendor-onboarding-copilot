import { readFileSync, writeFileSync } from 'node:fs';
const read = name => readFileSync(new URL(name, import.meta.url),'utf8');
const data=JSON.parse(read('./locales.json'));
const css=read('./style.css');
const legacy=read('./original-product-overview.txt').trim();
const site='https://ziontechgroup.com';
const base=site+'/vendor-onboarding-copilot/';
const network=site+'/zion-app-network/';
const request='mailto:commercial@ziontechgroup.com?subject=Vendor%20Onboarding%20Copilot%20Demo%20Request';
const discoveryPaths={en:'/en/discovery/','pt-BR':'/discovery/',es:'/es/discovery/',fr:'/fr/discovery/',de:'/de/discovery/'};
const route=l=>l.route?'index-'+l.route+'.html':'';
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const [lang,l] of Object.entries(data)){
 const [title,heading,intro,scenario,example,c1,c2,c3,evidence,dir,nav,demo,overview,hub,home]=l.copy.map(esc);
 const en=lang==='en';
 const hubAttrs=en?'href="https://zion-support.github.io/zion-app-network/"':'href="'+network+'home-'+l.directory+'.html" hreflang="'+lang+'"';
 const seo=Object.entries(data).map(([k,v])=>'<link rel="alternate" hreflang="'+k+'" href="'+base+route(v)+'">');
 const choices=Object.entries(data).map(([k,v])=>'<a hreflang="'+k+'" lang="'+k+'" href="./'+route(v)+'"'+(k===lang?' aria-current="page"':'')+'>'+esc(v.language)+'</a>');
 const guide=network+'app-network-operations-evidence-checklist-2026'+(l.route?'-'+l.route:'')+'.html#before-work';
 if(!Object.hasOwn(discoveryPaths,lang))throw Error('Missing Discovery route for '+lang);
 const discovery=site+discoveryPaths[lang]+'#dq';
 const dispatchExample=site+'/smart-dispatch-optimizer/'+route(l)+'#dispatch-example';
 const scopeExample=site+'/ai-procurement-copilot/'+route(l)+'#scope-example';
 const riskReference='<li><a id="risk-example-link" href="'+network+'lab/'+l.directory+'/vendor-risk-scorecard.html#task-example" lang="'+lang+'" hreflang="'+lang+'">'+esc(l.riskLabel)+'</a></li>';
 const legacyWithRisk=legacy.replace('<li><a href="https://ziontechgroup.com/vendor-risk-scorecard/">Vendor Risk Scorecard</a></li>',riskReference);
 if(legacyWithRisk===legacy)throw Error('Missing archived risk reference');
 const html=['<!doctype html>','<html lang="'+lang+'">','<head>','<meta charset="utf-8">','<meta name="viewport" content="width=device-width, initial-scale=1">','<title>'+title+' | Zion Tech Group</title>','<meta name="description" content="'+intro+'">','<link rel="canonical" href="'+base+route(l)+'">',...seo,'<link rel="alternate" hreflang="x-default" href="'+base+'">','<style>'+css.trim()+'</style>','</head>','<body>',
  '<header><p><a href="'+site+'/">Zion Tech Group</a> › <a '+hubAttrs+'>'+hub+'</a></p><h1>'+title+'</h1><p class="lead">'+heading+'</p>',
  '<nav class="languages" aria-label="'+nav+'">'+choices.join('')+'</nav><a class="btn" id="own-demo" href="'+request+'">'+demo+'</a><p><a id="free-discovery" href="'+discovery+'" hreflang="'+lang+'">'+esc(l.discovery)+'</a></p></header>',
  '<main><section aria-labelledby="onboarding-example" class="main-section"><div class="card"><h2 id="onboarding-example" tabindex="-1">'+scenario+'</h2><p>'+intro+'</p><p>'+example+'</p><ol><li>'+c1+'</li><li>'+c2+'</li><li>'+c3+'</li></ol>',
  '<p><a id="field-evidence" href="'+guide+'" hreflang="'+lang+'">'+evidence+'</a></p><p><a id="dispatch-qualification-link" href="'+dispatchExample+'" hreflang="'+lang+'">'+esc(l.dispatchExample)+'</a></p></div><p><a id="directory-return" href="'+network+'directory-'+l.directory+'.html" hreflang="'+lang+'">'+dir+'</a></p>',
  '<p><a id="procurement-scope-example" href="'+scopeExample+'" hreflang="'+lang+'">'+esc(l.scopeExample)+'</a></p><p id="expiry-example">'+esc(l.expiryExample)+'</p><p><a id="visit-authorization-link" href="'+site+'/zion-ai-site-survey-planner/'+route(l)+'#visit-checklist" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="expiry-example">'+esc(l.visitChecklist)+'</a></p></section>',
  '<section class="overview"><details'+(en?' open':'')+'><summary>'+overview+'</summary><section class="card" aria-labelledby="review-topics-title"><h2 id="review-topics-title">'+esc(l.reviewTopics[0])+'</h2><p id="overview-boundary">'+esc(l.reviewTopics[1])+'</p><ul class="grid">'+l.reviewTopics.slice(2).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></section><div lang="en">'+legacyWithRisk+'</div></details></section></main>',
  '<footer>© 2026 Zion Tech Group · <a href="'+site+'/">'+home+'</a></footer>','</body>','</html>',''].join('\n');
 const file=new URL('../'+(route(l)||'index.html'),import.meta.url);
 if(process.argv.includes('--check')){
  if(readFileSync(file,'utf8')!==html)throw Error('Regenerate '+file.pathname);
 }else writeFileSync(file,html);
}
