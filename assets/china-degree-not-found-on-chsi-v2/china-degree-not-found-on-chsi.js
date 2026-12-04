(function(){'use strict';
function init(){
 const root=document.querySelector('main.chsi-missing-record-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I would like to ask about a Chinese academic record that I cannot find on CHSI.';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/blog-china-degree-not-found-on-chsi.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 function guidance(v){
  const [record,documents,year,identity,stage]=v;
  const next=[],prepare=[],limits=[];
  const uncertain=[record===5,documents===5,year===5,identity===5,stage===6].filter(Boolean).length;
  const ambiguous=record<=2&&documents===4&&stage===0;
  let type;
  // Clarify inconsistent or insufficient selections before recommending a route.
  if(ambiguous||uncertain>=3||(record===5&&stage===6))type='J';
  else if(stage===1||stage===2)type='D';
  else if(stage===3)type='H';
  else if(stage===4||stage===5)type='I';
  else if(identity>=1&&identity<=4)type='C';
  else if(record!==3&&documents>=1&&documents<=3)type='F';
  else if(record===5)type='A';
  else if(year===0||year===1)type='E';
  else if(record===4&&documents===0&&identity===0&&stage===0)type='G';
  else if(record===3)type='A';
  else if(documents===0&&stage===0)type='B';
  else type='J';
  const titles={A:'Academic Record Type Review',B:'Certificate & Search Information Review',C:'Historical Passport & Identity Review',D:'CHSI Account & Record Binding Review',E:'Historical Academic Record Review',F:'Missing Academic Document Review',G:'University Academic Record Review',H:'Verification Report Application Review',I:'Report Delivery & Recipient Requirements Review',J:'Individual Academic Record Assessment'};
  const meanings={A:'The exact academic record category needs to be identified before selecting a search or verification service.',B:'Available original documents can help check certificate details and the fields required by the specific search service; a failed search does not establish a university data error.',C:'A passport, name or nationality change may require comparison with historically accurate identity details.',D:'The reported account or binding stage should be reviewed separately from the existence of the underlying academic record.',E:'The period selected may make historical certificates, registration information or archive guidance relevant. The year alone does not establish why a record is unavailable.',F:'The available documents need to be identified before choosing an archive, replacement or verification inquiry. Copies are not automatically accepted substitutes.',G:'Multiple records are affected despite available originals and no reported identity change. If basic category and query checks do not resolve the issue, an inquiry about available university records may be appropriate. These selections do not establish that source data are missing or wrong.',H:'The specific verification report and its application requirements need review; report application is different from a record search.',I:'The delivery channel, report status or receiving organization requirements are the reported issue. They do not by themselves establish that the original record is absent.',J:'The selections are incomplete, uncertain or require clarification. An individual review is needed before recommending a specific procedure.'};
  const advice={A:['Identify the exact academic document and record category.','Compare degree, qualification, student-status and transcript services before starting a new query.'],B:['Compare the original certificate name, certificate type and the applicable certificate number privately.','Confirm the fields and instructions for the specific official search; do not assume every search uses identical fields.'],C:['Compare the study-period passport and certificate name with the current identity.','Review applicable identity-linking evidence and the instructions for the affected service; historically correct data need not automatically be rewritten.'],D:['Review the existing account and the exact identity-verification or binding notice.','Check official instructions for the record or report category and avoid unnecessary duplicate account registration.'],E:['Identify the record category and review available historical certificates.','Check the applicable historical query and verification guidance; ask about university archives where necessary.'],F:['Identify which originals, copies and other documents remain available.','Ask the university about applicable archive or replacement-certificate procedures and confirm the evidence accepted by the intended verification service.'],G:['First check each record category, certificate details and the applicable query instructions.','If the issue remains unexplained, contact the relevant university department to ask which original registration or archive records can be reviewed.','Ask whether a record-review or correction procedure applies only if the university identifies missing or incorrect information.'],H:['Identify the exact verification report required.','Review application conditions, academic documents, identity requirements and any specific requests for supporting evidence.'],I:['Confirm the receiving organization’s current required document or report.','Review the actual report delivery status and specified channel; distinguish matching or delivery from academic record availability.'],J:['Confirm the affected record type, available academic documents and exact stage of the problem.','Review historical identity information and the actual official notice before arranging further procedures.']};
  next.push(...advice[type]);
  if(ambiguous)next.unshift('You selected an academic document search but indicated that document availability is not applicable. Please review these selections before deciding which evidence or query route is relevant.');
  if(year===4&&(record===0||record===1))next.unshift('You may be studying now while checking an earlier completed degree or qualification. Confirm which program and award the target record belongs to; current study does not by itself make these answers contradictory.');
  if(identity>=1&&identity<=4&&type!=='C')next.push('Also compare historical and current passport or name information. Identity changes may affect matching without making a historically correct university record wrong.');
  if(identity===4)next.push('A nationality change requires an individual identity-continuity review; no universal outcome is assumed.');
  if(identity===5)limits.push('Whether the historical identity changed remains unconfirmed. Compare the identity used during studies before requesting a correction.');
  if(record===3&&documents>=1&&documents<=3)next.push('Student-status records do not necessarily have a separate paper certificate. Review any retained enrollment information and confirm which supporting evidence, if any, the relevant account, binding, report or query service requires. Missing paper records alone do not establish an inconsistency or change the reported stage.');
  else if(documents>=1&&documents<=3&&type!=='F')next.push('Some original academic documents are unavailable: review retained copies and ask about applicable university archives or replacement certificates. This does not automatically resolve an account or delivery requirement.');
  if((year===0||year===1)&&type!=='E')next.push('The selected period may require historical record guidance or a university archive inquiry. It does not override the reported account, application or delivery stage.');
  if(record===4)next.push('Several records are affected: review degree, qualification, student-status and transcript information separately. One matching result does not establish that all records match.');
  if(record===2)next.push('Transcript verification may require university-issued academic results and a separate application or delivery procedure. It is not automatically equivalent to degree verification.');
  if(record===3)next.push('Student-status information concerns enrollment or registration and does not by itself establish that a degree or graduation certificate was awarded.');
  if(year===2)limits.push('The 2008–2015 orientation group does not identify an exact award date. Confirm the date and applicable record-specific guidance, including the scope relevant to degree queries.');
  if(stage===0)limits.push('A missing search result alone establishes neither credential invalidity nor a university registration error.');
  if(type==='J')limits.push('Do not treat this preliminary result as a confirmed cause or a direction to amend an official academic record.');
  prepare.push('Available degree or graduation certificates, transcript or student-status evidence relevant to the specific record.','The exact redacted query, account or report notice, university information and applicable recipient instructions.');
  if(identity>=1&&identity<=4)prepare.push('Available historical and current identity-linking evidence for an appropriate private review; do not enter document numbers here.');
  limits.push('Year ranges are orientation only, not official eligibility cutoffs. Available verification routes depend on the exact record and service.','Only the responsible institutions determine record review, correction, verification and acceptance. A search result does not establish that an amendment is required.','Translation, notarization and Apostille do not create missing CHSI records or guarantee WES acceptance.');
  return {type,title:titles[type],meaning:meanings[type],next,prepare,limits,institution:type==='G'?'The university’s relevant academic records office, if the preliminary search checks remain unresolved.':type==='D'||type==='H'?'The relevant CHSI/CSSD account, report or verification service; involve the university if source information needs review.':type==='I'?'The report delivery service and the receiving organization, according to their respective requirements.':'The institution responsible for the affected academic record or service; confirm the exact category first.'};
 }
 function block(title,items){const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>!c.value);controls.forEach(c=>c.setAttribute('aria-invalid',String(!c.value)));if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your route.';missing[0].setAttribute('aria-invalid','true');missing[0].focus();return;}
  const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();const h=document.createElement('h3');h.textContent='Suggested Next Step: '+g.title;result.append(h);result.dataset.resultType=g.type;block('Why This May Be Relevant',[g.meaning]);block('What You Should Check',g.next);block('Which Institution May Need to Be Contacted',[g.institution]);block('Possible Supporting Documents',g.prepare);block('Important Note',g.limits);
  if(g.type==='C'||g.type==='F'){const related=document.createElement('p'),a=document.createElement('a');a.href=g.type==='C'?'blog-chsi-old-passport-name-mismatch.html':'lost-chinese-university-diploma-replacement.html';a.textContent=g.type==='C'?'Review historical passport and name matching':'Review lost diploma and available university certificates';related.append(a);result.append(related);}
  const p=document.createElement('p');p.className='tt-small';p.textContent='This checker provides preliminary informational guidance only. It does not determine the validity of an academic qualification, confirm official verification eligibility or guarantee that a record can be located, corrected or accepted. Requirements depend on the relevant university, CHSI/CSSD service and receiving organization.';result.append(p);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request an Academic Record Review';const chat=document.createElement('a');chat.href=base+'?text='+encodeURIComponent(generic);chat.target='_blank';chat.rel='noopener';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('chsi_missing_record_checker_complete','checker');completed=key;}
 });
 form.addEventListener('change',invalidate);form.addEventListener('reset',()=>{invalidate();completed=null;});
 function placement(e){return e.closest('.navbar')?'header':e.closest('footer')?'footer':e.closest('.wa-float')?'floating':e.closest('.tt-result')?'checker':e.closest('.tt-help')?'sidebar':'cta';}
 // One analytics owner; preserve native link navigation and independent activations.
 function onClick(e){
  if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledClicks.has(e))return;
  const target=e.target instanceof Element?e.target:null,a=target&&target.closest('a[href]');if(!a)return;
  let u;try{u=new URL(a.href,location.href);}catch(_){return;}
  if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150'){
   if(a.hasAttribute('data-wes-chat')&&result.hidden)return;
   handledClicks.add(e);track('whatsapp_click',placement(a));
  }else if(u.origin===location.origin&&u.pathname==='/contact-en.html'){
   handledClicks.add(e);track('contact_click',placement(a));
  }
 }
 document.addEventListener('click',onClick);document.addEventListener('auxclick',onClick);
 root.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>(d.querySelector('summary').setAttribute('aria-expanded',String(d.open)),requestAnimationFrame(measure))));
 const toc=[...root.querySelectorAll('nav[aria-label="On this page"] a')],targets=[...root.querySelectorAll('.tt-article h2[id]')];
 function mark(){let h=targets[0];for(const x of targets){if(x.getBoundingClientRect().top<=110)h=x;}let selected=h&&toc.some(a=>a.hash==='#'+h.id)?h.id:null;if(!selected&&h){const before=targets.slice(0,targets.indexOf(h)+1).reverse().find(x=>toc.some(a=>a.hash==='#'+x.id));selected=before&&before.id;}toc.forEach(a=>a.hash==='#'+selected?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}
 let frame=0;addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;mark();measure();});},{passive:true});mark();
 toc.forEach(a=>a.addEventListener('click',e=>{const h=document.getElementById(a.hash.slice(1));if(!h)return;e.preventDefault();window.scrollTo({top:h.getBoundingClientRect().top+scrollY-100,behavior:'instant'});history.replaceState(null,'',a.hash);}));
 // Reserve page content space using the actual shared button, never move it.
 const floating=document.querySelector('body>a.wa-float'),side=root.querySelector('.tt-sticky');
 function measure(){if(!floating)return;const f=floating.getBoundingClientRect(),gap=12,safe=f.left-gap;
  const actions=[...root.querySelectorAll('.tt-checker .tt-actions,.tt-final .tt-actions')];let clearance=0;
  actions.forEach(a=>{clearance=Math.max(clearance,a.getBoundingClientRect().right-safe);});root.style.setProperty('--wes-action-clearance',Math.ceil(Math.max(0,clearance))+'px');
  const source=root.querySelector('.wes-source-grid');if(source){const parent=source.parentElement.getBoundingClientRect();const pad=parseFloat(getComputedStyle(source.parentElement).paddingRight)||0;root.style.setProperty('--wr-source-clearance',Math.ceil(Math.max(0,parent.right-pad-safe))+'px');}
  // The natural parent content edge is stable even after the child margin changes.
  // This avoids an oscillating measurement and reserves only the needed space.
  root.querySelectorAll('.wr-status-grid,.wr-problem-grid,.wes-role-grid,.wes-service-grid,.wes-service-overview>p,.wes-service-overview>.article-checklist,.wes-service-note>h3,.wes-service-note>p,.tt-quick>h2,.tt-quick>p,.tt-quick>.article-note,.tt-section>h2,.tt-section>h3,.tt-section>p,.tt-section>ul,.tt-section>ol,.tt-final>h2,.tt-final>h3,.tt-final>p,.tt-final>ul,.wes-source-note,.tt-result>:has(a[href]):not(.tt-actions)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--wr-reading-clearance')!==value)e.style.setProperty('--wr-reading-clearance',value);});
  const article=root.querySelector('.tt-article');if(article)root.style.setProperty('--wr-content-clearance',Math.ceil(Math.max(0,article.getBoundingClientRect().right-safe))+'px');
  document.querySelectorAll('body.chsi-missing-record-v2-page .ga-footer :is(.ga-footer-logo,.ga-footer-review-preview)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--mr-footer-clearance')!==value)e.style.setProperty('--mr-footer-clearance',value);});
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
