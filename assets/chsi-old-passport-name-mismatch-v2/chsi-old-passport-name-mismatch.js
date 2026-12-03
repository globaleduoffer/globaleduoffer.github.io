(function(){'use strict';
function init(){
 const root=document.querySelector('main.chsi-identity-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='Hello Global Attest, I need assistance with a CHSI academic identity-matching issue. Could you help me review my case?';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/blog-chsi-old-passport-name-mismatch.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 function guidance(v){
  const [issue,passport,record,stage,correct]=v;
  const next=[],prepare=[],limits=[];
  const passportConflict=issue===1&&(passport===0||passport===4);
  const conflict=(issue===6&&correct===0)||(issue===0&&passport===4)||passportConflict;
  let type;
  if(conflict)type='I';
  else if(correct===1||issue===6)type='G';
  else if(issue===5)type='E';
  else if(issue===4)type='D';
  else if(passport===3||issue===1)type='B';
  else if(stage===1||stage===2)type='F';
  else if(stage>=3&&stage<=5)type='H';
  else if(issue===2||issue===3)type='C';
  else if(issue===0)type='A';
  else if(stage===0&&correct===0)type='F';
  else type='I';
  const titles={A:'Historical Passport Identity Review',B:'Missing Historical Passport Evidence',C:'Name Matching Review',D:'Legal Name Change Review',E:'Nationality & Identity Continuity Review',F:'CHSI Account & Record Binding Review',G:'University Source-Data Review',H:'Verification Report & Recipient Requirements Review',I:'Individual Academic Identity Assessment'};
  const meanings={A:'A renewed or expired passport may differ from historically correct academic registration information.',B:'Available historical identity evidence needs to be identified before deciding what can be matched or verified.',C:'The difference may concern name format, spelling, spacing, transliteration or a university-registered Chinese name.',D:'A lawful name change may require evidence linking the former and current identities.',E:'Nationality change requires an individual review of historical and current identity continuity.',F:'The reported stage suggests an account, identity-verification, query or binding issue; this is not automatically a source-record error.',G:'There may be an original recording error. Only the relevant university and authorities can establish whether correction is appropriate.',H:'The affected report, delivery step or receiving organization’s requirement needs to be identified separately from the historical identity issue.',I:'The selections are uncertain or need clarification. Confirm the historical identity and exact affected stage before choosing a procedure.'};
  const advice={A:['Compare the study-period and current passport details with the university’s historical registration. Historically correct data need not automatically be changed.'],B:['Look for available old-passport copies, historical Chinese visas or residence permits, and university registration or archive information. Ask what evidence the institution accepts.'],C:['Compare the certificate name with the passport valid at the time. Distinguish normal name order or transliteration differences from an original recording error.'],D:['Prepare applicable official legal name-change evidence and confirm whether translations, notarization or authentication are required by the recipient.'],E:['Review historical and current identity evidence with the relevant institutions. Do not assume one nationality-change procedure applies to every graduate.'],F:['Check the existing account and the exact official query, identity-verification or binding instruction. Do not repeatedly create accounts before confirming the cause.'],G:['Ask the appropriate university records office to compare the original registration and archive information. Confirm whether an official correction procedure applies; correction is not guaranteed.'],H:['Identify the affected report type, its delivery status and the current recipient instructions. Use the specified submission channel; do not assume changing an account fixes delivery.'],I:['Confirm the historical identity information, affected academic document and exact query, account or report stage before requesting a correction or new account.']};
  next.push(...advice[type]);
  if(passportConflict){
   next.unshift('Your answers suggest that some of the historical passport information may be inconsistent or incomplete. Please review your selections before determining the appropriate next step.');
   if(passport===0)next.splice(1,0,'If your old passport was previously lost but has since been recovered, please select the option that best reflects your current circumstances.');
  }else if(conflict){
   limits.push(issue===6?'You selected a possible original recording error and also indicated that the historical information was correct at the time. Please review these selections before requesting a correction.':'You selected a renewed or expired passport and also indicated that old passport information is not applicable. Please confirm the current circumstances before choosing a route.');
  }
  if(correct===0)limits.push('You indicated that the historical information was correct. A difference from current identity does not by itself justify rewriting the academic record.');
  if(correct===2)next.push('Check the identity document that was valid when the academic record was created; historical accuracy remains unconfirmed.');
  if(issue===5&&type!=='E')next.push('Nationality change adds an individual identity-continuity question. Confirm the applicable requirements; no universal nationality-change outcome is assumed.');
  if(issue===4&&type!=='D')next.push('Also review lawful name-change evidence linking the historical and current names.');
  if((issue===2||issue===3)&&type!=='C')next.push('Compare name order, spelling and the university-registered Chinese name with contemporaneous identity evidence.');
  if(passport===3&&type!=='B')next.push('No old-passport information is available: ask what other historical identity or university archive evidence may be considered. Acceptance is institution-specific.');
  if(passport===0)prepare.push(passportConflict?'If the old passport is currently available, keep it for a private comparison after confirming your selections. Do not enter either passport number in this checker.':'Compare the available original old passport with the current passport privately; do not enter either number in this checker.');
  if(passport===1)prepare.push('Keep the available old-passport copy for a suitable private review. A copy is not automatically an accepted substitute.');
  if(passport===2)prepare.push('Confirm the remembered historical passport number against available university records; do not post the number publicly.');
  if(passport>=4)limits.push('Historical passport evidence is not confirmed by these selections. Ask which evidence is relevant to the specific service.');
  if((stage===1||stage===2)&&type!=='F')next.push('The account or binding stage also needs review. Verify the correct report category and consistency between the account and report identity; source-data correction and account changes are separate actions.');
  if(stage===0)next.push('For an academic record query, identify the specific record and applicable foreign-graduate query instructions. Do not generalize one service’s name or passport rules to every function.');
  if(stage>=3&&stage<=5&&type!=='H')next.push('Also check the specific report application, delivery or recipient instructions. Identity evidence does not automatically resolve an unrelated delivery requirement.');
  if(record===0)prepare.push('Compare the degree record or degree certificate separately from the qualification or graduation record.');
  if(record===1)prepare.push('Compare the qualification or graduation record separately from the degree record.');
  if(record===2)prepare.push('Review the university-issued transcript and its historical identity details.');
  if(record===3)next.push('Multiple records are affected: compare each degree, qualification and transcript record separately; matching one does not establish that all others match.');
  if(record===4||stage===6)limits.push('The affected document or problem stage is uncertain. Confirm the exact notice before arranging additional documents.');
  prepare.push('Available academic certificates, relevant redacted error messages, university correspondence and applicable identity-linking evidence may assist an individual review. Share only through an appropriate private channel.');
  limits.push('Translation, notarization and Apostille do not automatically correct university records, resolve CHSI account matching or establish WES acceptance.');
  return {type,title:titles[type],meaning:meanings[type],institution:type==='G'?'The university’s relevant academic records office; other services may need the university’s confirmation.':type==='F'?'The relevant CHSI/CSSD service; involve the university if source records require confirmation.':'The institution responsible for the affected stage, and the receiving organization where applicable.',next,prepare,limits};
 }
 function block(title,items){const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>!c.value);controls.forEach(c=>c.setAttribute('aria-invalid',String(!c.value)));if(missing.length){invalidate();validation.textContent='Please choose an option for all five questions before checking your route.';missing[0].setAttribute('aria-invalid','true');missing[0].focus();return;}
  const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();const h=document.createElement('h3');h.textContent='Suggested Next Step: '+g.title;result.append(h);result.dataset.resultType=g.type;block('Why This May Be Relevant',[g.meaning]);block('What You Should Check',g.next);block('Which Institution May Need to Be Contacted',[g.institution]);block('Possible Supporting Documents',g.prepare);block('Important Note',g.limits);
  const p=document.createElement('p');p.className='tt-small';p.textContent='This checker provides preliminary informational guidance only. It does not determine official eligibility, guarantee a record correction or confirm that a particular document will be accepted. Requirements depend on the relevant university, CHSI/CSSD service and receiving organization.';result.append(p);
  const actions=document.createElement('div');actions.className='tt-actions';const contact=document.createElement('a');contact.href='contact-en.html';contact.className='tt-button tt-primary';contact.textContent='Request an Identity Review';const chat=document.createElement('a');chat.href=base+'?text='+encodeURIComponent(generic);chat.target='_blank';chat.rel='noopener';chat.className='tt-button tt-secondary';chat.dataset.wesChat='';chat.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Chat on WhatsApp';actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('chsi_identity_checker_complete','checker');completed=key;}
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
  root.querySelectorAll('.wr-status-grid,.wr-problem-grid,.wes-role-grid,.wes-service-grid,.wes-service-overview>p,.wes-service-overview>.article-checklist,.wes-service-note>h3,.wes-service-note>p,.tt-quick>h2,.tt-quick>p,.tt-quick>.article-note,.tt-section>h2,.tt-section>h3,.tt-section>p,.tt-section>ul,.tt-section>ol,.tt-final>h2,.tt-final>h3,.tt-final>p,.tt-final>ul,.wes-source-note').forEach(e=>{const p=e.parentElement,r=p.getBoundingClientRect(),style=getComputedStyle(p);const naturalEnd=r.right-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderRightWidth)||0);const value=Math.ceil(Math.max(0,naturalEnd-safe))+'px';if(e.style.getPropertyValue('--wr-reading-clearance')!==value)e.style.setProperty('--wr-reading-clearance',value);});
  const article=root.querySelector('.tt-article');if(article)root.style.setProperty('--wr-content-clearance',Math.ceil(Math.max(0,article.getBoundingClientRect().right-safe))+'px');
  if(side&&getComputedStyle(side.parentElement).display!=='none'){
   root.style.setProperty('--wes-sidebar-clearance',Math.ceil(Math.max(0,side.getBoundingClientRect().right-safe))+'px');
   const top=24,help=side.querySelector('.tt-help'),tocBox=side.querySelector('.tt-toc'),nav=tocBox.querySelector('nav');
   root.style.setProperty('--wes-sticky-top','24px');const chrome=tocBox.getBoundingClientRect().height-nav.getBoundingClientRect().height;
   const available=f.top-gap-top-help.getBoundingClientRect().height-20-chrome;
   root.style.setProperty('--wes-toc-height',Math.max(70,Math.floor(available))+'px');
  }
 }
 measure();addEventListener('resize',measure,{passive:true});addEventListener('orientationchange',measure,{passive:true});if(document.fonts)document.fonts.ready.then(measure);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
