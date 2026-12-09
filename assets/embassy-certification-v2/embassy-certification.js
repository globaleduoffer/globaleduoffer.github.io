(function(){'use strict';
 function start(){
 const root=document.querySelector('.ga-embassy-certification-v2');if(!root||root.dataset.embassyInitialized)return;root.dataset.embassyInitialized='true';
 const key='globalattest.embassyCertificationV2.checklist.v1',checks=Array.from(root.querySelectorAll('[data-prep-check]'));
 function renderChecks(save){const values=checks.map(e=>e.checked),n=values.filter(Boolean).length;root.querySelector('[data-check-status]').textContent=n+' of '+checks.length+' completed ('+Math.round(n/checks.length*100)+'%)';root.querySelector('progress').value=n;root.querySelector('[data-check-complete]').textContent=n===checks.length?'Your preliminary document checklist is complete. Final requirements remain subject to individual review and the relevant authorities.':'';if(save){try{localStorage.setItem(key,JSON.stringify(values));}catch(_){}}}
 try{const v=JSON.parse(localStorage.getItem(key));if(Array.isArray(v)&&v.length===checks.length)checks.forEach((e,i)=>{e.checked=v[i]===true;});}catch(_){}
 checks.forEach(e=>e.addEventListener('change',()=>renderChecks(true)));renderChecks(false);
 root.querySelector('[data-check-reset]').addEventListener('click',()=>{checks.forEach(e=>e.checked=false);try{localStorage.removeItem(key);}catch(_){}renderChecks(false);});
 const form=root.querySelector('#embassy-review-form'),output=root.querySelector('[data-review-summary]'),status=root.querySelector('[data-copy-status]'),fallback=root.querySelector('[data-copy-fallback]');
 let copyToken=0;
 const fields=[['type','Document Type'],['origin','Document Origin'],['destination','Destination Country'],['use','Intended Use'],['certification','Notarization / Certification Status'],['availability','Document Availability'],['translation','Translation Status'],['location','Current Location'],['deadline','Expected Deadline']];
 const clean=v=>String(v||'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,160);
 function values(){return Object.fromEntries(fields.map(([n])=>[n,clean(form.elements.namedItem(n).value)]));}
 function notes(v){const a=['Confirm the receiving authority’s written instructions and the route applicable to this document and destination.'];if(['Hong Kong','Macao','Other / Not Sure'].includes(v.origin))a.push('Confirm the separate issuing jurisdiction and its applicable authentication route.');if(v.certification==='Already Notarized')a.push('Review the notarial certificate form, issuing institution and destination requirements.');if(v.availability==='Copy Only')a.push('Confirm whether the original or a particular certified copy is required.');if(v.deadline&&v.deadline!=='Flexible')a.push('The selected deadline is a request, not a guaranteed processing time.');return a;}
 const disclaimer='This tool provides preliminary preparation guidance only. The applicable legalization route, document requirements, processing time and acceptance must be confirmed individually.';
 function summary(){const v=values();return fields.map(([n,l])=>l+': '+(v[n]||'Not provided')).join('\n')+'\n\nItems to confirm:\n'+notes(v).map(s=>'- '+s).join('\n')+'\n\n'+disclaimer;}
 function update(){const v=values();output.replaceChildren();if(!Object.values(v).some(Boolean))return;fields.forEach(([n,l])=>{const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=l+': ';p.append(strong,document.createTextNode(v[n]||'Not provided'));output.append(p);});const h=document.createElement('h4');h.textContent='Items to Confirm';output.append(h);notes(v).forEach(t=>{const p=document.createElement('p');p.textContent=t;output.append(p);});}
 form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',()=>{copyToken++;status.textContent='';fallback.hidden=true;update();});form.addEventListener('change',update);
 root.querySelector('[data-review-reset]').addEventListener('click',()=>{copyToken++;form.reset();output.replaceChildren();status.textContent='';fallback.value='';fallback.hidden=true;});
 root.querySelector('[data-copy-review]').addEventListener('click',async()=>{const token=++copyToken,text=summary();try{if(!navigator.clipboard||!window.isSecureContext)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(text);if(token!==copyToken)return;status.textContent='Review summary copied.';fallback.hidden=true;}catch(_){if(token!==copyToken)return;fallback.hidden=false;fallback.value=text;fallback.focus();fallback.select();try{if(document.execCommand('copy')){status.textContent='Review summary copied.';return;}}catch(_){}status.textContent='Automatic copy is unavailable. Select and copy the summary in the text box.';}});
 function message(){return 'Hello Global Attest,\n\nI would like to request a preliminary review for embassy or consular legalization of my documents.\n\n'+summary()+'\n\nCould you please advise on the applicable authentication route and required documents?\n\nThank you.';}
 // The tool uses a button, not a message-bearing href. Auto outbound analytics cannot read the private message from an anchor.
 const handledWhatsAppEvents=new WeakSet();
 function onWhatsApp(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledWhatsAppEvents.has(e))return;const t=e.target instanceof Element?e.target:null;if(!t)return;const chat=t.closest('[data-embassy-chat]'),a=t.closest('a[href]');let url;if(chat&&root.contains(chat))url='https://wa.me/8617620130150?text='+encodeURIComponent(message());else if(a){try{const u=new URL(a.href,location.href);if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')url=a.href;}catch(_){}}
 if(a&&!chat&&window.GlobalAttestAnalytics)return;
 if(!url)return;handledWhatsAppEvents.add(e);e.stopImmediatePropagation();if(chat)e.preventDefault();
 const label=chat?'embassy_review':a.closest('.navbar')?'embassy_nav':a.closest('footer')?'embassy_footer':a.closest('.wa-float')?'embassy_floating':'embassy_content';
 if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',{event_label:label,link_url:'https://wa.me/8617620130150'});else if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{event_label:label,link_url:'https://wa.me/8617620130150'});
 if(chat)window.open(url,'_blank','noopener');
 }
 document.addEventListener('click',onWhatsApp,true);document.addEventListener('auxclick',onWhatsApp,true);
 root.querySelectorAll('.cg-faq details').forEach(d=>{const s=d.querySelector('summary');s.setAttribute('aria-expanded',String(d.open));d.addEventListener('toggle',()=>s.setAttribute('aria-expanded',String(d.open)));});
 const titles=Array.from(root.querySelectorAll('.ed-article h2[id]')),tocLinks=Array.from(root.querySelectorAll('nav[aria-label="On this page"] a'));
 function mark(id){tocLinks.forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
 let scheduled=false;function highlight(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let active=titles[0];titles.forEach(h=>{if(h.getBoundingClientRect().top<=150)active=h;});if(active)mark(active.id);});}
 addEventListener('scroll',highlight,{passive:true});highlight();
 tocLinks.forEach(a=>a.addEventListener('click',e=>{const target=document.getElementById(a.hash.slice(1));if(!target)return;e.preventDefault();const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-100,behavior:reduce?'auto':'smooth'});history.replaceState(null,'',a.hash);mark(target.id);}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* Phase0.2: page-local safe content boundaries. The public floating link is read only. */
(function(){'use strict';function init(){
 const root=document.querySelector('main.ga-embassy-certification-v2'),floating=document.querySelector('body>a.wa-float');if(!root||!floating||root.dataset.p02Ready)return;root.dataset.p02Ready='true';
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
