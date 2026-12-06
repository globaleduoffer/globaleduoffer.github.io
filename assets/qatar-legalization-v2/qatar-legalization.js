/* Page-scoped Editorial V2 checklist, review guidance and TOC. No storage or automatic submission. */
(()=>{
'use strict';
/* PURE_ASSESS_START */
function assess(d){
 const r=d.requirements||[],has=v=>r.includes(v);
 const conflict=(has('none')||has('unsure'))&&r.length>1 ||
  d.availability==='missing'&&!!d.status&&!['unsure'].includes(d.status) ||
  d.status==='copy'&&['original','both'].includes(d.availability) ||
  d.status==='original'&&d.availability==='scan' ||
  d.translation==='none'&&has('translation');
 const uncertain=['type','location','status','use','availability','translation','deadline'].some(k=>!d[k]||['unsure','other'].includes(d[k]))||!r.length||has('unsure')||has('none');
 let route='Confirm the accepted document form and potential China MFA / authorized FAO → competent Qatar mission route, with Qatar MOFA only where required.';
 if(uncertain)route='A manual review of the available documents and recipient instructions is needed before confirming the applicable route.';
 if(d.status==='mfa')route='Confirm whether the existing China MFA / FAO certification meets the competent Qatar mission’s current intake requirements. Do not automatically repeat completed steps.';
 if(d.status==='apostilled')route='An Apostille alone should not be assumed to replace Qatar consular legalization. The applicable route should be confirmed before proceeding.';
 if(d.status==='mission')route='Review the existing Qatar diplomatic mission legalization and confirm any Qatar MOFA attestation or remaining recipient requirements before arranging further steps.';
 if(d.availability==='missing')route='Confirm how to obtain the required source document before planning subsequent preparation and authentication.';
 if(d.location==='separate')route='Hong Kong, Macau and Taiwan documents require separate route review. Do not apply the mainland China route automatically.';
 if(conflict)route='Some of your selections require clarification before the applicable legalization route can be confirmed.';
 const preparation={
 academic:'Confirm the degree or graduation certificate, corresponding transcript, consent documentation and any supporting evidence specified by the applicable instructions.',
 commercial:'Confirm the issuing or certifying authority, appropriate commercial certification route and company authorization records. Check whether the Certificate of Origin and invoice must be submitted together.',
 judicial:'Confirm the judicial document’s nature, issuing authority and applicable certification requirements.',
 personal:'Identify the exact personal record and accepted original, notarial or certified form.',
 multiple:'Review each document category separately; a single preparation route must not be assumed.',
 unsure:'Provide available document scans for preliminary human review; scans are not necessarily sufficient for formal processing.'
 }[d.type]||'Identify the exact document category and available source records.';
 const jurisdiction=d.location==='separate'?'Separate territorial route review is required. No mainland mission is assigned.':'No mission is assigned automatically from the selected location. Reconfirm issuing location, notarial office, China-side intake, document category and the Qatar mission’s current consular jurisdiction.';
 let additional='Confirm the recipient’s written instructions, accepted language and translation certification. A chosen language is not an official mandatory rule. The selected deadline is a request, not a processing-time commitment.';
 if(has('mofa'))additional+=' Confirm the Qatar MOFA service applicable to this filing.';
 if(has('support'))additional+=' Obtain the exact supporting-document instructions.';
 if(d.status==='copy'||d.availability==='scan')additional+=' Confirm whether originals or an accepted certified form are required; scans support preliminary review only.';
 if(uncertain)additional+=' Unspecified or uncertain choices require human confirmation.';
 return {route,preparation,jurisdiction,additional,next:conflict?'Clarify the inconsistent selections with the receiving organization before arranging a procedure.':'Request a preliminary document review and reconfirm current official requirements before submission.',conflict};
}
/* PURE_ASSESS_END */
const root=document.querySelector('.ga-qatar-legalization-v2');
if(!root||root.dataset.qatarInitialized)return;
root.dataset.qatarInitialized='true';
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
async function copyText(text,status){
 if(!status)return;
 const old=status.parentNode.querySelector('.qatar-copy-fallback');if(old)old.remove();
 try{
  if(!navigator.clipboard||!window.isSecureContext)throw Error('unavailable');
  await navigator.clipboard.writeText(text);status.textContent='Copied to clipboard';return;
 }catch{
  const area=document.createElement('textarea');area.className='qatar-copy-fallback';area.readOnly=true;area.value=text;area.setAttribute('aria-label','Text available for manual copying');status.after(area);area.focus();area.select();
  let copied=false;try{copied=!!document.execCommand&&document.execCommand('copy')}catch{}
  if(copied){status.textContent='Copied to clipboard';area.remove()}else status.textContent='Automatic copying is unavailable. Select and copy the text below.';
 }
}
const checks=all('.ed-check'),count=$('#ed-count'),progress=$('#ed-progress'),checkStatus=$('#check-status');
function updateChecklist(){const n=checks.filter(b=>b.checked).length;if(count)count.textContent=n+' of '+checks.length+' completed ('+Math.round(n/checks.length*100)+'%)';if(progress){progress.max=checks.length;progress.value=n}}
checks.forEach(b=>b.addEventListener('change',updateChecklist));updateChecklist();
$('#check-copy')?.addEventListener('click',()=>copyText('China-to-Qatar Document Legalization Checklist\n\n'+checks.map(b=>(b.checked?'[x] ':'[ ] ')+b.value).join('\n')+'\n\nPreparation only; not confirmation of eligibility or acceptance.',checkStatus));
$('#check-reset')?.addEventListener('click',()=>{checks.forEach(b=>b.checked=false);updateChecklist();if(checkStatus){checkStatus.textContent='Checklist reset';const a=checkStatus.parentNode.querySelector('.qatar-copy-fallback');if(a)a.remove()}});
const fields=['type','location','status','use','availability','translation','deadline'],selects=fields.map(k=>$('#review-'+k)),reqs=all('input[name="review-requirement"]'),tool=$('#qatar-review')?.parentNode,wa=$('#review-whatsapp'),feedback=$('#review-feedback');
if(tool&&wa&&feedback&&selects.every(Boolean)&&reqs.length){
 const read=()=>Object.fromEntries([...fields.map((k,i)=>[k,selects[i].value]),['requirements',reqs.filter(b=>b.checked).map(b=>b.value)]]);
 function enforce(target){
  if(!reqs.includes(target)||!target.checked)return;
  if(['none','unsure'].includes(target.value))reqs.forEach(b=>{if(b!==target)b.checked=false});
  else reqs.forEach(b=>{if(['none','unsure'].includes(b.value))b.checked=false});
 }
 function update(){const result=assess(read());for(const k of ['route','preparation','jurisdiction','additional','next']){const el=$('#review-'+k);if(el)el.textContent=result[k]}return result}
 tool.addEventListener('change',e=>{enforce(e.target);update()});update();
 function message(){
  const labels=['Document type','Document issuing location','Current document status','Intended use in Qatar','Document availability','Translation requirements','Processing deadline'];
  const lines=selects.map((s,i)=>labels[i]+': '+(s.value?s.selectedOptions[0].textContent.trim():'Not specified'));
  lines.splice(4,0,'Receiving organization requirements: '+(reqs.filter(b=>b.checked).map(b=>b.closest('label').querySelector('span').textContent.trim()).join(', ')||'Not specified'));
  return 'Hello Global Attest,\n\nI would like to request a China-to-Qatar document legalization review.\n\n'+lines.join('\n')+'\n\nCould you please advise on the applicable legalization route, required documents, estimated processing time and service fee?\n\nThank you.';
 }
 $('#review-copy')?.addEventListener('click',()=>{const r=update();copyText(message()+'\n\nPreliminary guidance only:\n'+['route','preparation','jurisdiction','additional','next'].map(k=>r[k]).join('\n\n'),feedback)});
 $('#review-reset')?.addEventListener('click',()=>{selects.forEach(s=>s.value='');reqs.forEach(b=>b.checked=false);update();feedback.textContent='Review selections reset';const a=feedback.parentNode.querySelector('.qatar-copy-fallback');if(a)a.remove()});
 const handledReviewEvents=new WeakSet();
 function onReviewWhatsApp(e){
  if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledReviewEvents.has(e))return;
  handledReviewEvents.add(e);
  // Custom review navigation intentionally replaces this anchor's fixed fallback URL.
  e.preventDefault();e.stopImmediatePropagation();
  // The DOM href stays a constant base URL: selections/text never reach link analytics.
  const url='https://wa.me/8617620130150?text='+encodeURIComponent(message());
  if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',{event_category:'engagement',event_label:'qatar_legalization_review_tool'});
  try{window.open(url,'_blank','noopener,noreferrer');feedback.textContent='A WhatsApp window was requested. If it did not open, wait a moment and try again.'}catch{feedback.textContent='WhatsApp could not be opened. Please use another contact option.'}
 }
 wa.addEventListener('click',onReviewWhatsApp);wa.addEventListener('auxclick',onReviewWhatsApp);
}
// Own static WhatsApp conversion events without cancelling native navigation.
// Existing inline handlers would otherwise double-count; capture is restricted to this URL.
const handledStaticEvents=new WeakSet();
function onStaticWhatsApp(e){
 if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledStaticEvents.has(e))return;
 const t=e.target instanceof Element?e.target:null,a=t&&t.closest('a[href]');if(!a||a===wa)return;
 let u;try{u=new URL(a.href,location.href)}catch(_){return}
 if(u.origin!=='https://wa.me'||u.pathname!=='/8617620130150')return;
 handledStaticEvents.add(e);e.stopImmediatePropagation();
 const authored=(a.getAttribute('onclick')||'').match(/event_label\s*:\s*['"]([^'"]+)['"]/);
 const label=authored?authored[1]:a.closest('.wa-float')?'qatar_floating_whatsapp':a.closest('footer')?'qatar_footer_whatsapp':'qatar_content_whatsapp';
 if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',{event_category:'engagement',event_label:label,link_url:'https://wa.me/8617620130150'});
 else if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{event_category:'engagement',event_label:label,link_url:'https://wa.me/8617620130150'});
}
document.addEventListener('click',onStaticWhatsApp,true);document.addEventListener('auxclick',onStaticWhatsApp,true);
if('IntersectionObserver'in window){
 const links=all('.ed-toc a,.ed-mobile-toc a'),seen=new Set();
 const io=new IntersectionObserver(es=>{const hit=es.find(e=>e.isIntersecting);if(!hit)return;links.forEach(a=>{if(a.hash==='#'+hit.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})},{rootMargin:'-10% 0px -65% 0px'});
 links.forEach(a=>{const h=document.getElementById(a.hash.slice(1));if(h&&!seen.has(h)){seen.add(h);io.observe(h)}});
}
})();

