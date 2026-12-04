(function(){'use strict';
function init(){
 const root=document.querySelector('main.wes-evaluation-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance preparing Chinese academic documents for a WES evaluation. Could you help me review the requirements?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/blog-wes-china-degree-evaluation.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 const catalog=[{"title": "WES Application Preparation", "meaning": "No specific document obstacle has been identified before starting an application. Choose the purpose and report before requesting documents.", "advice": ["Confirm the destination and whether you need an immigration ECA or a standard evaluation.", "Check the required report with the recipient, then start the applicable WES application."], "link": ["wes-en.html", "WES document support"]}, {"title": "WES Document Requirements Review", "meaning": "The application-specific document list and accepted senders need to be established before choosing a route.", "advice": ["Read the Required Documents tool and your current account instructions for each credential.", "Record which document is requested, who must send it and how verification or translation fits."], "link": ["china-academic-document-guides.html", "Chinese academic document guides"]}, {"title": "CHSI/CSSD Verification Review", "meaning": "The stated issue concerns academic verification or a verification report, which is separate from the WES evaluation.", "advice": ["Identify the exact CSSD/CHSI report category and its application requirements.", "Review the relevant records, identity details and requested supporting evidence before arranging delivery."], "link": ["china-degree-transcript-verification-chsi-resource-center.html", "CHSI/CSSD academic verification resources"]}, {"title": "Historical Identity & Passport Review", "meaning": "Historical passport or name information may need comparison with the identity attached to the academic records.", "advice": ["Compare the name and passport details used during study with the current identity.", "Ask the affected university or verification service which identity-linking evidence it accepts; do not assume historically correct records must be amended."], "link": ["blog-chsi-old-passport-name-mismatch.html", "Historical passport and name matching"]}, {"title": "Missing Academic Record Review", "meaning": "A CHSI search or academic-record availability problem needs category-specific review; a failed search alone does not establish a university data error.", "advice": ["Confirm whether the issue concerns a degree, qualification, student-status record or transcript.", "Check the exact query and historical identity details; contact the relevant institution only after identifying the affected service."], "link": ["blog-china-degree-not-found-on-chsi.html", "Chinese degree not found on CHSI"]}, {"title": "Missing Academic Certificate Review", "meaning": "The stated missing degree or graduation certificate needs a review of available records and applicable university procedures.", "advice": ["Identify which certificate is missing and which originals or copies remain.", "Ask the university about applicable archive or replacement-proof procedures and confirm what the intended service accepts."], "link": ["lost-chinese-university-diploma-replacement.html", "Lost diploma or degree certificate guide"]}, {"title": "University Transcript Retrieval Review", "meaning": "Obtaining a university transcript is a retrieval task, separate from verification and sending it to WES.", "advice": ["Identify the university academic office or archive responsible for historical transcripts.", "Check retrieval, format and applicant-authorization requirements before arranging collection or delivery."], "link": ["get-chinese-university-transcript-after-graduation.html", "University transcripts after graduation"]}, {"title": "Official Document Delivery Review", "meaning": "The official sender, channel or delivery status needs attention, separately from preparing a personal copy.", "advice": ["Check the required sender and accepted delivery method in the current WES instructions.", "Compare actual sending evidence, the applicable reference details and the receiving status before resubmitting."], "link": ["blog-chinese-university-wont-send-transcript-wes.html", "University document submission issues"]}, {"title": "WES Document Rejection Review", "meaning": "The specific WES rejection, additional-document request or clarification is the immediate priority.", "advice": ["Read the exact WES notice and identify the document or confirmation it asks for.", "Address that request through the specified institution or channel; do not assume sending the same file again resolves further verification."], "link": ["blog-wes-rejected-chinese-documents.html", "WES rejection and additional-document guide"]}, {"title": "Evaluation Status & Follow-up Review", "meaning": "Documents have been submitted; follow the actual WES status rather than assuming a missing personal copy means nothing was sent.", "advice": ["Review the actual document status and any outstanding WES notice.", "Check delivery or matching evidence and use the official support channel if follow-up is necessary."], "link": ["https://www.wes.org/faq/", "Official WES status and follow-up guidance"]}, {"title": "Evaluation Report & Recipient Requirements Review", "meaning": "The evaluation report, duplicate delivery or receiving organization’s requirements need review.", "advice": ["Confirm the report type, recipient and purpose for the current request.", "Review the official report or duplicate-order instructions; do not assume a report for one destination meets another recipient’s requirements."], "link": ["https://www.wes.org/evaluations/", "Official WES report types and services"]}, {"title": "Individual WES Document Assessment", "meaning": "The information needs clarification before a reliable document route can be identified.", "advice": ["Review the selected purpose, qualification, application stage and exact difficulty.", "Clarify the current request before ordering additional documents or choosing a submission method."], "link": ["china-academic-document-guides.html", "Academic document preparation guides"]}];

 function guidance(values){
  const [purpose,qualification,stage,documents,difficulty]=values;
  // Only a genuinely inconsistent current-status claim or insufficient information needs clarification.
  const conflict=stage===0&&difficulty===7;
  const insufficient=stage===8&&difficulty===10;
  let type;
  if(conflict||insufficient)type=12;
  else if(stage===6)type=9;
  else if(difficulty===8)type=11;
  else if(stage===5&&[0,4,9,10].includes(difficulty))type=10;
  else if(stage===7&&[0,9,10].includes(difficulty))type=11;
  else if(difficulty>=1&&difficulty<=7)type= difficulty+2;
  else if(stage===5)type=10;
  else if(stage===7)type=11;
  else if(stage===4)type=8;
  else if(stage===3)type=3;
  else if(stage===0&&difficulty===9)type=1;
  else if(purpose===4&&qualification===5&&difficulty===10)type=12;
  else type=2;
  const item=catalog[type-1],supplements=[],related=[item.link];
  if(conflict)supplements.push('You selected no WES application and a WES rejection or request. Please clarify whether the notice concerns an existing application, another application, or a request you are anticipating. Your selections have not been changed.');
  if(insufficient)supplements.push('Your application stage and main difficulty are both unconfirmed. Identify the current account notice or intended task before selecting a specific document route.');
  if(stage===0&&difficulty>=1&&difficulty<=6)supplements.push('This problem can be reviewed before a WES application is created. Confirm the application requirements before ordering a report or arranging a submission.');
  if(stage===6&&difficulty===2)supplements.push('For the requested additional documents, compare historical passport and name details and check which identity-linking evidence WES or the relevant institution is asking for.');
  if(stage===6&&difficulty===6)supplements.push('If the notice concerns university delivery, confirm whether WES needs a new document submission or a response to an institutional verification request. These are different tasks.');
  if(stage===6&&difficulty===4)supplements.push('If the requested certificate is unavailable, check the exact WES instruction and applicable university replacement-proof options before sending a substitute.');
  if(stage===7&&difficulty>=1&&difficulty<=7)supplements.push('A report has already been issued. Clarify whether this academic document issue relates to a later request, another credential or a separate historical-record need; do not assume the issued report is invalid.');
  if(documents>=1&&documents<=3)supplements.push('Some personal academic documents are missing or available only as copies. Identify the exact unavailable item and applicable institution requirements. This does not by itself establish that submitted records were rejected or override the current application stage.');
  if(documents===4)supplements.push('Document availability may be unrelated to the current account, report or recipient task. Confirm it only where the relevant instruction requests supporting records.');
  if(purpose===0)supplements.push('For Canadian immigration, confirm the applicable ECA and immigration-program rules. No assessment guarantees immigration eligibility, points, an invitation or approval.');
  else if(purpose===1||purpose===2)supplements.push('Confirm the required report directly with the school, employer or professional body. No particular educational equivalency or acceptance is predicted.');
  else supplements.push('Confirm the evaluation destination, recipient and purpose before choosing a report or paying fees.');
  if(qualification===4)supplements.push('Review the requirements for each qualification separately; one verified credential does not automatically satisfy requirements for all credentials.');
  if(qualification===3||qualification===5)supplements.push('Confirm the exact credential category and applicable verification service. Do not treat every diploma or qualification as an academic degree.');
  if(difficulty>=1&&difficulty<=7){const link=catalog[difficulty+1].link;if(!related.some(x=>x[0]===link[0]))related.push(link);}
  if(type===10||type===11)related.push(catalog[0].link);
  return {type,title:item.title,meaning:item.meaning,advice:item.advice,supplements,links:related};
 }
 function block(title,items){if(!items.length)return;const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>c.value==='');if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your WES route.';missing.forEach(c=>c.setAttribute('aria-invalid','true'));missing[0].focus();return;}
  controls.forEach(c=>c.removeAttribute('aria-invalid'));validation.textContent='';const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();result.dataset.resultType=String(g.type);const h=document.createElement('h3');h.textContent='Suggested Next Step: '+g.title;result.append(h);block('Why This May Be Relevant',[g.meaning]);block('What You Should Check',g.advice);block('Additional Considerations',g.supplements);
  g.links.forEach(([href,text])=>{const p=document.createElement('p'),a=document.createElement('a');a.href=href;a.textContent=text;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}p.append(a);result.append(p);});
  const note=document.createElement('p');note.className='tt-small';note.textContent='This checker provides preliminary guidance only. It does not determine document acceptance, verification eligibility, academic equivalency or evaluation outcomes. Requirements and decisions remain with WES and the relevant institutions.';result.append(note);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request a WES Document Review';const chat=document.createElement('a');chat.href=base+'?text='+encodeURIComponent(generic);chat.target='_blank';chat.rel='noopener';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.textContent='Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('wes_china_route_checker_complete','checker');completed=key;}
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
  document.querySelectorAll('body.wes-evaluation-v2-page .ga-footer :is(.ga-footer-logo,.ga-footer-review-preview)').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--mr-footer-clearance')!==value)e.style.setProperty('--mr-footer-clearance',value);});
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
