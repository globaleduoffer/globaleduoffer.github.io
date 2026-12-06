(function(){'use strict';
 function start(){
  const root=document.querySelector('main.lost-diploma-page');if(!root||root.dataset.ttInitialized)return;root.dataset.ttInitialized='true';
  const form=root.querySelector('#ot-checker-form'),result=root.querySelector('[data-tt-result]'),validation=root.querySelector('#ot-validation');
  const names=['document','location','copy','use'],controls=names.map(n=>form.querySelector('#ot-'+n));
  const labels=['Missing document','Current location','Copy of original available','Intended use'];
  const disclaimer='This checker provides general guidance only. Document availability, identity verification, application procedures and acceptance remain subject to the relevant university and receiving organization.';
  let lastCompletionKey=null;
  function state(){return Object.fromEntries(names.map((n,i)=>[n,controls[i].value]));}
  function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';controls.forEach(c=>c.removeAttribute('aria-invalid'));}
  function validate(){const missing=controls.filter(c=>!c.value);controls.forEach(c=>c.setAttribute('aria-invalid',String(!c.value)));validation.textContent=missing.length?'Please choose an option for all four questions before checking or discussing your recovery route.':'';if(missing.length){result.hidden=true;result.replaceChildren();missing[0].focus();return false;}return true;}
  function guidance(v){
   const next=[],notes=[],documents=[],matching=[],recipient=[];
   const routes={graduation:'Ask the awarding university about its corresponding official graduation-proof procedure. Do not assume it will issue an identical original graduation certificate.',degree:'Ask the degree-awarding institution about its separate degree-proof procedure. A graduation proof does not automatically replace degree evidence.',both:'Identify both the graduation qualification and degree records. Ask whether two separate official proof documents and different responsible offices are involved.',transcript:'Start with the university or archive transcript-issuance route. A transcript is a different record from a graduation certificate, degree certificate or CHSI/CSSD report.',unsure:'First identify which original document the receiving organization requires: graduation evidence, degree evidence, transcript or a verification report. Avoid ordering an unspecified replacement diploma.'};
   const route=routes[v.document];
   next.push(v.location==='china'?'Contact the responsible university office about current application, identity-verification and permitted collection procedures in China. Do not assume an in-person visit is always required.':'Ask what can be handled remotely and whether an authorized representative or overseas delivery is permitted for your document. Not every university accepts the same arrangements.');
   if(v.copy==='yes')documents.push('Keep the original-document copy available for a private university enquiry, if requested. It may help locate the historical record but does not itself become an official replacement.');
   else if(v.copy==='no')documents.push('Explain that no original-document copy is available. Ask what alternative study and identity evidence can support a record search; absence of a copy does not establish either eligibility or impossibility.');
   else documents.push('Check which surviving academic documents or scans you have and ask the university what evidence it can accept before sending files.');
   matching.push('Compare current identity information with the historical university record. Where names or passports differ, ask what lawful supporting evidence the university requires. Do not enter passport numbers, certificate numbers or personal records in this tool.');
   next.push('Confirm the awarding institution, record-holding office, current application form and any authorization requirements. Archive availability and identity verification must be checked individually.');
   if(v.document==='both')next.push('Confirm separately which graduation proof and degree proof the recipient requires. Do not assume one document covers both.');
   if(v.document==='transcript')next.push('Ask about the available transcript or archive-certified record, language, sealing and accepted delivery format. Translation and verification are separate downstream steps.');
   const purposes={immigration:'Ask the immigration authority for its written source-document, translation, verification and delivery requirements for your application.',employment:'Confirm the employer’s requested qualification or degree evidence and whether it accepts the proposed official proof with supporting verification.',study:'Obtain the admitting institution’s instructions for proof documents, transcripts, translations and permitted delivery sources.',licensing:'Ask the professional regulator which source records, verification and document formats it requires. Document recovery does not itself grant licensing approval.',evaluation:'Follow the chosen evaluator’s current instructions. For WES, consult the Required Documents requirements in your own account and the applicable CSSD delivery route; no report guarantees acceptance.',other:'Identify the final recipient and obtain written document requirements before deciding which proof, translation or authentication steps apply.'};recipient.push(purposes[v.use]);
   notes.push('Graduation certificates, degree certificates, their corresponding university-issued proof documents, academic transcripts and CHSI/CSSD reports serve different purposes and are not universally interchangeable.');
   notes.push('Confirm any translation, notarization, Apostille or consular legalization requirements separately. Do not assume every service is mandatory or that a recovered document guarantees overseas acceptance.');
   return {route,next,notes,documents,matching,recipient};
  }
  function track(name,params){if(typeof window.trackGAEvent==='function')window.trackGAEvent(name,params);else if(typeof window.gtag==='function')window.gtag('event',name,params);}
  function render(){const v=state(),g=guidance(v);result.replaceChildren();const h=document.createElement('h3');h.textContent='Suggested Starting Route';const p=document.createElement('p');p.textContent=g.route;result.append(h,p);for(const [heading,items]of [['Documents to Prepare',g.documents],['Potential Record-Matching Issues',g.matching],['Recommended Next Steps',g.next],['Receiving Organization Requirements',g.recipient],['Important Notes',g.notes]]){const title=document.createElement('h4');title.textContent=heading;const ul=document.createElement('ul');for(const text of items){const li=document.createElement('li');li.textContent=text;ul.append(li);}result.append(title,ul);}const fine=document.createElement('p');fine.className='tt-small';fine.textContent=disclaimer;const actions=document.createElement('div');actions.className='tt-actions';const review=document.createElement('a');review.href='contact-en.html';review.className='tt-button tt-primary';review.textContent='Request a Document Review';const chat=document.createElement('button');chat.type='button';chat.className='tt-button tt-secondary';chat.setAttribute('data-tt-chat','');const icon=document.createElement('i');icon.className='fa-brands fa-whatsapp';icon.setAttribute('aria-hidden','true');chat.append(icon,document.createTextNode(' Chat on WhatsApp'));actions.append(review,chat);result.append(fine,actions);result.hidden=false;const key=names.map(n=>v[n]).join('|');if(key!==lastCompletionKey){track('lost_diploma_checker_complete',{event_category:'engagement',event_label:'lost_diploma_checker'});lastCompletionKey=key;}}
  form.addEventListener('submit',e=>{e.preventDefault();if(validate())render();});form.addEventListener('change',invalidate);root.querySelector('[data-tt-reset]').addEventListener('click',()=>{form.reset();invalidate();lastCompletionKey=null;});
  function message(){return 'Hello Global Attest, I would like assistance recovering a lost Chinese graduation or degree certificate.\n\n'+labels.map((label,i)=>label+':\n'+controls[i].selectedOptions[0].textContent).join('\n\n')+'\n\nCould you please advise on the possible university-issued proof or academic-record route?\n\nThank you.';}
  const handledWhatsAppEvents=new WeakSet();
  function onWhatsApp(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handledWhatsAppEvents.has(e))return;const target=e.target instanceof Element?e.target:null;if(!target)return;const tool=target.closest('[data-tt-chat]'),link=target.closest('a[href]');let url;
   if(tool&&root.contains(tool)){e.preventDefault();e.stopImmediatePropagation();if(result.hidden||!validate())return;url='https://wa.me/8617620130150?text='+encodeURIComponent(message());}
   else if(link){try{const u=new URL(link.href,location.href);if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')url='https://wa.me/8617620130150';}catch(_){}}
   if(!url)return;handledWhatsAppEvents.add(e);e.stopImmediatePropagation();const placement=tool?'checker':link.closest('.navbar')?'header':link.closest('footer')?'footer':link.closest('.wa-float')?'floating':link.closest('.tt-help')?'sidebar':'cta';track('whatsapp_click',{event_category:'engagement',event_label:'lost_diploma_'+placement+'_whatsapp',link_url:'https://wa.me/8617620130150'});if(tool)window.open(url,'_blank','noopener');
  }
  document.addEventListener('click',onWhatsApp,true);document.addEventListener('auxclick',onWhatsApp,true);
  function onContact(e){if(e.type==='auxclick'&&e.button!==1)return;const target=e.target instanceof Element?e.target:null,a=target&&target.closest('a[href]');if(!a)return;let u;try{u=new URL(a.href,location.href);}catch(_){return;}if(u.origin!==location.origin||u.pathname!=='/contact-en.html')return;const placement=a.closest('.navbar')?'header':a.closest('footer')?'footer':a.closest('.tt-help')?'sidebar':a.closest('.tt-result')?'checker':'cta';track('contact_click',{event_category:'engagement',event_label:'lost_diploma_'+placement+'_contact',link_url:'/contact-en.html'});}
  document.addEventListener('click',onContact,true);document.addEventListener('auxclick',onContact,true);
  root.querySelectorAll('.tt-faq-item,.tt-mobile-toc').forEach(d=>{const s=d.querySelector('summary');d.addEventListener('toggle',()=>s.setAttribute('aria-expanded',String(d.open)));});
  const toc=[...root.querySelectorAll('nav[aria-label="On this page"] a')],headings=[...root.querySelectorAll('.tt-article section>h2[id],.tt-article .tt-final>h2[id]')];const tocGroups={"quick-answer":"quick-answer","can-a-chinese-university-replace-a-lost-diploma":"can-a-chinese-university-replace-a-lost-diploma","graduation-certificate-vs-degree-certificate-they-are-not-the-same":"can-a-chinese-university-replace-a-lost-diploma","what-is-a-chinese-graduation-certificate-proof":"can-a-chinese-university-replace-a-lost-diploma","what-if-my-chinese-degree-certificate-is-lost":"can-a-chinese-university-replace-a-lost-diploma","i-m-overseas-and-don-t-know-which-university-office-to-contact":"i-m-overseas-and-don-t-know-which-university-office-to-contact","what-documents-might-the-university-ask-for":"what-documents-might-the-university-ask-for","lost-or-renewed-your-old-passport-after-studying-in-china":"what-documents-might-the-university-ask-for","what-if-i-forgot-my-student-number":"what-documents-might-the-university-ask-for","can-i-apply-from-outside-china":"can-i-apply-from-outside-china","can-someone-in-china-apply-for-me":"can-i-apply-from-outside-china","do-i-need-to-publish-a-newspaper-loss-notice":"can-i-apply-from-outside-china","what-if-i-graduated-many-years-ago":"what-if-i-graduated-many-years-ago","what-if-my-university-changed-its-name-merged-or-closed":"what-if-i-graduated-many-years-ago","will-the-replacement-proof-appear-on-chsi":"will-the-replacement-proof-appear-on-chsi","lost-diploma-and-chsi-cssd-verification":"will-the-replacement-proof-appear-on-chsi","can-i-use-a-graduation-proof-for-wes":"can-i-use-a-graduation-proof-for-wes","what-if-my-transcript-is-also-lost":"can-i-use-a-graduation-proof-for-wes","can-the-replacement-document-be-notarized-or-apostilled":"can-i-use-a-graduation-proof-for-wes","step-by-step-recovering-lost-chinese-academic-documents-from-overseas":"step-by-step-recovering-lost-chinese-academic-documents-from-overseas","how-global-attest-can-help":"step-by-step-recovering-lost-chinese-academic-documents-from-overseas","ot-checker-heading":"ot-checker-heading","frequently-asked-questions":"frequently-asked-questions","timing-costs":"timing-costs","common-mistakes":"timing-costs","related-resources":"related-resources","cta-heading":"cta-heading"};function mark(id){id=tocGroups[id]||id;toc.forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}let scheduled=false;function highlight(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let active=headings[0];headings.forEach(h=>{if(h.getBoundingClientRect().top<=110)active=h;});if(active)mark(active.id);});}addEventListener('scroll',highlight,{passive:true});highlight();toc.forEach(a=>a.addEventListener('click',e=>{const h=document.getElementById(a.hash.slice(1));if(!h)return;e.preventDefault();const mobile=a.closest('.tt-mobile-toc');if(mobile)mobile.open=false;window.scrollTo({top:h.getBoundingClientRect().top+scrollY-100,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',a.hash);mark(h.id);}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* V2.2 presentation measurements only; the checker and event handlers above are unchanged. */
(function(){'use strict';
 function init(){
  const root=document.querySelector('main.lost-diploma-page'),floating=document.querySelector('body>a.wa-float');
  if(!root||!floating||root.dataset.ldClearanceReady)return;
  root.dataset.ldClearanceReady='true';
  let frame=0;
  function update(){
   frame=0;
   const link=floating.getBoundingClientRect();if(!link.width||!link.height)return;
   const gap=12,safeRight=link.left-gap;
   const controls=[...root.querySelectorAll('#ot-checker-form .tt-fields,#ot-checker-form .tt-actions,.tt-final .tt-actions')];
   const end=Math.max(0,...controls.map(e=>e.getBoundingClientRect().right-safeRight));
   root.style.setProperty('--ld-controls-clearance',Math.ceil(end)+'px');
   const block=Math.ceil(window.innerHeight-link.top+gap);
   root.style.setProperty('--ld-block-clearance',block+'px');
   const side=root.querySelector('.tt-sticky');
   if(!side||!side.getBoundingClientRect().width)return;
   root.style.setProperty('--ld-sidebar-clearance',Math.ceil(Math.max(0,side.getBoundingClientRect().right-safeRight))+'px');
   // The sidebar grid track stays unchanged; only its own contents reserve the hit area.
   const toc=side.querySelector('.tt-toc'),nav=toc&&toc.querySelector('nav'),help=side.querySelector('.tt-help');
   if(!nav||!help)return;
   const chrome=toc.getBoundingClientRect().height-nav.getBoundingClientRect().height;
   const top=parseFloat(getComputedStyle(side).top)||24;
   const spacing=parseFloat(getComputedStyle(side).rowGap)||20;
   root.style.setProperty('--ld-toc-limit',Math.max(80,Math.floor(window.innerHeight-top-block-help.getBoundingClientRect().height-spacing-chrome))+'px');
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  update();window.addEventListener('resize',schedule,{passive:true});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
