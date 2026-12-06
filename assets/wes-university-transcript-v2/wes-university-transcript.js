(function(){'use strict';
function init(){
 const root=document.querySelector('main.wes-university-transcript-page');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;const handledConsultEvents=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance with a Chinese university transcript submission issue for my WES evaluation. Could you help me review my case?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/blog-chinese-university-wont-send-transcript-wes.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 function guidance(v){
  const [destination,status,university,documents,cssd,location]=v;
  let type='G';const next=[],prepare=['Review your current WES Required Documents list and the complete latest account message. Keep personal identifiers and academic records out of public enquiries.'],limits=['No university, CSSD or WES outcome is guaranteed. Translation, notarization and Apostille do not automatically replace a source transcript, approved delivery or institutional verification.'];
  // An explicit verification or additional-document request takes priority.
  if(status===2)type='C';
  else if(status===3){type=cssd===4?'D':'G';next.push('Identify the exact additional document or response requested by WES before starting a new submission.');}
  else if(university===0||university===5||documents===3)type='A';
  else if(status===4&&(cssd===2||cssd===3))type='E';
  else if(cssd===4||cssd===1)type='D';
  else if(university===1||university===3)type='B';
  else if(university===4&&location===1)type='F';
  else if(cssd===2||cssd===3)type='E';
  else if(cssd===0&&status===1){type='D';next.push('Only start CSSD verification if the applicable WES instructions require that report route.');}
  const titles={A:'University Transcript Retrieval Required',B:'Submission Route Review Required',C:'Institutional Verification Follow-up',D:'CSSD/CHSI Verification Review',E:'Report Delivery and Matching Review',F:'Overseas Authorization Review',G:'Individual WES Case Review'};
  const advice={A:['Ask the university registrar, academic affairs office or archive whether an official source transcript can be issued or historical records located.','Confirm the available official record format and whether authorized applications are permitted.'],B:['Check whether your current WES instructions specify CSSD/CHSI delivery or an approved institutional channel.','A university without a direct WES channel does not establish which alternative is accepted. Avoid improvised or repeated submissions.'],C:['Ask which WES verification enquiry is outstanding and which university office received it.','Confirm whether authorization or further information is needed. Follow the specified response instructions; another transcript does not automatically answer secondary verification.'],D:['Confirm the exact required CSSD report category and its relevance to your WES application.','Review the official pending or rejection notice, source records and any identity or academic-record discrepancy. Follow CSSD’s instructions; do not assume every record is eligible.'],E:['Distinguish a report available but not sent from one already delivered. Check official delivery evidence and the WES document status.','Confirm that the report was associated with the correct WES application through official channels. Do not publish your reference number or send duplicate records without instructions.'],F:['Ask the university about applicant participation, identity verification, remote applications and permitted representation.','Prepare only the authorization materials requested by the institution. Being abroad does not guarantee that a representative can apply.'],G:['Obtain the current WES requirements and the actual university or CSSD response before deciding on a route.','Where instructions conflict or the prescribed method is unavailable, ask WES which official alternative, if any, it accepts.']};
  next.push(...advice[type]);
  if(university===2)next.push('Confirm the responsible office and official contact channel, and whether the university received the relevant request. A response cannot be compelled.');
  if(university===4&&type!=='F')next.push('Check the university’s authorization requirements; authorization is an additional step and does not replace the primary issue above.');
  if(university===5&&type!=='A')next.push('Ask the record-holding office or successor institution to check historical archives alongside the current WES request.');
  if(location===1&&type!=='F')next.push('Ask what can be handled remotely and whether local authorized collection or coordination is permitted. University rules remain case-specific.');
  if(location===0)next.push('Confirm the university’s permitted appointment, collection or online request procedure before visiting.');
  if(location===2)next.push('Confirm whether you can participate locally or need a permitted remote request route.');
  if(documents===1)prepare.push('A copy or scan may help a record search, but first confirm how to obtain the official source record and how it must be submitted.');
  if(documents===2)prepare.push('Graduation and degree certificates are separate from a transcript; ask whether the transcript is required and can be issued.');
  if(documents===0)prepare.push('Check the official transcript for completeness, issuing authority and the accepted delivery format; possession alone does not establish an approved submission source.');
  if(documents===4)prepare.push('Identify which academic records you actually hold before choosing a submission route.');
  if(documents===3)prepare.push('Ask the university or archive what information can support locating your source academic record.');
  if(destination===2)limits.push('Confirm whether your evaluation is for Canada or the United States and use the requirements for that application.');
  else limits.push('Use the instructions for your '+(destination===0?'Canada':'United States')+' WES application; do not borrow another applicant’s checklist.');
  if((university===0&&documents===0)||(documents===3&&cssd===3)){limits.push('Some selections need clarification: an available record or sent report may concern a different document from the missing transcript. Confirm exactly which record and request are unresolved.');}
  if(cssd===5)limits.push('CSSD may not be the assigned route. Confirm applicability before ordering any verification service.');
  return {type,title:titles[type],next,prepare,limits};
 }
 function block(title,items){const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>!c.value);controls.forEach(c=>c.setAttribute('aria-invalid',String(!c.value)));if(missing.length){invalidate();validation.textContent='Please choose an option for all six questions before checking your route.';missing[0].setAttribute('aria-invalid','true');missing[0].focus();return;}
  const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();const h=document.createElement('h3');h.textContent='Your Likely Issue: '+g.title;result.append(h);result.dataset.resultType=g.type;block('Recommended Next Steps',g.next);block('Documents or Information to Prepare',g.prepare);block('Important Limitations',g.limits);
  const p=document.createElement('p');p.className='tt-small';p.textContent='This checker provides preliminary guidance only. Document requirements, accepted submission routes and evaluation outcomes are determined by WES and the relevant institutions.';result.append(p);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request a WES Case Review';const chat=document.createElement('button');chat.type='button';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;const key=values.join('|');if(key!==completed){track('wes_transcript_checker_complete','checker');completed=key;}
 });
 form.addEventListener('change',invalidate);form.addEventListener('reset',()=>{invalidate();completed=null;});
 function placement(e){return e.closest('.navbar')?'header':e.closest('footer')?'footer':e.closest('.wa-float')?'floating':e.closest('.tt-result')?'checker':e.closest('.tt-help')?'sidebar':'cta';}
 function onClick(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledConsultEvents.has(e))return;const t=e.target instanceof Element?e.target:null;if(!t)return;const tool=t.closest('[data-wes-chat]'),a=t.closest('a[href]');let u;try{if(a)u=new URL(a.href,location.href);}catch(_){return;}
  if(tool&&root.contains(tool)||u&&u.origin==='https://wa.me'&&u.pathname==='/8617620130150'){
   e.stopImmediatePropagation();if(tool){e.preventDefault();if(result.hidden)return;}handledConsultEvents.add(e);track('whatsapp_click',tool?'checker':placement(a));if(tool)window.open(base+'?text='+encodeURIComponent(generic),'_blank','noopener');
  }else if(u&&u.origin===location.origin&&u.pathname==='/contact-en.html'){
   // Stop redundant inline/bubbling analytics while preserving native link navigation.
   handledConsultEvents.add(e);e.stopImmediatePropagation();track('contact_click',placement(a));
  }
 }
 document.addEventListener('click',onClick,true);document.addEventListener('auxclick',onClick,true);
 root.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>d.querySelector('summary').setAttribute('aria-expanded',String(d.open))));
 const toc=[...root.querySelectorAll('nav[aria-label="On this page"] a')],targets=[...root.querySelectorAll('.tt-article h2[id]')];
 function mark(){let h=targets[0];for(const x of targets){if(x.getBoundingClientRect().top<=110)h=x;}let selected=h&&toc.some(a=>a.hash==='#'+h.id)?h.id:null;if(!selected&&h){const before=targets.slice(0,targets.indexOf(h)+1).reverse().find(x=>toc.some(a=>a.hash==='#'+x.id));selected=before&&before.id;}toc.forEach(a=>a.hash==='#'+selected?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}
 let frame=0;addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;mark();measure();});},{passive:true});mark();
 toc.forEach(a=>a.addEventListener('click',e=>{const h=document.getElementById(a.hash.slice(1));if(!h)return;e.preventDefault();const details=a.closest('details');if(details)details.open=false;window.scrollTo({top:h.getBoundingClientRect().top+scrollY-100,behavior:'instant'});history.replaceState(null,'',a.hash);}));
 // Reserve page content space using the actual shared button, never move it.
 const floating=document.querySelector('body>a.wa-float'),side=root.querySelector('.tt-sticky');
 function measure(){if(!floating)return;const f=floating.getBoundingClientRect(),gap=12,safe=f.left-gap;
  const actions=[...root.querySelectorAll('.tt-checker .tt-actions,.tt-final .tt-actions')];let clearance=0;
  actions.forEach(a=>{clearance=Math.max(clearance,a.getBoundingClientRect().right-safe);});root.style.setProperty('--wes-action-clearance',Math.ceil(Math.max(0,clearance))+'px');
  if(side&&getComputedStyle(side.parentElement).display!=='none'){
   root.style.setProperty('--wes-sidebar-clearance',Math.ceil(Math.max(0,side.getBoundingClientRect().right-safe))+'px');
   const top=24,help=side.querySelector('.tt-help'),tocBox=side.querySelector('.tt-toc'),nav=tocBox.querySelector('nav');
   root.style.setProperty('--wes-sticky-top','24px');const chrome=tocBox.getBoundingClientRect().height-nav.getBoundingClientRect().height;
   const available=f.top-gap-top-help.getBoundingClientRect().height-20-chrome;
   root.style.setProperty('--wes-toc-height',Math.max(70,Math.floor(available))+'px');
  }
 }
 measure();addEventListener('resize',measure,{passive:true});if(document.fonts)document.fonts.ready.then(measure);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Phase0.2: page-local safe content boundaries. The public floating link is read only. */
(function(){'use strict';function init(){
 const root=document.querySelector('main.wes-university-transcript-page'),floating=document.querySelector('body>a.wa-float');if(!root||!floating||root.dataset.p02Ready)return;root.dataset.p02Ready='true';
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
