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
 let lastClick=-Infinity;
 document.addEventListener('click',function(e){const t=e.target instanceof Element?e.target:null;if(!t)return;const chat=t.closest('[data-embassy-chat]'),a=t.closest('a[href]');let url;if(chat&&root.contains(chat))url='https://wa.me/8617620130150?text='+encodeURIComponent(message());else if(a){try{const u=new URL(a.href,location.href);if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')url=a.href;}catch(_){}}
 if(!url)return;e.preventDefault();e.stopImmediatePropagation();const now=Date.now();if(now-lastClick<800)return;lastClick=now;
 const label=chat?'embassy_review':a.closest('.navbar')?'embassy_nav':a.closest('footer')?'embassy_footer':a.closest('.wa-float')?'embassy_floating':'embassy_content';
 if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',{event_label:label,link_url:'https://wa.me/8617620130150'});else if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{event_label:label,link_url:'https://wa.me/8617620130150'});
 window.open(url,'_blank','noopener');
 },true);
 root.querySelectorAll('.cg-faq details').forEach(d=>{const s=d.querySelector('summary');s.setAttribute('aria-expanded',String(d.open));d.addEventListener('toggle',()=>s.setAttribute('aria-expanded',String(d.open)));});
 const titles=Array.from(root.querySelectorAll('.ed-article h2[id]')),tocLinks=Array.from(root.querySelectorAll('nav[aria-label="On this page"] a'));
 function mark(id){tocLinks.forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
 let scheduled=false;function highlight(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let active=titles[0];titles.forEach(h=>{if(h.getBoundingClientRect().top<=150)active=h;});if(active)mark(active.id);});}
 addEventListener('scroll',highlight,{passive:true});highlight();
 tocLinks.forEach(a=>a.addEventListener('click',e=>{const target=document.getElementById(a.hash.slice(1));if(!target)return;e.preventDefault();const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-100,behavior:reduce?'auto':'smooth'});history.replaceState(null,'',a.hash);mark(target.id);}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
