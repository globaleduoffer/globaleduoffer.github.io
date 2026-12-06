(function(){'use strict';
 function start(){
  const root=document.querySelector('.chsi-extension-v2');if(!root||root.dataset.chsiInitialized)return;root.dataset.chsiInitialized='true';
  const form=root.querySelector('#chsi-checker-form'),result=root.querySelector('[data-chsi-result]'),validation=root.querySelector('#chsi-checker-validation');
  const names=['type','status','account','use','identity'];const controls=names.map(n=>form.querySelector('#chsi-'+n));
  const labels=['Report type','Report status','CHSI account access','Intended use','Identity information status'];
  function state(){return Object.fromEntries(names.map((n,i)=>[n,controls[i].value]));}
  function selectedLabels(){return controls.map(s=>s.selectedOptions[0]?s.selectedOptions[0].textContent:'Not selected');}
  function validate(){const missing=controls.filter(e=>!e.value);controls.forEach(e=>e.setAttribute('aria-invalid',String(!e.value)));validation.textContent=missing.length?'Please choose an option for all five questions before checking or sharing your report situation.':'';if(missing.length){result.hidden=true;result.replaceChildren();missing[0].focus();return false;}return true;}
  function guidance(v){
   const online=['online_student','online_qualification','online_degree'].includes(v.type),formal=['formal_qualification','formal_degree','transcript'].includes(v.type);
   let next;const check=[],important=['This is preliminary preparation guidance, not an official CHSI decision or a guarantee of extension, delivery or overseas acceptance.'];
   if(v.account==='phone')next='Check the current official account-recovery and registered-mobile-number update process before attempting to change the report.';
   else if(v.account==='forgotten')next='Start with official login recovery and identity verification for the account containing the report.';
   else if(v.account==='no')next='Resolve access to the relevant CHSI account through official support before attempting an account-based extension.';
   else if(v.account==='unsure')next='Confirm whether you can access the CHSI account that holds this report.';
   else if(v.type==='other'||v.type==='unsure'||v.status==='unverifiable')next='Identify the exact issuing service, report title and verification method before deciding whether extension or a new application is appropriate.';
   else if(v.status==='valid')next='Confirm the remaining verification period and the receiving organization’s requirements. Do not order a new report solely because the current report will eventually expire.';
   else if(formal)next='Check the report-specific CHSI/CSSD service and support instructions. Do not assume this report uses the online extension button; a different procedure or a new application may be required.';
   else if(v.status==='soon')next='Check whether the remaining verification period will cover submission and review. For a supported online report, review the extension options actually offered in your account.';
   else if(online&&v.status==='expired')next='In the account containing this issued online report, check whether the extension function is currently offered for this report and review the displayed options.';
   else next='Check the report’s displayed verification status and the issuing service before choosing a next step.';
   if(online)check.push('Confirm that the printed title matches one of the three online verification report types named in the original guide. Use only the options displayed by the official service.');
   if(formal)check.push(v.type==='transcript'?'Use the transcript-specific service. No identical online-report extension route is assumed for an academic transcript verification report.':'Distinguish formal verification from the similarly named online verification report; the extension route is not assumed to be the same.');
   if(v.type==='other'||v.type==='unsure')check.push('Confirm the report source and exact printed title; “CHSI report” alone does not identify the applicable service.');
   if(v.status==='expired')check.push('Check whether online access has expired separately from the underlying academic award and the recipient’s own recency rule.');
   if(v.status==='soon'||v.status==='valid')check.push('Ask the recipient how long online verification must remain accessible during its review and any follow-up.');
   if(v.status==='unverifiable')check.push('Check the official verification code, QR result or URL and seek report-specific support; inability to verify is not proof that extension is available.');
   if(v.status==='unsure')check.push('Read the current report and its official service status instead of inferring expiry from the age of a saved PDF.');
   if(v.account!=='yes')check.push('Resolve account ownership and identity-support questions through the official platform. Do not share passwords or SMS verification codes.');
   if(v.account==='phone')important.push('A mobile-number change is subject to the official recovery and identity process; a direct replacement is not guaranteed.');
   if(v.identity==='renewed')check.push('Compare the current passport details with the study-period identity recorded by CHSI and the university; confirm any official matching or correction process.');
   if(v.identity==='missing')check.push('Identify what historical identity evidence remains available and ask the official service what it accepts; do not assume an old passport can always be replaced by a scan or another document.');
   if(v.identity==='changed')check.push('Confirm the name or identity discrepancy and the official correction or supporting-evidence procedure before reapplying.');
   if(v.identity==='unsure')check.push('Compare the report’s identity information with the academic record before attempting a correction.');
   if(v.identity==='match')check.push('Re-check identity details in the refreshed output before submitting it.');
   if(v.use==='wes')important.push('Follow the Required Documents and delivery instructions in your current WES account. A downloaded or extended PDF does not automatically replace official CSSD electronic delivery.');
   else check.push('Confirm the report type, language, recency and permitted sender with the receiving organization for your intended use.');
   important.push('Use current official options for any period or charge. No universal free extension, fixed validity period or automatic acceptance is promised.');
   return {next,check,important};
  }
  function addList(title,items){const h=document.createElement('h3');h.textContent=title;result.append(h);const list=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});result.append(list);}
  function render(){if(!validate())return;const g=guidance(state());result.replaceChildren();const h=document.createElement('h3');h.textContent='Recommended Next Step';h.tabIndex=-1;const p=document.createElement('p');p.textContent=g.next;result.append(h,p);addList('What You May Need to Check',g.check);addList('Important Considerations',g.important);result.hidden=false;h.focus({preventScroll:true});}
  form.addEventListener('submit',e=>{e.preventDefault();render();});
  form.addEventListener('change',()=>{result.hidden=true;result.replaceChildren();validation.textContent='';controls.forEach(e=>e.removeAttribute('aria-invalid'));});
  root.querySelector('[data-chsi-reset]').addEventListener('click',()=>{form.reset();result.replaceChildren();result.hidden=true;validation.textContent='';controls.forEach(e=>e.removeAttribute('aria-invalid'));});
  function message(){const values=selectedLabels();return 'Hello Global Attest, I would like assistance with my CHSI verification report.\n\n'+labels.map((label,i)=>label+': '+values[i]).join('\n')+'\n\nCould you please advise on the possible next steps?';}
  // Keep selections out of hrefs and analytics. Only an explicit tool-button click constructs the WhatsApp message.
  const handledWhatsAppEvents=new WeakSet();
  function onWhatsApp(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledWhatsAppEvents.has(e))return;const target=e.target instanceof Element?e.target:null;if(!target)return;const tool=target.closest('[data-chsi-chat]'),link=target.closest('a[href]');let url;
   if(tool&&root.contains(tool)){e.preventDefault();e.stopImmediatePropagation();if(!validate())return;url='https://wa.me/8617620130150?text='+encodeURIComponent(message());}
   else if(link){try{const u=new URL(link.href,location.href);if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')url=link.href;}catch(_){}}
   if(!url)return;handledWhatsAppEvents.add(e);e.stopImmediatePropagation();
   const label=tool?'chsi_checker_whatsapp':link.closest('.navbar')?'chsi_nav_whatsapp':link.closest('footer')?'chsi_footer_whatsapp':link.closest('.wa-float')?'chsi_floating_whatsapp':'chsi_content_whatsapp';
   const params={event_category:'engagement',event_label:label,link_url:'https://wa.me/8617620130150'};
   if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',params);else if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',params);
   if(tool)window.open(url,'_blank','noopener');
  }
  document.addEventListener('click',onWhatsApp,true);document.addEventListener('auxclick',onWhatsApp,true);
  root.querySelectorAll('.chsi-faq-item').forEach(d=>{const summary=d.querySelector('summary');summary.setAttribute('aria-expanded',String(d.open));d.addEventListener('toggle',()=>summary.setAttribute('aria-expanded',String(d.open)));});
  const toc=Array.from(root.querySelectorAll('nav[aria-label="On this page"] a')),headings=Array.from(root.querySelectorAll('.chsi-article h2[id]'));
  function mark(id){toc.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
  let scheduled=false;function highlight(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let active=headings[0];headings.forEach(h=>{if(h.getBoundingClientRect().top<=150)active=h;});if(active)mark(active.id);});}
  addEventListener('scroll',highlight,{passive:true});highlight();toc.forEach(a=>a.addEventListener('click',e=>{const heading=document.getElementById(a.hash.slice(1));if(!heading)return;e.preventDefault();window.scrollTo({top:heading.getBoundingClientRect().top+scrollY-100,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',a.hash);mark(heading.id);}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* Phase0.2: Contact observes once; native navigation is never delayed for analytics. */
(function(){const handled=new WeakSet();function onContact(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handled.has(e))return;const t=e.target instanceof Element?e.target:null,a=t&&t.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(_){return}if(![location.origin,'https://globalattest.com'].includes(u.origin)||u.pathname!=='/contact-en.html')return;handled.add(e);e.stopImmediatePropagation();const authored=(a.getAttribute('onclick')||'').match(/event_label\s*:\s*['"]([^'"]+)['"]/);const label=authored?authored[1]:'chsi_report_extension_'+(a.closest('.navbar')?'header':a.closest('footer')?'footer':'content')+'_contact';if(typeof window.trackGAEvent==='function')window.trackGAEvent('contact_click',{event_category:'engagement',event_label:label,link_url:'/contact-en.html'});else if(typeof window.gtag==='function')window.gtag('event','contact_click',{event_category:'engagement',event_label:label,link_url:'/contact-en.html'})}document.addEventListener('click',onContact,true);document.addEventListener('auxclick',onContact,true)})();

/* Phase0.2: page-local safe content boundaries. The public floating link is read only. */
(function(){'use strict';function init(){
 const root=document.querySelector('main.chsi-extension-v2'),floating=document.querySelector('body>a.wa-float');if(!root||!floating||root.dataset.p02Ready)return;root.dataset.p02Ready='true';
 const records=new Map();let frame=0,dirty=true,nativeTocHeight=0;
 const panels='.chsi-checker,.tt-checker,.embassy-tool,.commercial-tool,.pcc-tool,.poa-tool,.qatar-tool,.chsi-final,.tt-final,.ed-final,.cg-final,.embassy-checklist,.ed-checklist';
 const groups='.ed-meta,.chsi-resource-grid,.tt-resource-grid,.wes-source-grid,.ed-resource-grid,.embassy-resource-grid,.embassy-guide-grid,.cg-document-details,.cg-types,.cg-function-grid,.cg-route-notes,.wes-role-grid,.wes-service-grid,.hero-actions,.chsi-actions,.tt-actions,.embassy-actions,.embassy-final-actions,.qatar-actions,.pcc-cta-secondary,.poa-cta-secondary,.commercial-cta-secondary';
 function add(e,mode){if(!e||records.has(e))return;for(const p of records.keys())if(p.contains(e))return;for(const[p]of records)if(e.contains(p)){p.removeAttribute('data-p02-mode');p.removeAttribute('data-p02-active');p.style.removeProperty('--p02-end');records.delete(p)}records.set(e,{mode,extra:0})}
 function rebuild(){
  for(const[e]of records)if(!e.isConnected){records.delete(e)}
  const candidates=[...root.querySelectorAll(panels+','+groups+',.ed-sidebar,details,.article-table-wrap,.cg-table-wrap'),...document.querySelectorAll('.ga-footer-shell')];
  candidates.sort((a,b)=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  for(const e of candidates)add(e,e.matches('.article-table-wrap,.cg-table-wrap')?'margin':'pad');
  for(const e of root.querySelectorAll('p,h1,h2,h3,h4,h5,h6,ul,ol,blockquote,figcaption,form,fieldset'))add(e,e.matches('form,fieldset')?'pad':'margin');
  // Whole anchors outside a protected content group retain their entire clickable border box.
  for(const e of root.querySelectorAll('a[href],button,input,select,textarea,summary')){let protectedByParent=false;for(const p of records.keys())if(p!==e&&p.contains(e)){protectedByParent=true;break}if(protectedByParent)continue;const block=e.closest('p,h1,h2,h3,h4,h5,h6,li,label,dd,dt');add(block||e,'margin')}
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const p=node.parentElement;if(!node.textContent.trim()||!p||p.closest('script,style,noscript,.visually-hidden,[aria-hidden="true"]'))continue;let covered=false;for(const z of records.keys())if(z.contains(p)){covered=true;break}if(covered)continue;let b=p;while(b&&b!==root&&(['inline','inline-block','contents','inline-flex','inline-grid'].includes(getComputedStyle(b).display)||b.matches('span,strong,em,small,b,i,time')))b=b.parentElement;if(b&&b!==root&&!b.matches('.tt-article,.ed-article'))add(b,'pad')}
  const mobile=document.querySelector('nav.navbar .navbar-collapse');if(mobile&&innerWidth<1200)add(mobile,'pad');else if(mobile&&records.has(mobile)){mobile.removeAttribute('data-p02-mode');mobile.style.removeProperty('--p02-end');records.delete(mobile)}
  // Sample the original responsive CSS in one synchronous pass; no cumulative child insets.
  for(const[e]of records)e.removeAttribute('data-p02-active');
  const nav=root.querySelector('.ed-sidebar nav');if(nav){nav.removeAttribute('data-p02-toc');nativeTocHeight=nav.getBoundingClientRect().height}
  for(const[e,r]of records){const s=getComputedStyle(e);r.padding=parseFloat(s.paddingRight)||0;r.margin=parseFloat(s.marginRight)||0;r.max=s.maxWidth==='none'?'100%':s.maxWidth;r.extra=0;e.style.setProperty('--p02-native-max',r.max);e.setAttribute('data-p02-mode',r.mode)}
  dirty=false;
 }
 function measure(){frame=0;if(dirty)rebuild();const safe=floating.getBoundingClientRect().left-16;
  for(const[e,r]of records){if(!e.getClientRects().length)continue;const box=e.getBoundingClientRect(),s=getComputedStyle(e);let value;
   if(r.mode==='pad')r.extra=Math.max(0,box.right-(parseFloat(s.borderRightWidth)||0)-r.padding-safe);
   else if(r.extra>0||box.right>safe){const p=e.parentElement,ps=getComputedStyle(p),pr=p.getBoundingClientRect();const naturalEnd=pr.right-(parseFloat(ps.paddingRight)||0)-(parseFloat(ps.borderRightWidth)||0);r.extra=Math.max(0,naturalEnd-r.margin-safe)}else r.extra=0;
   value=(r.mode==='pad'?r.padding:r.margin)+r.extra;
   const next=(Math.ceil(Math.max(0,value)*64)/64)+'px';if(e.style.getPropertyValue('--p02-end')!==next)e.style.setProperty('--p02-end',next);e.style.setProperty('--p02-extra',r.extra+'px');e.toggleAttribute('data-p02-active',r.extra>.01);
  }
  const side=root.querySelector('.ed-sidebar'),nav=side&&side.querySelector('nav');if(side&&nav&&side.getClientRects().length){nav.setAttribute('data-p02-toc','');const sticky=side.querySelector('.tt-sticky,.chsi-sticky,.ed-sticky')||side;const chrome=sticky.getBoundingClientRect().height-nav.getBoundingClientRect().height;const available=Math.max(80,Math.floor(innerHeight-24-16-chrome));nav.style.setProperty('--p02-toc-height',Math.min(nativeTocHeight||available,available)+'px')}
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(measure)}function invalidate(){dirty=true;schedule()}
 measure();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',invalidate,{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('load',invalidate,{once:true});
 for(const name of['change','reset','submit','toggle','shown.bs.collapse','hidden.bs.collapse'])document.addEventListener(name,invalidate,true);
 const observer=new MutationObserver(invalidate);observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
 if(window.ResizeObserver){const ro=new ResizeObserver(schedule);ro.observe(root);ro.observe(floating)}if(document.fonts)document.fonts.ready.then(invalidate);
 }if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
