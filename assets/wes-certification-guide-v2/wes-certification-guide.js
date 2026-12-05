(function(){'use strict';
function init(){
 const root=document.querySelector('main.wc-guide-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance preparing Chinese academic documents for a WES application. Could you help me review the requirements?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/wes-certification-guide-en.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 const catalog=[
 {title:'General Document Preparation',next:'Compare your available records with your current WES document checklist.',link:['china-academic-document-guides.html','Academic document preparation guides']},
 {title:'Canada ECA Document Review',next:'Check the immigration ECA application and the instructions for each Chinese credential.',link:['blog-wes-china-degree-evaluation.html','WES China evaluation purposes']},
 {title:'United States Document Review',next:'Confirm the report required by the U.S. recipient and prepare records under the applicable WES instructions.',link:['blog-wes-china-degree-evaluation.html','WES China evaluation context']},
 {title:'Missing Degree or Graduation Certificate',next:'Identify whether the requested certificate is unavailable and check legitimate university retrieval or replacement-proof options.',link:['lost-chinese-university-diploma-replacement.html','Lost academic certificate guidance']},
 {title:'Missing Academic Transcript',next:'Check whether the current WES instructions request a transcript and which university office can issue it.',link:['get-chinese-university-transcript-after-graduation.html','University transcripts after graduation']},
 {title:'Missing Multiple Academic Documents',next:'List the unavailable items and compare the actual request before arranging university retrieval.',link:['lost-chinese-university-diploma-replacement.html','Missing academic certificate preparation']},
 {title:'CHSI/CSSD Verification Not Started',next:'Confirm the report category WES requires before starting the applicable verification service.',link:['china-degree-transcript-verification-chsi-resource-center.html','CHSI verification report resources']},
 {title:'CHSI/CSSD Verification Pending',next:'Review the pending service, required supporting evidence and any request from the verification institution.',link:['china-degree-transcript-verification-chsi-resource-center.html','Academic verification guidance']},
 {title:'Expired Verification Report',next:'Check the precise report service, current validity and WES request before seeking an extension or a new report.',link:['chsi-verification-report-expired-extension.html','CHSI report validity and extension']},
 {title:'Academic Record Not Found',next:'Review the record category, query details, historical identity and exact stage where the record is unavailable.',link:['blog-china-degree-not-found-on-chsi.html','Academic record not found on CHSI']},
 {title:'Identity or Passport Mismatch',next:'Compare historical and current identity evidence and ask the affected institution what linking documents it accepts.',link:['blog-chsi-old-passport-name-mismatch.html','Old passport and name matching']},
 {title:'University Document Delivery Pending',next:'Confirm whether the university needs to issue records, send them, or reply to a further verification request.',link:['blog-chinese-university-wont-send-transcript-wes.html','University document submission issues']},
 {title:'Documents Sent — Receipt and Acceptance Review',next:'Check actual delivery evidence, WES document status and any outstanding request before arranging a repeat submission.',link:['blog-wes-rejected-chinese-documents.html','WES document status and further requests']},
 {title:'WES Additional Document Request',next:'Read the exact WES notice first and identify the document, sender or institutional confirmation it requests.',link:['blog-wes-rejected-chinese-documents.html','WES additional-document guidance']},
 {title:'Multiple Qualifications Review',next:'Review each qualification separately and establish which records and reports are requested for each.',link:['blog-wes-china-degree-evaluation.html','Evaluation requirements by qualification']},
 {title:'Incomplete or Ongoing Studies Review',next:'Confirm whether the intended service can consider your studies and which records are appropriate.',link:['blog-wes-china-degree-evaluation.html','Qualification and evaluation scope']},
 {title:'CSSD/CHSI Delivery Pending',next:'Distinguish report completion from official transmission and check the applicable CSSD–WES delivery status.',link:['china-degree-transcript-verification-chsi-resource-center.html','Academic report delivery resources']},
 {title:'Unclear or Conflicting Information Review',next:'Clarify the actual verification and sending stages before deciding which preparation task remains.',link:['china-academic-document-guides.html','Academic document guidance']}
 ];
 function guidance(values){
  const[purpose,qualification,documents,verification,delivery]=values;
  const unclear=verification===0&&delivery===2;
  let type;
  if(delivery===4)type=14;
  else if(delivery===3)type=13;
  else if(delivery===1)type=12;
  else if(unclear)type=18;
  else if(delivery===2)type=17;
  else if(verification===3)type=10;
  else if(verification===4)type=11;
  else if(verification===2)type=9;
  else if(verification===5)type=8;
  else if(documents===3)type=4;
  else if(documents===1||documents===2)type=5;
  else if(documents===4||documents===5)type=6;
  else if(verification===0)type=7;
  else if(qualification===4)type=15;
  else if(qualification===5)type=16;
  else if(purpose===0&&verification!==6)type=2;
  else if(purpose===2&&verification!==6)type=3;
  else if(purpose===3&&qualification===6&&documents===6&&verification===6&&delivery===5)type=18;
  else type=1;
  const docs=[],verify=[],send=[],context=[],links=[catalog[type-1].link];const add=l=>{if(!links.some(x=>x[0]===l[0]))links.push(l)};
  if(documents===0)docs.push('You report holding your academic documents. Still compare the exact requested record, completeness, language and sender; possession alone does not mean preparation is complete.');
  else if(documents===1){docs.push('Only the degree certificate is currently available. Check whether a graduation certificate or transcript is requested before obtaining additional records.');add(catalog[4].link)}
  else if(documents===2){docs.push('Only the graduation certificate is currently available. It is not automatically interchangeable with a degree certificate; check the transcript and degree requirements.');add(catalog[4].link)}
  else if(documents===3){docs.push('Only the transcript is currently available. Check whether WES requests the degree or graduation certificate and which legitimate evidence can be obtained.');add(catalog[3].link)}
  else if(documents===4||documents===5){docs.push(documents===5?'No personal academic documents are currently available. Review university archives and any existing verified reports; this alone does not prove that earlier verification was impossible.':'Some academic documents are unavailable. Identify the exact missing item and compare it with the current request.');add(catalog[5].link)}
  else docs.push('Document availability is uncertain. Identify the actual records held before treating any item as missing.');
  const verificationNotes=[
   'Verification has not started. First confirm whether your WES instructions require a particular CSSD/CHSI report, then check the relevant application requirements.',
   'Verification is reported complete. Confirm the report category, scope and applicable language/validity; a report does not by itself establish official sending, WES receipt or acceptance.',
   'The report is reported expired. Check its current validity and service rules; an extension alone is not guaranteed to meet WES verification or delivery requirements.',
   'An academic record cannot be found. Check the category, query and historical identity. A failed search is not proof of an invalid qualification or a university data error; do not assume resending a report resolves the record issue.',
   'There is a historical identity or passport mismatch. Compare legitimate evidence and accepted linking requirements. Do not automatically rewrite historically correct records.',
   'Verification is pending. Check the current application stage and any outstanding evidence request; do not describe the verification as complete.',
   'Verification is described as not required or uncertain. Check your credential-specific WES instructions; do not assume either an exemption or a compulsory report.'
  ];verify.push(verificationNotes[verification]);const vm={0:7,2:9,3:10,4:11,5:8};if(vm[verification])add(catalog[vm[verification]-1].link);
  const deliveryNotes=[
   'Delivery has not started. Identify the required sender and accepted channel before transmitting documents.',
   'You are waiting for the university. Confirm the responsible department, required record and whether an institutional verification response is needed.',
   'You are waiting for CSSD/CHSI. Confirm whether the request concerns report processing, translation or actual report transmission.',
   'Documents have been sent. Preserve that status while checking what was sent, through which channel, and WES receipt/acceptance; do not automatically order a duplicate submission.',
   'WES has requested additional documents. This exact request is the immediate priority; identify the item and designated sender rather than simply starting preparation again.',
   'The current delivery stage is uncertain. Review actual sending evidence and the WES status before assuming receipt or non-receipt.'
  ];send.push(deliveryNotes[delivery]);if(delivery===1)add(catalog[11].link);if(delivery===3||delivery===4)add(catalog[13].link);
  if(unclear)context.push('The selected verification and delivery stages need clarification: verification has not started, but CSSD/CHSI delivery is awaited. Check whether an earlier report, a different credential or a processing request is involved. Your selections have not been changed.');
  if(documents===5&&verification===1)context.push('Having no personal documents while an earlier verification is complete is not necessarily contradictory. Identify any historical report and what the current application actually requires.');
  if(delivery===3&&[2,3,4,5].includes(verification))context.push('Keep both facts under review: documents were sent, while a verification or identity issue remains. Determine which record, report or later request is affected instead of denying either status.');
  if(delivery===4&&verification!==6)context.push('Address the specific WES additional request while separately reviewing the stated verification status. A new transcript submission is not the universal solution to further institutional verification.');
  if(qualification===4)context.push('Multiple qualifications are involved. Each may have a different document list, verification status or accepted sender. Do not treat one report as covering every qualification.');
  if(qualification===5)context.push('These studies are incomplete or ongoing. Confirm eligibility and appropriate records with WES and the recipient; do not apply a completed-degree checklist or promise that a student-status record will be evaluated as an awarded degree.');
  if(qualification===1)context.push('For the master’s qualification, verify whether previous qualifications are actually requested rather than automatically ordering bachelor’s verification.');
  if(qualification===2)context.push('For doctoral study, follow the applicable account list rather than assuming a universal transcript requirement.');
  if(qualification===3||qualification===6)context.push('Identify the precise qualification and award type; not every diploma category uses the same verification process.');
  if(purpose===0)context.push('For Canada immigration/ECA, use the relevant ECA application and instructions. Do not substitute a different report purpose or assume immigration approval.');
  else if(purpose===1)context.push('For Canada education or employment, confirm the recipient’s report requirements; these are not automatically the same as immigration ECA instructions.');
  else if(purpose===2)context.push('For a United States evaluation, confirm the report with the school, employer or licensing body and follow its applicable WES document instructions.');
  else context.push('Clarify the destination and evaluation purpose before paying for reports or choosing a document route.');
  return{type,title:catalog[type-1].title,next:catalog[type-1].next,documents:docs,verification:verify,delivery:send,context,links};
 }
 function block(title,items){if(!items.length)return;const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>c.value==='');if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your document preparation.';missing.forEach(c=>c.setAttribute('aria-invalid','true'));missing[0].focus();return;}
  controls.forEach(c=>c.removeAttribute('aria-invalid'));validation.textContent='';const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();result.dataset.resultType=String(g.type);const h=document.createElement('h3');h.textContent='Your Suggested Document Preparation Steps';result.append(h);block('Primary Next Step',[g.title,g.next]);block('Academic Documents',g.documents);block('CHSI/CSSD Verification',g.verification);block('Official Delivery',g.delivery);block('Application Context & Additional Considerations',g.context);const resourceTitle=document.createElement('h4');resourceTitle.textContent='Relevant Resources';result.append(resourceTitle);
  g.links.forEach(([href,text])=>{const p=document.createElement('p'),a=document.createElement('a');a.href=href;a.textContent=text;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}p.append(a);result.append(p);});
  const note=document.createElement('p');note.className='tt-small';note.textContent='This checker provides general document preparation guidance only. It does not determine your official WES requirements or guarantee document acceptance or evaluation results.';result.append(note);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Contact Global Attest';const chat=document.createElement('a');chat.href=base+'?text='+encodeURIComponent(generic);chat.target='_blank';chat.rel='noopener';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.textContent='Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('wes_document_preparation_checker_complete','checker');completed=key;}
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
  root.querySelectorAll('.wr-status-grid,.wr-problem-grid,.wes-role-grid,.wes-service-grid,.wes-service-overview>p,.wes-service-overview>.article-checklist,.wes-service-note>h3,.wes-service-note>p,.tt-quick>h2,.tt-quick>p,.tt-quick>.article-note,.tt-section>h2,.tt-section>h3,.tt-section>p,.tt-section>ul,.tt-section>ol,.tt-final>h2,.tt-final>h3,.tt-final>p,.tt-final>ul,.wes-source-note,.tt-hero>figcaption,.we-table-wrap,.tt-result>:not(.tt-actions)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--wr-reading-clearance')!==value)e.style.setProperty('--wr-reading-clearance',value);});
  const article=root.querySelector('.tt-article');if(article)root.style.setProperty('--wr-content-clearance',Math.ceil(Math.max(0,article.getBoundingClientRect().right-safe))+'px');
  document.querySelectorAll('body.wc-guide-v2-page .ga-footer :is(.ga-footer-logo,.ga-footer-review-preview)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--mr-footer-clearance')!==value)e.style.setProperty('--mr-footer-clearance',value);});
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
