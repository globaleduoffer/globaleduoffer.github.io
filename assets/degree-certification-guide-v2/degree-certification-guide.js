(function(){'use strict';
function init(){
 const root=document.querySelector('main.dc-guide-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance preparing Chinese academic documents for overseas use. Could you help me review the requirements?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/degree-certification-guide-en.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 const catalog=[
 {title:'CHSI / CSSD Academic Verification Review',meaning:'The stated recipient request concerns the applicable Chinese academic verification service.',advice:['Identify the exact report: qualification, degree, student record or transcript verification.','Check the official service requirements and the recipient’s accepted report language and delivery.'],link:['china-degree-transcript-verification-chsi-resource-center.html','CHSI academic verification resources']},
 {title:'University Academic Record Verification',meaning:'The recipient has requested confirmation or records from the issuing university.',advice:['Contact the relevant academic office, archive or international student department.','Confirm the required record, applicant authorization and approved institutional response channel.'],link:['get-chinese-university-transcript-after-graduation.html','University academic record retrieval']},
 {title:'WES or International Credential Evaluation',meaning:'The stated objective is qualification comparison by a recipient-approved evaluation organization.',advice:['Confirm the appropriate evaluator and report for the recipient and intended use.','Follow the current credential-specific document, verification and official delivery instructions.'],link:['blog-wes-china-degree-evaluation.html','WES China credential evaluation guide']},
 {title:'Certified Academic Translation',meaning:'The recipient has requested a language version under its applicable translation rules.',advice:['Confirm the language, translator qualification and certification format with the recipient.','Prepare the source academic document and retain the original; translation does not verify its authenticity.'],link:['chinese-university-transcript-translation.html','Academic translation requirements']},
 {title:'Academic Document Notarization',meaning:'A specific notarial document or certified form has been requested.',advice:['Confirm whether a notarial certificate, certified copy or another form is required.','Check originals, identity and translation requirements directly with the competent notarial office.'],link:['degree-verification.html','Academic document preparation support']},
 {title:'Apostille Requirements Review',meaning:'The stated recipient request calls for an apostille on an eligible public document.',advice:['Confirm the Convention relationship, document form and competent authority.','Check whether a prior notarial document is needed and what the recipient will accept.'],link:['china-degree-apostille.html','Chinese degree apostille guidance']},
 {title:'Consular Legalization Requirements Review',meaning:'Consular authentication has been requested, but the applicable route still needs confirmation.',advice:['Check the current instructions of the competent authorities and relevant mission.','Confirm whether the apostille route instead applies to this origin, destination and public document.'],link:['apostille-guide-en.html','Document authentication routes']},
 {title:'Primary Source Verification Review',meaning:'The request concerns checking records with the original issuing institution.',advice:['Identify the actual regulator, employer or receiving authority and its designated verification service.','Check the credential category, supporting records and applicant authorization.'],link:['chinese-degree-verification-uae-dataflow.html','UAE primary source verification context']},
 {title:'Missing Academic Documents',meaning:'Unavailable documents may need retrieval or an approved alternative before the requested route can proceed.',advice:['Identify exactly what is missing and which legitimate originals, copies or records remain.','Ask the issuing university about archive or replacement-proof procedures and confirm recipient acceptance.'],link:['lost-chinese-university-diploma-replacement.html','Lost academic certificate guidance']},
 {title:'Old Passport or Name Mismatch',meaning:'Historical and current identities may need to be linked for the relevant academic record.',advice:['Compare the identity used during study with current documents and available historical evidence.','Ask the relevant institution which linking evidence it accepts; do not assume correct historical information must be rewritten.'],link:['blog-chsi-old-passport-name-mismatch.html','Old passport and name matching']},
 {title:'Academic Record Not Found',meaning:'The unavailable academic record needs category-specific investigation before drawing a conclusion.',advice:['Check the correct record type, query details, historical identity and exact service stage.','A failed search is not proof of an invalid qualification or a university data error.'],link:['blog-china-degree-not-found-on-chsi.html','Academic record not found on CHSI']},
 {title:'University Transcript or Delivery Issue',meaning:'A record retrieval, institutional response or required delivery channel is currently obstructed.',advice:['Distinguish inability to obtain the record from refusal to send it or an unanswered verification request.','Confirm the required sender and accepted channel before requesting a repeat submission.'],link:['blog-chinese-university-wont-send-transcript-wes.html','University submission and transcript issues']},
 {title:'Combined Certification Requirements',meaning:'More than one service has been requested and the order depends on the recipient’s instructions.',advice:['Obtain the itemized written requirements and identify the purpose of each service.','Confirm which services depend on earlier records, translations or notarial documents; do not order every service automatically.'],link:['china-academic-document-guides.html','Chinese academic document guides']},
 {title:'Receiving Authority Requirements Review',meaning:'There is not enough specific instruction to choose one definite certification route.',advice:['Ask the actual recipient for its written document, language and submission requirements.','Confirm the document category and purpose before paying for verification, evaluation or authentication.'],link:['china-academic-document-guides.html','Academic preparation resources']}
 ];
 function guidance(values){
  const [destination,purpose,documentType,request,situation]=values;
  const targets=[1,3,2,4,5,6,7,8,13,14];
  const target=targets[request];
  // Retain explicit requirements as the destination route, with actual blockers identified first.
  const obstacle=({1:9,2:10,3:11,4:12})[situation]||null;
  const type=obstacle||target,item=catalog[type-1];
  const advice=[...item.advice],supplements=[],links=[item.link];
  const addLink=l=>{if(!links.some(x=>x[0]===l[0]))links.push(l);};
  if(target!==type){supplements.push('Target certification route: '+catalog[target-1].title+'. Address the current document obstacle, then continue only under the recipient’s instructions.');addLink(catalog[target-1].link);}
  if(situation===5)supplements.push('Existing verification or evaluation problem: obtain the exact notice, affected document and current status. Review the specific request before repeating an application or resubmitting documents.');
  if(situation===6)supplements.push('Your current document situation is uncertain. Confirm what records and institutional instructions you actually hold before starting paid services.');
  if(request===8)supplements.push('Multiple requirements must be reviewed together. A single completed service may not satisfy the remaining requirements; the proper order is case-specific.');
  if(request===9)supplements.push('No specific certification instructions were identified. The destination alone cannot select a service; ask the recipient before committing to a route.');
  if(documentType===3){supplements.push('A student-status record describes enrollment or study status; it is not evidence that a completed degree was awarded. It may have no independent paper certificate. Ask whether this record is appropriate for the stated purpose, particularly a completed-qualification evaluation.');if(situation===1)supplements.push('Clarify which student-status evidence is unavailable. The absence of a separate paper certificate is not itself a contradiction or proof of a record problem.');}
  if(documentType===2){supplements.push('The selected document is an academic transcript. Confirm whether the recipient also needs a degree or graduation certificate and which transcript issue and delivery format it accepts.');if(request===5)addLink(['blog-china-academic-transcript-apostille.html','Academic transcript apostille guidance']);}
  if(documentType===0||documentType===1)supplements.push('Degree and graduation certificates are distinct records. Confirm which one the recipient needs; do not treat them as interchangeable.');
  if(documentType===4)supplements.push('Review each academic document separately. One verification, translation or authentication does not automatically cover all records.');
  if(documentType===5)supplements.push('Identify whether the required record is a degree, graduation certificate, transcript or student-status record. No definitive document eligibility is established here.');
  const destinations=['Canada','United States','Australia','United Kingdom','European country','UAE','Saudi Arabia','Qatar','Other country','Not sure'];
  const purposes=['immigration','further education','employment','professional licensing','academic recognition','an unconfirmed purpose'];
  supplements.push('Application context: '+destinations[destination]+'; '+purposes[purpose]+'. Confirm the responsible institution and its current written requirements.');
  if(destination===0&&purpose===0)supplements.push('For Canadian immigration, check the program and IRCC-designated organization or professional body. WES is not the only designated organization; no ECA guarantees immigration approval or professional licensing.');
  if(destination===1)supplements.push('For the United States, the school, employer or licensing body determines the required evaluator and report.');
  if(destination===2)supplements.push('For Australia, distinguish education recognition from migration skills assessment and confirm the assessing authority’s translation rules. NAATI is not automatically required in every case.');
  if(destination===3)supplements.push('For the United Kingdom, confirm whether UK ENIC comparison or a different admission, professional or immigration-related service is requested.');
  if(destination===4)supplements.push('European countries have different recognition and translation requirements. Check the actual country, competent authority and Convention relationship.');
  if(destination===5)supplements.push('For the UAE, separate document attestation from recognition and primary source verification. DataFlow applies only where the actual recipient or regulator requests it.');
  if(destination===6)supplements.push('For Saudi Arabia, check the responsible authority and whether Mosadaqa, QVP or another procedure actually applies; a country selection alone does not establish a requirement.');
  if(destination===7)supplements.push('For Qatar, confirm current ministry, mission and recipient instructions rather than applying a UAE or Saudi process.');
  if(purpose===3)supplements.push('Professional licensing may require its own assessment or verification. Document certification does not grant a license.');
  if(request===5||request===6)supplements.push('Authentication concerns eligible public documents and their origin, not academic equivalency. Confirm the route even if it differs from common destination practice.');
  const docs=['The receiving authority’s exact written instructions.','The selected academic record and any available original or legitimate copy.','Identity-linking evidence, existing notices or applicant authorization only where requested.'];
  return {type,target,obstacle,title:item.title,meaning:item.meaning,advice,supplements,documents:docs,links};
 }
 function block(title,items){if(!items.length)return;const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>c.value==='');if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your certification route.';missing.forEach(c=>c.setAttribute('aria-invalid','true'));missing[0].focus();return;}
  controls.forEach(c=>c.removeAttribute('aria-invalid'));validation.textContent='';const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();result.dataset.resultType=String(g.type);const h=document.createElement('h3');h.textContent='Suggested Next Step: '+g.title;result.append(h);result.dataset.targetType=String(g.target);result.dataset.obstacleType=String(g.obstacle||'');block('Why This Route May Apply',[g.meaning]);block('Recommended Next Steps',g.advice);block('Current Obstacles & Target Route',g.supplements);block('Documents to Prepare',g.documents);block('Important Limitations',['This is preliminary guidance, not an eligibility, equivalency or acceptance decision. The recipient and competent authorities determine the actual route, records and submission method.']);const resourceTitle=document.createElement('h4');resourceTitle.textContent='Relevant Resources';result.append(resourceTitle);
  g.links.forEach(([href,text])=>{const p=document.createElement('p'),a=document.createElement('a');a.href=href;a.textContent=text;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}p.append(a);result.append(p);});
  const note=document.createElement('p');note.className='tt-small';note.textContent='This checker provides preliminary guidance only. It does not determine document acceptance, verification eligibility, academic equivalency or evaluation outcomes. Requirements and decisions remain with the relevant authorities and receiving institutions.';result.append(note);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request a Degree Document Review';const chat=document.createElement('a');chat.href=base+'?text='+encodeURIComponent(generic);chat.target='_blank';chat.rel='noopener';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.textContent='Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('degree_certification_checker_complete','checker');completed=key;}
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
  root.querySelectorAll('.wr-status-grid,.wr-problem-grid,.wes-role-grid,.wes-service-grid,.wes-service-overview>p,.wes-service-overview>.article-checklist,.wes-service-note>h3,.wes-service-note>p,.tt-quick>h2,.tt-quick>p,.tt-quick>.article-note,.tt-section>h2,.tt-section>h3,.tt-section>p,.tt-section>ul,.tt-section>ol,.tt-final>h2,.tt-final>h3,.tt-final>p,.tt-final>ul,.wes-source-note,.tt-hero>figcaption,.we-table-wrap,.tt-result>:has(a[href]):not(.tt-actions)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--wr-reading-clearance')!==value)e.style.setProperty('--wr-reading-clearance',value);});
  const article=root.querySelector('.tt-article');if(article)root.style.setProperty('--wr-content-clearance',Math.ceil(Math.max(0,article.getBoundingClientRect().right-safe))+'px');
  document.querySelectorAll('body.dc-guide-v2-page .ga-footer :is(.ga-footer-logo,.ga-footer-review-preview)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--mr-footer-clearance')!==value)e.style.setProperty('--mr-footer-clearance',value);});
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
