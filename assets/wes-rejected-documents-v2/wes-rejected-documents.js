(function(){'use strict';
function init(){
 const root=document.querySelector('main.wes-rejected-documents-page');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance with a Chinese academic document issue for my WES evaluation. Could you help me review my case?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/blog-wes-rejected-chinese-documents.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 function guidance(v){
  const [destination,status,documentType,issue,cssd]=v;
  const next=[],prepare=['Keep the complete current WES notice and Required Documents instructions available for a private review. Do not post personal reference numbers or academic records publicly.'],limits=['This guidance cannot determine acceptance, credential equivalency or evaluation timing. Do not substitute translation, notarization or Apostille for a specified academic verification or delivery route.'];
  let type='H';
  // Explicit identity / route issues remain primary; document, status and report fields
  // resolve an unclear reason. Other signals add institution-specific follow-up below.
  if(issue===3||documentType===5)type='D';
  else if(issue===1)type='B';
  else if(issue===0)type='A';
  else if(issue===4)type='E';
  else if(issue===6||documentType===4)type='G';
  else if(issue===5||status===3)type='F';
  else if(issue===2)type='C';
  else if(documentType===3&&cssd!==5)type='C';
  const titles={A:'Document Type Review',B:'Submission Route Review',C:'CSSD / CHSI Verification Review',D:'Identity Information Review',E:'Document Quality Review',F:'University Record & Verification Review',G:'Translation Requirements Review',H:'Individual WES Case Review'};
  const meanings={A:'The academic document may not match the specific record requested for this credential.',B:'The source or delivery channel may differ from the submission method WES requires.',C:'An applicable verification report, report category or delivery step may need clarification.',D:'Current identity details and historical academic information may need to be linked or clarified.',E:'Readability, missing pages or incomplete academic information may prevent review.',F:'The issue may require source academic records or an institutional response, rather than another applicant upload.',G:'The translation and the original-language document may need to be reviewed together.',H:'The exact WES request is needed before a specific remedy can be identified.'};
  const advice={A:['Identify whether WES requested a degree certificate, graduation/qualification certificate, transcript or a separate verification report. These documents are not automatically interchangeable.'],B:['Check who is authorized to send the affected document and the exact accepted delivery method. Avoid duplicate or improvised submissions.'],C:['Confirm first whether CSSD verification applies to this credential and which report category WES actually requires. Do not order every report.'],D:['Compare current and historical identity details with university and verification records. Ask which continuity evidence or correction, if any, is required; historical details are not automatically incorrect.'],E:['Review every page for legibility, missing information and cropping. Confirm the correct source record before obtaining a replacement or a clearer copy.'],F:['Identify the record-holding university office and the outstanding verification request. Ask about identity checks, authorization and permitted institutional response procedures.'],G:['Read the applicable WES translation instructions. Check completeness and correspondence with the original; applicant-prepared translations are not automatically accepted.'],H:['Read the complete latest WES notice and compare each requested item with the account checklist. Ask WES to clarify an unclear reason before requesting new documents.']};
  next.push(...advice[type]);
  if(status===3)next.push('WES is awaiting institutional verification: confirm which institution received the request and what response is outstanding. Resending a transcript does not automatically answer that request.');
  if(status===0)next.push('Distinguish a missing document from one already delivered but not matched. Check official delivery evidence and the account status.');
  if(status===1)next.push('Identify the exact additional document or clarification requested; additional documents do not necessarily mean a negative final evaluation.');
  if(status===2)next.push('Confirm whether the non-acceptance concerns document type, quality or submission method. It does not by itself establish a negative credential evaluation.');
  if(status===4)next.push('Read the specific hold reason and required next action in your account; a hold label alone does not identify the remedy.');
  if(status===5)next.push('Confirm the current application situation before deciding whether you or an institution must act.');
  if(documentType===6)next.push('Multiple documents are affected: match each item separately to its current requirement, source and delivery evidence.');
  if(documentType===7)next.push('Identify the affected document before arranging corrections or a new submission.');
  if(documentType===0||documentType===1)prepare.push('Compare the requested degree or graduation/qualification record with the document actually supplied. Keep both categories distinct.');
  if(documentType===2)prepare.push('Review the complete source transcript, all pages and relevant university correspondence.');
  if(cssd===0&&cssd!==5)next.push('Verification is not started: first confirm applicability; an unstarted report alone does not mean CSSD is required.');
  if(cssd===1)next.push('For a pending CSSD application, review the report type and the actual pending or additional-material notice.');
  if(cssd===2)next.push('A report being available does not establish delivery. Confirm whether delivery is required and whether it has occurred through the applicable route.');
  if(cssd===3)next.push('For a report already sent, check delivery and matching evidence before paying for a duplicate report.');
  if(cssd===4)next.push('A rejected or unavailable report needs an applicability and reason review. Confirm whether the problem is the report category, source record, identity or access; do not assume reapplication is appropriate.');
  if(cssd===5)limits.push('CSSD is not confirmed applicable. Do not treat verification services as mandatory; follow the route WES actually specifies.');
  if(issue===7)next.push('The reason is unclear. The other selections are provisional signals, not confirmation of the actual WES objection.');
  const conflict=(issue===2&&cssd===3)||(issue===2&&cssd===5)||(documentType===4&&issue===0)||(documentType===5&&issue!==3&&issue!==7);
  if(conflict)limits.push('Some selections need further clarification. A sent report may be unmatched or may concern a different record; an identity/translation document may also have a separate issue. Confirm the exact WES notice rather than treating these signals as a definite conclusion.');
  if(destination===2)limits.push('Confirm whether this is a Canada or United States application. Destination alone cannot determine document requirements.');
  else limits.push('Use the requirements for your '+(destination===0?'Canada':'United States')+' application. Destination does not establish a universal submission route.');
  const institutions={A:'WES for the precise document request; the issuer if a different official record is needed.',B:'WES for the accepted channel; the university or approved verification source for authorized submission.',C:'WES for applicability and report requirements; CSSD/CHSI for its own report or delivery issue.',D:'WES, CSSD/CHSI or the university, depending on which record or matching step needs clarification.',E:'The issuing university for source-record completeness; WES for acceptable replacement format.',F:'The relevant university records or verification office, and WES if the requested response is unclear.',G:'WES for translation requirements; the institution or appropriate professional translator where applicable.',H:'WES first to clarify the exact account instruction, then the institution responsible for that step.'};
  prepare.push('Relevant document copies, permitted submission evidence and institutional correspondence may assist review. Share them only through a suitable private channel.');
  return {type,title:titles[type],meaning:meanings[type],institution:institutions[type],next,prepare,limits};
 }
 function block(title,items){const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>!c.value);controls.forEach(c=>c.setAttribute('aria-invalid',String(!c.value)));if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your route.';missing[0].setAttribute('aria-invalid','true');missing[0].focus();return;}
  const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();const h=document.createElement('h3');h.textContent='Likely Issue Category: '+g.title;result.append(h);result.dataset.resultType=g.type;block('What This May Mean',[g.meaning]);block('What to Check Next',g.next);block('Which Institution May Need to Be Contacted',[g.institution]);block('Documents or Information to Prepare',g.prepare);block('Important Limitations',g.limits);
  const p=document.createElement('p');p.className='tt-small';p.textContent='This tool provides preliminary guidance only. Actual document requirements, verification procedures and evaluation outcomes remain subject to WES and the relevant institutions.';result.append(p);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request a WES Document Review';const chat=document.createElement('button');chat.type='button';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('wes_rejected_documents_checker_complete','checker');completed=key;}
 });
 form.addEventListener('change',invalidate);form.addEventListener('reset',()=>{invalidate();completed=null;});
 function placement(e){return e.closest('.navbar')?'header':e.closest('footer')?'footer':e.closest('.wa-float')?'floating':e.closest('.tt-result')?'checker':e.closest('.tt-help')?'sidebar':'cta';}
 // This page owns conversion events; main.js is navigation compatibility only and the shared safe-position script records no analytics.
 function onClick(e){
  if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledClicks.has(e))return;
  const t=e.target instanceof Element?e.target:null;if(!t)return;const tool=t.closest('[data-wes-chat]'),a=t.closest('a[href]');
  if(tool&&root.contains(tool)){if(result.hidden)return;handledClicks.add(e);track('whatsapp_click','checker');window.open(base+'?text='+encodeURIComponent(generic),'_blank','noopener');return;}
  if(!a)return;let u;try{u=new URL(a.href,location.href);}catch(_){return;}
  if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150'){handledClicks.add(e);track('whatsapp_click',placement(a));}
  else if(u.origin===location.origin&&u.pathname==='/contact-en.html'){handledClicks.add(e);track('contact_click',placement(a));}
 }
 document.addEventListener('click',onClick);document.addEventListener('auxclick',onClick);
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
  const source=root.querySelector('.wes-source-grid');if(source){const parent=source.parentElement.getBoundingClientRect();const pad=parseFloat(getComputedStyle(source.parentElement).paddingRight)||0;root.style.setProperty('--wr-source-clearance',Math.ceil(Math.max(0,parent.right-pad-safe))+'px');}
  // The natural parent content edge is stable even after the child margin changes.
  // This avoids an oscillating measurement and reserves only the needed space.
  root.querySelectorAll('.wr-status-grid,.wr-problem-grid,.wes-role-grid,.wes-service-grid,.wes-service-overview>p,.wes-service-overview>.article-checklist,.wes-service-note>h3,.wes-service-note>p,.tt-quick>h2,.tt-quick>p,.tt-quick>.article-note,.tt-section>h2,.tt-section>h3,.tt-section>p,.tt-section>ul,.tt-section>ol,.tt-final>h2,.tt-final>h3,.tt-final>p,.tt-final>ul,.wes-source-note,.tt-result>:not(.tt-actions)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--wr-reading-clearance')!==value)e.style.setProperty('--wr-reading-clearance',value);});
  const article=root.querySelector('.tt-article');if(article)root.style.setProperty('--wr-content-clearance',Math.ceil(Math.max(0,article.getBoundingClientRect().right-safe))+'px');
  document.querySelectorAll('.ga-footer :is(.ga-footer-logo,.ga-footer-review-preview)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),s=getComputedStyle(p);e.style.setProperty('--p0-footer-width',Math.ceil(Math.max(0,r.right-(parseFloat(s.paddingRight)||0)-(parseFloat(s.borderRightWidth)||0)-safe))+'px');});
  document.querySelectorAll('.ga-footer :is(p,.ga-footer-column)').forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),naturalEnd=r.right+(parseFloat(s.marginRight)||0);const v=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--p0-footer-reading')!==v)e.style.setProperty('--p0-footer-reading',v);});
  if(side&&getComputedStyle(side.parentElement).display!=='none'){
   root.style.setProperty('--wes-sidebar-clearance',Math.ceil(Math.max(0,side.getBoundingClientRect().right-safe))+'px');
   const top=24,help=side.querySelector('.tt-help'),tocBox=side.querySelector('.tt-toc'),nav=tocBox.querySelector('nav');
   root.style.setProperty('--wes-sticky-top','24px');const chrome=tocBox.getBoundingClientRect().height-nav.getBoundingClientRect().height;
   const available=f.top-gap-top-help.getBoundingClientRect().height-20-chrome;
   root.style.setProperty('--wes-toc-height',Math.max(70,Math.floor(available))+'px');
  }
 }
 measure();addEventListener('load',measure,{once:true});addEventListener('resize',measure,{passive:true});addEventListener('orientationchange',measure,{passive:true});if(document.fonts)document.fonts.ready.then(measure);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