/* Phase0.2: Contact observes once; native navigation is never delayed for analytics. */
(function(){const handled=new WeakSet();function onContact(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handled.has(e))return;const t=e.target instanceof Element?e.target:null,a=t&&t.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(_){return}if(![location.origin,'https://globalattest.com'].includes(u.origin)||u.pathname!=='/contact-en.html')return;handled.add(e);e.stopImmediatePropagation();const authored=(a.getAttribute('onclick')||'').match(/event_label\s*:\s*['"]([^'"]+)['"]/);const label=authored?authored[1]:'qatar_legalization_'+(a.closest('.navbar')?'header':a.closest('footer')?'footer':'content')+'_contact';if(typeof window.trackGAEvent==='function')window.trackGAEvent('contact_click',{event_category:'engagement',event_label:label,link_url:'/contact-en.html'});else if(typeof window.gtag==='function')window.gtag('event','contact_click',{event_category:'engagement',event_label:label,link_url:'/contact-en.html'})}document.addEventListener('click',onContact,true);document.addEventListener('auxclick',onContact,true)})();

/* Phase0.2: page-local safe content boundaries. The public floating link is read only. */
(function(){'use strict';function init(){
 const root=document.querySelector('main.ga-qatar-legalization-v2'),floating=document.querySelector('body>a.wa-float');if(!root||!floating||root.dataset.p02Ready)return;root.dataset.p02Ready='true';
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
