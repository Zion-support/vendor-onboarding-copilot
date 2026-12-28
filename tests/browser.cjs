const fs = require('node:fs');
const path = require('node:path');
const copy=require('../scripts/locales.json');
const assert=require('node:assert/strict');
const discoveryContracts={
  "en": {
    "file": "index.html",
    "href": "https://ziontechgroup.com/en/discovery/#dq",
    "label": "Explore free online Discovery"
  },
  "pt-BR": {
    "file": "index-pt-br.html",
    "href": "https://ziontechgroup.com/discovery/#dq",
    "label": "Explorar o Discovery gratuito on-line"
  },
  "es": {
    "file": "index-es.html",
    "href": "https://ziontechgroup.com/es/discovery/#dq",
    "label": "Explorar el Discovery gratuito en línea"
  },
  "fr": {
    "file": "index-fr.html",
    "href": "https://ziontechgroup.com/fr/discovery/#dq",
    "label": "Explorer le Discovery gratuit en ligne"
  },
  "de": {
    "file": "index-de.html",
    "href": "https://ziontechgroup.com/de/discovery/#dq",
    "label": "Kostenloses Online-Discovery erkunden"
  }
};
const demoHref='mailto:commercial@ziontechgroup.com?subject=Vendor%20Onboarding%20Copilot%20Demo%20Request';
function checkDiscoveryStatic(files){
  assert.deepEqual(Object.keys(discoveryContracts).sort(),Object.keys(copy).sort());
  for(const [lang,{file,href,label}] of Object.entries(discoveryContracts)){
    const header=files[file].match(/<header>[\s\S]*?<\/header>/)?.[0];
    assert.ok(header,lang);
    assert.equal((files[file].match(/\bid="free-discovery"/g)||[]).length,1,lang);
    const anchors=[...header.matchAll(/<a\b[^>]*>[^<]*<\/a>/g)].map(x=>x[0]);
    assert.equal(anchors.length,9,lang);
    assert.equal(anchors.at(-2),'<a class="btn" id="own-demo" href="'+demoHref+'">'+copy[lang].copy[11]+'</a>',lang);
    assert.equal(anchors.at(-1),'<a id="free-discovery" href="'+href+'" hreflang="'+lang+'">'+label+'</a>',lang);
    console.log(lang+': native free Discovery CTA and unchanged email demo order OK');
  }
}
const dispatchLabels={"en":"See why proximity does not prove technician qualification or authorize dispatch","pt-BR":"Veja por que a proximidade não comprova a qualificação do técnico nem autoriza a mobilização","es":"Consulta por qué la proximidad no demuestra la cualificación del técnico ni autoriza su movilización","fr":"Voyez pourquoi la proximité ne prouve pas la qualification du technicien et n’autorise pas son déplacement","de":"Lesen Sie, warum Nähe keine Technikerqualifikation belegt und keine Entsendung genehmigt"};
const expiryContracts={
  "en": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/#visit-checklist",
    "note": "Separate fictional expiry example: the required technician certificate is documented as valid through 10 January, but the proposed visit is on 12 January. Keep qualification for that visit pending; the earlier record and city coverage do not prove qualification on the visit date. Ask the authorized reviewer to verify a current certificate covering the planned window and record the decision in the approved system. Even verified qualification does not replace site access, written scope and price acceptance, the matching purchase order or Zion’s separate written release. Do not reserve or dispatch anyone here.",
    "label": "Review the separate visit authorization checklist"
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-pt-br.html#visit-checklist",
    "note": "Exemplo fictício separado de validade: o certificado exigido do técnico está documentado como válido até 10 de janeiro, mas a visita proposta é em 12 de janeiro. Mantenha a qualificação para essa visita pendente; o registro anterior e a cobertura da cidade não comprovam qualificação na data da visita. Peça ao responsável autorizado que confira no sistema aprovado um certificado vigente para a janela planejada e registre a decisão. Mesmo a qualificação verificada não substitui o acesso ao local, o aceite do escopo e preço por escrito, o pedido de compra correspondente nem a liberação separada da Zion por escrito. Não reserve nem mobilize ninguém aqui.",
    "label": "Revise o checklist separado de autorização da visita"
  },
  "es": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-es.html#visit-checklist",
    "note": "Ejemplo ficticio independiente de vigencia: el certificado exigido al técnico está documentado como válido hasta el 10 de enero, pero la visita propuesta es el 12 de enero. Mantén pendiente la cualificación para esa visita; el registro anterior y la cobertura de la ciudad no acreditan la cualificación en la fecha de la visita. Pide a la persona autorizada que verifique un certificado vigente para la franja prevista y registre su decisión en el sistema autorizado. Incluso una cualificación verificada no sustituye el acceso al sitio, la aceptación escrita del alcance y precio, el pedido de compra correspondiente ni la autorización separada de Zion por escrito. No reserves ni movilices a nadie aquí.",
    "label": "Revisa la lista independiente de autorización de la visita"
  },
  "fr": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-fr.html#visit-checklist",
    "note": "Exemple fictif distinct de validité : le certificat exigé du technicien est documenté comme valable jusqu’au 10 janvier, mais l’intervention proposée est le 12 janvier. Laissez la qualification pour cette intervention en attente ; le justificatif antérieur et la couverture de la ville ne prouvent pas la qualification à la date prévue. Demandez à la personne habilitée de vérifier un certificat valable pour le créneau prévu et de consigner sa décision dans le système agréé. Même une qualification vérifiée ne remplace pas l’accès au site, l’accord écrit sur le périmètre et le prix, le bon de commande correspondant ni l’autorisation écrite distincte de Zion. Ne réservez et ne mobilisez personne ici.",
    "label": "Consulter la liste distincte d’autorisation de l’intervention"
  },
  "de": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-de.html#visit-checklist",
    "note": "Separates fiktives Beispiel zur Gültigkeit: Das erforderliche Zertifikat der Fachkraft ist bis zum 10. Januar als gültig dokumentiert; der vorgeschlagene Einsatz findet jedoch am 12. Januar statt. Lassen Sie die Qualifikation für diesen Einsatz offen. Der frühere Nachweis und die Abdeckung der Stadt belegen keine Qualifikation am Einsatztag. Bitten Sie die befugte Person, ein für das geplante Zeitfenster gültiges Zertifikat zu prüfen und die Entscheidung im freigegebenen System zu dokumentieren. Auch eine nachgewiesene Qualifikation ersetzt weder Standortzugang noch die schriftliche Zustimmung zu Umfang und Preis, die passende Bestellung oder die separate schriftliche Freigabe von Zion. Buchen oder entsenden Sie hier niemanden.",
    "label": "Separate Checkliste zur Einsatzfreigabe ansehen"
  }
};
function checkDispatchStatic(files){
 for(const [lang,{file}] of Object.entries(discoveryContracts)){
  const html=files[file],route=lang==='en'?'':file;
  const href='https://ziontechgroup.com/smart-dispatch-optimizer/'+route+'#dispatch-example';
  const section=html.match(/<section aria-labelledby="onboarding-example"[\s\S]*?<\/section>/)[0];
  const links=[...section.matchAll(/<a id="dispatch-qualification-link" href="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(links.map(([,h,l,label])=>[h,l,label]),[[href,lang,dispatchLabels[lang]]],lang);
  assert.deepEqual([...section.matchAll(/<a id="([^"]+)"/g)].map(x=>x[1]),['field-evidence','dispatch-qualification-link','directory-return','procurement-scope-example','visit-authorization-link'],lang);
  assert.equal((html.match(/id="dispatch-qualification-link"/g)||[]).length,1,lang);
  const c=expiryContracts[lang];
  assert.equal(copy[lang].expiryExample,c.note,lang);
  assert.equal(copy[lang].visitChecklist,c.label,lang);
  assert.equal(section.split('<p id="expiry-example">'+c.note+'</p><p><a id="visit-authorization-link" href="'+c.href+'" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="expiry-example">'+c.label+'</a></p>').length,2,lang);
  assert.equal((html.match(/\bid="expiry-example"/g)||[]).length,1,lang);
  assert.equal((html.match(/\bid="visit-authorization-link"/g)||[]).length,1,lang);
  assert.equal((html.match(/<a\b/g)||[]).length,26,lang);
 }
 console.log('Five native technician qualification and dispatch boundary contracts passed');
}
const overviewLinks=["https://ziontechgroup.com/vendor-risk-scorecard/","https://ziontechgroup.com/vendor-dpa-checker/","https://ziontechgroup.com/vendor-questionnaire-autopilot/","https://ziontechgroup.com/supplier-risk-radar/","https://ziontechgroup.com/ai-procurement-copilot/","https://ziontechgroup.com/vendor-matrix-compare/","https://zion-support.github.io/zion-app-network/","https://github.com/Zion-support/zion-app-network","https://github.com/Zion-support/vendor-onboarding-copilot","mailto:commercial@ziontechgroup.com","https://ziontechgroup.com/"];
const riskLabels={"en":"Fictional vendor risk example: a weighted score does not close missing evidence","pt-BR":"Exemplo fictício de risco do fornecedor: a nota ponderada não encerra evidências pendentes","es":"Ejemplo ficticio de riesgo del proveedor: la puntuación ponderada no cierra las evidencias pendientes","fr":"Exemple fictif de risque fournisseur : le score pondéré ne clôt pas les justificatifs manquants","de":"Fiktives Lieferantenrisiko: Eine gewichtete Bewertung ersetzt keine ausstehenden Nachweise"};
const summaries={"en":"Manual review topics and English reference links","pt-BR":"Pontos de revisão manual (demais links em inglês)","es":"Puntos de revisión manual (otros enlaces en inglés)","fr":"Points à examiner manuellement (autres liens en anglais)","de":"Manuelle Prüfpunkte (weitere Links auf Englisch)"};
const riskFor=lang=>'https://ziontechgroup.com/zion-app-network/lab/'+(lang==='pt-BR'?'pt':lang)+'/vendor-risk-scorecard.html#task-example';
const expectedOverviewLinks=lang=>[riskFor(lang),...overviewLinks.slice(1)];
const overviewHeadings={"en":"Topics for manual review","pt-BR":"Pontos para revisão manual","es":"Puntos para la revisión manual","fr":"Points à examiner manuellement","de":"Punkte für die manuelle Prüfung"};
function checkOverviewStatic(files){
 for(const [lang,{file}] of Object.entries(discoveryContracts)){
  const html=files[file];
  const overview=html.split('<section class="overview">')[1].split('</details>')[0];
  const expected=copy[lang].reviewTopics;
  const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  assert.equal(expected[0],overviewHeadings[lang],lang);
  assert.ok(overview.includes('<h2 id="review-topics-title">'+esc(expected[0])+'</h2>'),lang);
  assert.ok(overview.includes('<p id="overview-boundary">'+esc(expected[1])+'</p>'),lang);
  assert.ok(overview.includes('<ul class="grid">'+expected.slice(2).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'),lang);
  assert.ok(!/cut onboarding from weeks to days|800\+ AI-powered|We deploy, customize, and integrate every app|Key Capabilities/.test(overview),lang);
  const english=overview.split('<div lang="en">')[1];
  assert.deepEqual([...english.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(m=>m[1]),expectedOverviewLinks(lang),lang);
  assert.ok(overview.includes('<summary>'+summaries[lang]+'</summary>'),lang);
  assert.deepEqual([...english.matchAll(/<a id="risk-example-link" href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)].map(([,href,language,hreflang,text])=>[href,language,hreflang,text]),[[riskFor(lang),lang,lang,riskLabels[lang]]],lang);
 }
 console.log('Five localized manual-review disclosures; native risk example and ten legacy reference URLs preserved');
}
async function check(files, chromium, launchOptions = {}) {
  const assert = require('node:assert/strict');
  const origin = 'https://ziontechgroup.com';
  const prefix = '/vendor-onboarding-copilot/';
  const entries = [['en','','en'],['pt-BR','pt-br','pt'],['es','es','es'],['fr','fr','fr'],['de','de','de']];
  const filename = suffix => suffix ? 'index-' + suffix + '.html' : 'index.html';
  const href = suffix => origin + prefix + (suffix ? filename(suffix) : '');
  const browser = await chromium.launch(launchOptions);
  try {
    for (const width of [390,1366]) for (const [lang,suffix,dir] of entries) {
      const page = await browser.newPage({viewport:{width,height:768}});
      const guide = origin + '/zion-app-network/app-network-operations-evidence-checklist-2026' + (suffix && '-' + suffix) + '.html#before-work';
      const directory = origin + '/zion-app-network/directory-' + dir + '.html';
      const dispatch=origin+'/smart-dispatch-optimizer/'+(suffix?filename(suffix):'')+'#dispatch-example';
      const scope = origin + '/ai-procurement-copilot/' + (suffix ? filename(suffix) : '') + '#scope-example';
      const onboarding = href(suffix) + '#onboarding-example';
      const risk=riskFor(lang);
      const expiry=expiryContracts[lang];
      const discovery=discoveryContracts[lang];
      const hub = origin + '/zion-app-network/home-' + dir + '.html';
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        if (u.origin !== origin || route.request().method() !== 'GET') return route.abort();
        if (u.href === expiry.href.split('#')[0]) return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><h2 id="visit-checklist" tabindex="-1">Visit authorization fixture</h2>'+('<input type="checkbox">'.repeat(8))+'</main></html>'});
        if (u.href === risk.split('#')[0]) return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><aside id="task-example" tabindex="-1"><h2>Fictional weighted score and missing evidence fixture</h2></aside></main></html>'});
        if (u.pathname.startsWith(prefix)) {
          const name = u.pathname.slice(prefix.length) || 'index.html';
          if (files[name]) return route.fulfill({contentType:'text/html; charset=utf-8',body:files[name]});
        }
        if (u.href === discovery.href.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><h1 id="dq">Discovery questionnaire fixture</h1></main></html>'});
        }
        if (u.href === dispatch.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+u.href+'"></head><main><h2 id="dispatch-example" tabindex="-1">Qualification and dispatch authorization fixture</h2></main></html>'});
        }
        if (u.href === scope.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="scope-example" tabindex="-1">Procurement scope fixture</h1><a href="'+directory+'">Directory fixture</a><a id="supplier-qualification" href="'+onboarding+'">Supplier qualification fixture</a></main></html>'});
        }
        if (u.href === hub) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+hub+'"></head><main><h1>App Network landing fixture</h1></main></html>'});
        }
        if (u.href === guide.split('#')[0] || u.href === directory) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="before-work">Reference fixture</h1></main></html>'});
        }
        return route.abort();
      });
      const response = await page.goto(href(suffix) + '#onboarding-example');
      assert.equal(response.status(),200);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('#onboarding-example').getAttribute('tabindex'),'-1');
      await page.waitForFunction(() => document.activeElement?.id === 'onboarding-example', undefined, {timeout:5000});
      assert.equal(await page.locator('#onboarding-example').evaluate(el => el === el.ownerDocument.activeElement),true);
      console.log(lang+' '+width+'px: native fragment focus OK');
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),href(suffix));
      assert.equal(await page.locator('form, input, select, textarea, button, script, iframe').count(),0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),true);
      const locale=copy[lang];
      assert.equal(await page.locator('#onboarding-example').innerText(),locale.copy[3]);
      assert.deepEqual(await page.locator('#onboarding-example ~ ol > li').allTextContents(),locale.copy.slice(5,8));
      assert.equal(await page.locator('.overview details').getAttribute('open')!==null,lang==='en');
      assert.equal(await page.locator('.overview details > div').getAttribute('lang'),'en');
      assert.equal(await page.locator('#own-demo').getAttribute('href'),'mailto:commercial@ziontechgroup.com?subject=Vendor%20Onboarding%20Copilot%20Demo%20Request');
      assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('hreflang'),lang);
      for (const [l,s] of entries) {
        assert.equal(await page.locator('nav a[hreflang="'+l+'"]').evaluate(e=>e.href),href(s));
        assert.equal(await page.locator('link[rel=alternate][hreflang="'+l+'"]').getAttribute('href'),href(s));
      }
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'field-evidence');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),guide);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'dispatch-qualification-link');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),dispatch);
      assert.equal(await page.locator(':focus').innerText(),dispatchLabels[lang]);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'directory-return');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),directory);
      await Promise.all([page.waitForURL(directory),page.keyboard.press('Enter')]);
      await page.goBack();
      await page.locator('#field-evidence').press('Enter');
      await page.waitForURL(guide);
      await page.goBack();
      // Start a fresh document from the public fragment; do not depend on browser-history focus restoration.
      await page.goto('about:blank');
      await page.goto(href(suffix) + '#onboarding-example');
      await page.waitForFunction(() => document.activeElement?.id === 'onboarding-example', undefined, {timeout:5000});
      for (const id of ['field-evidence','dispatch-qualification-link','directory-return','procurement-scope-example']) {
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      assert.equal(await page.locator(':focus').innerText(),locale.scopeExample);
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),scope);
      assert.equal(await page.locator('.overview a[href="'+origin+'/ai-procurement-copilot/"]').count(),1);
      await Promise.all([page.waitForURL(scope),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(() => document.activeElement?.id === 'scope-example', undefined, {timeout:5000});
      console.log(lang+' '+width+'px: native procurement example link reached same-language fixture');
      await page.goBack();
      const [nextLang,nextSuffix] = entries[(entries.findIndex(x=>x[0]===lang)+1)%entries.length];
      await page.locator('nav a[hreflang="'+nextLang+'"]').press('Enter');
      await page.waitForURL(href(nextSuffix));
      assert.equal(await page.locator('html').getAttribute('lang'),nextLang);
      await page.goto(scope);
      await page.waitForFunction(() => document.activeElement?.id === 'scope-example');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('href'),directory);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#supplier-qualification:focus').getAttribute('href'),onboarding);
      await Promise.all([page.waitForURL(onboarding),page.keyboard.press('Enter')]);
      await page.waitForFunction(() => document.activeElement?.id === 'onboarding-example');
      const breadcrumb = page.locator('header p a').nth(1);
      assert.equal(await breadcrumb.innerText(),locale.copy[13]);
      assert.equal(await breadcrumb.getAttribute('href'),lang==='en'?'https://zion-support.github.io/zion-app-network/':hub);
      assert.equal(await breadcrumb.getAttribute('hreflang'),lang==='en'?null:lang);
      await page.locator('header p a').first().press('Tab');
      assert.equal(await page.locator('header p a:focus').getAttribute('href'),await breadcrumb.getAttribute('href'));
      if (lang!=='en') {
        await Promise.all([page.waitForURL(hub),page.keyboard.press('Enter')]);
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),hub);
      }
      console.log(lang+' '+width+'px: procurement entry and App Network breadcrumb verified');
      await page.goto(href(suffix));
      const discoveryLink=page.locator('#free-discovery');
      assert.equal(await discoveryLink.count(),1);
      assert.equal(await discoveryLink.innerText(),discovery.label);
      assert.equal(await discoveryLink.getAttribute('href'),discovery.href);
      assert.equal(await discoveryLink.getAttribute('hreflang'),lang);
      assert.equal(await page.locator('#own-demo').getAttribute('href'),demoHref);
      assert.equal(await page.locator('#own-demo').innerText(),locale.copy[11]);
      await page.locator('#own-demo').press('Tab');
      assert.equal(await page.locator('#free-discovery:focus').count(),1);
      await Promise.all([page.waitForURL(discovery.href),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),discovery.href.split('#')[0]);
      assert.equal(await page.locator('#dq').count(),1);
      console.log(lang+' '+width+'px: native Tab/Enter free Discovery destination and anchor fixture OK');
      console.log(lang+' '+width+'px: keyboard, language and links OK');
      await page.goto(onboarding);
      await page.waitForFunction(() => document.activeElement?.id === 'onboarding-example');
      for(const id of ['field-evidence','dispatch-qualification-link']){
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      await Promise.all([page.waitForURL(dispatch),page.keyboard.press('Enter')]);
      await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),dispatch.split('#')[0]);
      console.log(lang+' '+width+'px: native technician qualification / dispatch boundary link and section focus passed');
      await page.goBack();
      await page.goto(onboarding);
      await page.waitForFunction(()=>document.activeElement?.id==='onboarding-example');
      for(const id of ['field-evidence','dispatch-qualification-link','directory-return','procurement-scope-example','visit-authorization-link']){
       await page.keyboard.press('Tab');
       assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      await page.keyboard.press('Tab');
      const summary=page.locator('.overview summary:focus');
      assert.equal(await summary.count(),1);
      assert.equal(await summary.innerText(),locale.copy[12]);
      if(lang!=='en')await page.keyboard.press('Space');
      assert.equal(await page.locator('#review-topics-title').innerText(),locale.reviewTopics[0]);
      assert.equal(await page.locator('#overview-boundary').innerText(),locale.reviewTopics[1]);
      assert.deepEqual(await page.locator('#review-topics-title ~ ul li').allTextContents(),locale.reviewTopics.slice(2));
      assert.equal(await page.locator('#overview-boundary').isVisible(),true);
      assert.deepEqual(await page.locator('.overview div[lang="en"] a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))),expectedOverviewLinks(lang));
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      await page.keyboard.press('Space');
      assert.equal(await page.locator('#overview-boundary').isVisible(),false);
      if(lang==='en')await page.keyboard.press('Space');
      console.log(lang+' '+width+'px: localized review topics via keyboard, no unsupported capability assertions');
      await page.goto('about:blank');
      await page.goto(onboarding);
      await page.waitForFunction(()=>document.activeElement?.id==='onboarding-example');
      const before=await page.locator('[aria-labelledby="onboarding-example"]').innerText();
      for(const id of ['field-evidence','dispatch-qualification-link','directory-return','procurement-scope-example','visit-authorization-link']){
       await page.keyboard.press('Tab');
       assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('summary:focus').count(),1);
      if(lang!=='en')await page.keyboard.press('Space');
      await page.keyboard.press('Tab');
      const riskLink=page.locator('#risk-example-link:focus');
      assert.equal(await riskLink.count(),1);
      assert.equal(await riskLink.getAttribute('href'),risk);
      assert.equal(await riskLink.getAttribute('lang'),lang);
      assert.equal(await riskLink.getAttribute('hreflang'),lang);
      assert.equal(await riskLink.innerText(),riskLabels[lang]);
      assert.equal(await riskLink.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(risk),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='task-example');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),risk.split('#')[0]);
      await page.goBack();
      assert.equal(page.url(),onboarding);
      assert.equal(await page.locator('[aria-labelledby="onboarding-example"]').innerText(),before);
      assert.deepEqual(await page.locator('.overview div[lang="en"] a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))),expectedOverviewLinks(lang));
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: native risk evidence link and Back preserve onboarding boundary');
      await page.locator('#procurement-scope-example').press('Tab');
      const auth=page.locator('#visit-authorization-link:focus');
      assert.equal(await auth.count(),1);
      assert.equal(await auth.getAttribute('href'),expiry.href);
      assert.equal(await auth.getAttribute('lang'),lang);
      assert.equal(await auth.getAttribute('hreflang'),lang);
      assert.equal(await auth.getAttribute('aria-describedby'),'expiry-example');
      assert.equal(await auth.innerText(),expiry.label);
      assert.equal(await page.locator('#expiry-example').innerText(),expiry.note);
      await Promise.all([page.waitForURL(expiry.href),page.keyboard.press('Enter')]);
      await page.locator('#visit-checklist:focus').waitFor({state:'visible'});
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),expiry.href.split('#')[0]);
      assert.equal(await page.locator('input[type=checkbox]').count(),8);
      assert.equal(await page.locator('input:checked,form').count(),0);
      await page.goBack();await page.waitForURL(onboarding);
      assert.equal(await page.locator('[aria-labelledby="onboarding-example"]').innerText(),before);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: certificate expiry example, native authorization checklist focus and Back passed');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
const names = ['index.html','index-pt-br.html','index-es.html','index-fr.html','index-de.html'];
const files = Object.fromEntries(names.map(name => [name,fs.readFileSync(path.join(__dirname,'..',name),'utf8')]));
checkDiscoveryStatic(files);
checkDispatchStatic(files);
checkOverviewStatic(files);
const oldClaim=files['index.html'].replace('<p id="overview-boundary">','<p>cut onboarding from weeks to days.</p><p id="overview-boundary">');
assert.notEqual(oldClaim,files['index.html']);
assert.throws(()=>checkOverviewStatic({...files,'index.html':oldClaim}));
const missingBoundary=files['index-pt-br.html'].replace(/<p id="overview-boundary">[^<]*<\/p>/,'');
assert.notEqual(missingBoundary,files['index-pt-br.html']);
assert.throws(()=>checkOverviewStatic({...files,'index-pt-br.html':missingBoundary}));
const missingReference=files['index.html'].replace(/<a id="risk-example-link"[^>]*>[^<]+<\/a>/,'Vendor Risk Scorecard');
assert.notEqual(missingReference,files['index.html']);
assert.throws(()=>checkOverviewStatic({...files,'index.html':missingReference}));
assert.throws(()=>checkOverviewStatic({...files,'index-pt-br.html':files['index-pt-br.html'].replace(riskFor('pt-BR'),riskFor('en'))}));
assert.throws(()=>checkOverviewStatic({...files,'index-pt-br.html':files['index-pt-br.html'].replace(riskLabels['pt-BR'],'Aprova automaticamente o fornecedor')}));
console.log('Three prior and two new negative capability/disclosure mutations rejected');
if(!process.argv.includes('--static-only')){
  const { chromium } = require('playwright');
  check(files,chromium).catch(e=>{console.error(e);process.exitCode=1;});
}
