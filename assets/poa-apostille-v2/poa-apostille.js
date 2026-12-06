/* Reuses the PCC editorial checklist and TOC patterns, with POA-specific review guidance. */
(()=>{
'use strict';
const root=document.querySelector('body.poa-apostille-v2 .poa-apostille-page');
if(!root||root.dataset.poaApostilleInitialized)return;
root.dataset.poaApostilleInitialized='true';
const boxes=[...root.querySelectorAll('.ed-check')],out=root.querySelector('#ed-count'),bar=root.querySelector('#ed-progress'),copy=root.querySelector('.ed-copy'),status=root.querySelector('.ed-copy-status');
if(boxes.length&&out&&bar&&copy&&status){
 const update=()=>{const count=boxes.filter(b=>b.checked).length;out.textContent=count+' of '+boxes.length+' confirmed';bar.max=boxes.length;bar.value=count};
 boxes.forEach(b=>b.addEventListener('change',update));copy.hidden=false;update();
 copy.addEventListener('click',async()=>{
  const text='My Power of Attorney Apostille Checklist\n\n'+boxes.map(b=>(b.checked?'[x] ':'[ ] ')+b.value).join('\n')+'\n\nThis checklist is for preliminary preparation only and does not establish the legal validity of a power of attorney, authentication eligibility or guaranteed acceptance by the receiving organization.';
  try{
   if(!navigator.clipboard||!window.isSecureContext)throw Error('clipboard unavailable');
   await navigator.clipboard.writeText(text);
   const previous=root.querySelector('.ed-copy-fallback');if(previous)previous.remove();
   status.textContent='Copied to clipboard';
  }catch{
   status.textContent='Copy is unavailable in this browser. Select and copy the checklist below.';
   let area=root.querySelector('.ed-copy-fallback');
   if(!area){area=document.createElement('textarea');area.className='ed-copy-fallback';area.setAttribute('aria-label','Checklist text to copy');area.readOnly=true;status.after(area)}
   area.value=text;area.focus();area.select();
  }
 });
}


const tool=root.querySelector('section[aria-labelledby="poa-review"]');
if(tool){
 const use=tool.querySelector('#review-use'),country=tool.querySelector('#review-country'),title=tool.querySelector('#review-result-title'),primary=tool.querySelector('#review-assessment'),typeHint=tool.querySelector('#review-document-hint'),useHint=tool.querySelector('#review-use-hint'),requirementsNote=tool.querySelector('#review-requirements'),wa=tool.querySelector('#review-whatsapp'),openStatus=tool.querySelector('#review-open-status');
 const requirementBoxes=[...tool.querySelectorAll('input[name="review-requirement"]')];
 if(use&&country&&title&&primary&&typeHint&&useHint&&requirementsNote&&wa&&openStatus&&requirementBoxes.length){
  const type=()=>tool.querySelector('input[name="review-type"]:checked');
  const form=()=>tool.querySelector('input[name="review-form"]:checked');
  const label=el=>el?.closest('label')?.querySelector('span')?.textContent.trim()||'Not specified';
  const choice=el=>el.value?el.selectedOptions[0].textContent.trim():'Not specified';
  const unsure=requirementBoxes.find(b=>b.value==='unsure');
  const statusAdvice={
   draft:['Confirm Requirements Before Signing',"Confirm the receiving authority's required template, wording, scope of authorization, signature procedure, witness requirements and required notarial act before signing your power of attorney."],
   private:['Review the Required Official Act','Your privately signed power of attorney may require an appropriate notarial or other official certification step before authentication. Confirm whether the existing signature is acceptable or whether re-signing is required.'],
   witness:['Confirm the Required Witness and Certification Procedure','A witnessed signature does not automatically establish eligibility for an Apostille. Confirm whether the receiving authority requires an additional notarial or other official act.'],
   company:['Confirm Corporate Signing Authority','A company signature or seal alone does not establish Apostille eligibility. Review the signing authority, supporting corporate documents and any required official certification.'],
   notarized:['Review the Existing Notarial Certificate',"Confirm the nature and scope of the existing notarial act and whether it meets the receiving authority's requirements and the applicable authentication procedure."],
   copy:['Confirm the Accepted Document Form','A copy or scanned document may be useful for preliminary review. Confirm whether an original, certified copy or another eligible document form is required for formal processing.'],
   electronic:['Confirm Electronic Document Acceptance','Confirm whether the competent authority and receiving organization accept the electronic document, its signature method and any associated official certification.'],
   unsure:['Clarify Your Current Document Status','Further clarification of your power of attorney and its current document form is recommended before selecting a preparation or authentication route.']
  };
  const typeAdvice={
   corporate:'The receiving authority may also require supporting evidence of corporate signing or representative authority.',
   personal:'Confirm any identity, personal appearance, signature and witness requirements applicable to your intended use.'
  };
  const corporateUse='Confirm the scope of corporate authorization and any supporting evidence of signing authority.';
  const useAdvice={
   property:'Confirm whether the relevant property authority requires prescribed wording, specific authorization clauses or a particular execution procedure.',
   estate:'Confirm whether the receiving organization requires additional estate-related documents or specific authorization wording.',
   bank:"Confirm the bank's own power of attorney requirements, as financial institutions may require prescribed forms or additional verification.",
   legal:'Confirm the applicable representation requirements with the receiving court, authority or qualified legal professional.',
   corporate:corporateUse,commercial:corporateUse
  };
  const requirementAdvice={
   template:'Obtain the required template and confirm its wording before arranging the signing or notarization procedure.',
   signature:'Confirm the required signing procedure and any witness qualifications before executing the document.',
   notarization:'Confirm the required type and scope of the notarial act.',
   apostille:'An Apostille has been requested. The applicable Convention framework and eligible official act still need confirmation.',
   legalization:'Confirm whether consular legalization is the applicable authentication route for this document and destination.',
   translation:'Confirm the accepted translation language, translator qualifications and required translation format.',
   original:'Confirm the exact original or certified document form accepted by the receiving organization.',
   other:'Clarify any other requirements directly with the receiving organization.'
  };
  const clarify='Further clarification from the receiving authority is recommended before selecting an authentication route.';
  const conflict='Both Apostille and consular legalization have been selected. Clarify the intended authentication route with the receiving authority before arranging either procedure.';
  const enforce=target=>{
   if(target===unsure&&unsure.checked)requirementBoxes.forEach(b=>{if(b!==unsure)b.checked=false});
   else if(target&&requirementBoxes.includes(target)&&target!==unsure&&target.checked){if(unsure)unsure.checked=false}
   else if(unsure?.checked)requirementBoxes.forEach(b=>{if(b!==unsure)b.checked=false});
  };
  const selected=()=>requirementBoxes.filter(b=>b.checked);
  const update=()=>{
   const advice=statusAdvice[form()?.value]||statusAdvice.unsure;title.textContent=advice[0];primary.textContent=advice[1];
   typeHint.textContent=typeAdvice[type()?.value]||'';
   useHint.textContent=useAdvice[use.value]||'Confirm the recipient’s document preparation and execution requirements for your intended use.';
   const requirements=selected();const values=requirements.map(b=>b.value);const lines=[];
   if(!requirements.length||values.includes('unsure'))lines.push(clarify);
   else{
    if(values.includes('apostille')&&values.includes('legalization'))lines.push(conflict);
    requirements.forEach(b=>lines.push(requirementAdvice[b.value]));
   }
   requirementsNote.textContent=lines.join('\n\n');
  };
  tool.addEventListener('change',event=>{enforce(event.target);update()});enforce(null);update();
  const handledReviewEvents=new WeakSet();
  function onReviewWhatsApp(event){
   if((event.type==='click'&&event.button!==0)||(event.type==='auxclick'&&event.button!==1)||handledReviewEvents.has(event))return;handledReviewEvents.add(event);
   event.preventDefault();
   const requirements=selected().map(label);
   const message='Hello Global Attest,\n\nI would like to request a preliminary review of my Power of Attorney notarization and authentication requirements.\n\nPower of Attorney type: '+label(type())+'\nIntended use: '+choice(use)+'\nCurrent document status: '+label(form())+'\nDestination country / region: '+choice(country)+'\nReceiving authority requirements: '+(requirements.length?requirements.join(', '):'Not specified')+'\n\nCould you please advise on the appropriate document preparation, signing, notarization and authentication requirements?\n\nThank you.';
   if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',{event_category:'engagement',event_label:'poa_apostille_review_tool',link_url:'https://wa.me/8617620130150'});
   try{
    window.open('https://wa.me/8617620130150?text='+encodeURIComponent(message),'_blank','noopener');
    openStatus.textContent='A WhatsApp review window was requested. If it did not open, wait a moment and try again.';
   }catch{openStatus.textContent='WhatsApp could not be opened. Wait a moment and try again, or use another WhatsApp link on this page.'}
  }
  wa.addEventListener('click',onReviewWhatsApp);wa.addEventListener('auxclick',onReviewWhatsApp);
 }
}

// Static WhatsApp and Contact have a single page-owned native-event observation point.
const handledStaticEvents=new WeakSet();
function onStaticConsultation(event){
 if((event.type==='click'&&event.button!==0)||(event.type==='auxclick'&&event.button!==1)||handledStaticEvents.has(event))return;
 const t=event.target instanceof Element?event.target:null,a=t&&t.closest('a[href]');if(!a||a.id==='review-whatsapp')return;
 let u;try{u=new URL(a.href,location.href)}catch(_){return}
 const wa=u.origin==='https://wa.me'&&u.pathname==='/8617620130150',contact=(u.origin===location.origin||u.origin==='https://globalattest.com')&&u.pathname==='/contact-en.html';if(!wa&&!contact)return;
 handledStaticEvents.add(event);event.stopImmediatePropagation();
 const authored=(a.getAttribute('onclick')||'').match(/event_label\s*:\s*['"]([^'"]+)['"]/),label=authored?authored[1]:'poa_apostille_'+(a.closest('.wa-float')?'floating':a.closest('.navbar')?'header':a.closest('footer')?'footer':'content')+'_'+(wa?'whatsapp':'contact');
 if(typeof window.trackGAEvent==='function')window.trackGAEvent(wa?'whatsapp_click':'contact_click',{event_category:'engagement',event_label:label,link_url:wa?'https://wa.me/8617620130150':'/contact-en.html'});
}
document.addEventListener('click',onStaticConsultation,true);document.addEventListener('auxclick',onStaticConsultation,true);
if('IntersectionObserver'in window){
 const links=[...root.querySelectorAll('.ed-toc a')];
 const observer=new IntersectionObserver(entries=>{const hit=entries.find(e=>e.isIntersecting);if(!hit)return;links.forEach(a=>{if(a.hash==='#'+hit.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})},{rootMargin:'-10% 0px -65% 0px'});
 links.forEach(a=>{const section=document.getElementById(a.hash.slice(1));if(section)observer.observe(section)});
}
})();

/* Phase0.2: page-local safe content boundaries. The public floating link is read only. */
(function(){'use strict';function init(){
 const root=document.querySelector('main.poa-apostille-page'),floating=document.querySelector('body>a.wa-float');if(!root||!floating||root.dataset.p02Ready)return;root.dataset.p02Ready='true';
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
