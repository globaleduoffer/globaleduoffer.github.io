(function(){'use strict';
 function start(){
  const root=document.querySelector('.chsi-extension-v2');if(!root||root.dataset.chsiInitialized)return;root.dataset.chsiInitialized='true';
  const form=root.querySelector('#chsi-checker-form'),result=root.querySelector('[data-chsi-result]'),validation=root.querySelector('#chsi-checker-validation');
  const names=['type','status','account','use','identity'];const controls=names.map(n=>form.querySelector('#chsi-'+n));
  const labels=['Report type','Report status','CHSI account access','Intended use','Identity information status'];
  function state(){return Object.fromEntries(names.map((n,i)=>[n,controls[i].value]));}
  function selectedLabels(){return controls.map(s=>s.selectedOptions[0]?s.selectedOptions[0].textContent:'Not selected');}
  function validate(){const missing=controls.filter(e=>!e.value);controls.forEach(e=>e.setAttribute('aria-invalid',String(!e.value)));validation.textContent=missing.length?'Please choose an option for all five questions before checking or sharing your report situation.':'';if(missing.length){result.hidden=true;result.replaceChildren();missing[0].focus();return false;}return true;}
  function guidance(v){
   const online=['online_student','online_qualification','online_degree'].includes(v.type),formal=['formal_qualification','formal_degree','transcript'].includes(v.type);
   let next;const check=[],important=['This is preliminary preparation guidance, not an official CHSI decision or a guarantee of extension, delivery or overseas acceptance.'];
   if(v.account==='phone')next='Check the current official account-recovery and registered-mobile-number update process before attempting to change the report.';
   else if(v.account==='forgotten')next='Start with official login recovery and identity verification for the account containing the report.';
   else if(v.account==='no')next='Resolve access to the relevant CHSI account through official support before attempting an account-based extension.';
   else if(v.account==='unsure')next='Confirm whether you can access the CHSI account that holds this report.';
   else if(v.type==='other'||v.type==='unsure'||v.status==='unverifiable')next='Identify the exact issuing service, report title and verification method before deciding whether extension or a new application is appropriate.';
   else if(v.status==='valid')next='Confirm the remaining verification period and the receiving organization’s requirements. Do not order a new report solely because the current report will eventually expire.';
   else if(formal)next='Check the report-specific CHSI/CSSD service and support instructions. Do not assume this report uses the online extension button; a different procedure or a new application may be required.';
   else if(v.status==='soon')next='Check whether the remaining verification period will cover submission and review. For a supported online report, review the extension options actually offered in your account.';
   else if(online&&v.status==='expired')next='In the account containing this issued online report, check whether the extension function is currently offered for this report and review the displayed options.';
   else next='Check the report’s displayed verification status and the issuing service before choosing a next step.';
   if(online)check.push('Confirm that the printed title matches one of the three online verification report types named in the original guide. Use only the options displayed by the official service.');
   if(formal)check.push(v.type==='transcript'?'Use the transcript-specific service. No identical online-report extension route is assumed for an academic transcript verification report.':'Distinguish formal verification from the similarly named online verification report; the extension route is not assumed to be the same.');
   if(v.type==='other'||v.type==='unsure')check.push('Confirm the report source and exact printed title; “CHSI report” alone does not identify the applicable service.');
   if(v.status==='expired')check.push('Check whether online access has expired separately from the underlying academic award and the recipient’s own recency rule.');
   if(v.status==='soon'||v.status==='valid')check.push('Ask the recipient how long online verification must remain accessible during its review and any follow-up.');
   if(v.status==='unverifiable')check.push('Check the official verification code, QR result or URL and seek report-specific support; inability to verify is not proof that extension is available.');
   if(v.status==='unsure')check.push('Read the current report and its official service status instead of inferring expiry from the age of a saved PDF.');
   if(v.account!=='yes')check.push('Resolve account ownership and identity-support questions through the official platform. Do not share passwords or SMS verification codes.');
   if(v.account==='phone')important.push('A mobile-number change is subject to the official recovery and identity process; a direct replacement is not guaranteed.');
   if(v.identity==='renewed')check.push('Compare the current passport details with the study-period identity recorded by CHSI and the university; confirm any official matching or correction process.');
   if(v.identity==='missing')check.push('Identify what historical identity evidence remains available and ask the official service what it accepts; do not assume an old passport can always be replaced by a scan or another document.');
   if(v.identity==='changed')check.push('Confirm the name or identity discrepancy and the official correction or supporting-evidence procedure before reapplying.');
   if(v.identity==='unsure')check.push('Compare the report’s identity information with the academic record before attempting a correction.');
   if(v.identity==='match')check.push('Re-check identity details in the refreshed output before submitting it.');
   if(v.use==='wes')important.push('Follow the Required Documents and delivery instructions in your current WES account. A downloaded or extended PDF does not automatically replace official CSSD electronic delivery.');
   else check.push('Confirm the report type, language, recency and permitted sender with the receiving organization for your intended use.');
   important.push('Use current official options for any period or charge. No universal free extension, fixed validity period or automatic acceptance is promised.');
   return {next,check,important};
  }
  function addList(title,items){const h=document.createElement('h3');h.textContent=title;result.append(h);const list=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});result.append(list);}
  function render(){if(!validate())return;const g=guidance(state());result.replaceChildren();const h=document.createElement('h3');h.textContent='Recommended Next Step';h.tabIndex=-1;const p=document.createElement('p');p.textContent=g.next;result.append(h,p);addList('What You May Need to Check',g.check);addList('Important Considerations',g.important);result.hidden=false;h.focus({preventScroll:true});}
  form.addEventListener('submit',e=>{e.preventDefault();render();});
  form.addEventListener('change',()=>{result.hidden=true;result.replaceChildren();validation.textContent='';controls.forEach(e=>e.removeAttribute('aria-invalid'));});
  root.querySelector('[data-chsi-reset]').addEventListener('click',()=>{form.reset();result.replaceChildren();result.hidden=true;validation.textContent='';controls.forEach(e=>e.removeAttribute('aria-invalid'));});
  function message(){const values=selectedLabels();return 'Hello Global Attest, I would like assistance with my CHSI verification report.\n\n'+labels.map((label,i)=>label+': '+values[i]).join('\n')+'\n\nCould you please advise on the possible next steps?';}
  // Keep selections out of hrefs and analytics. Only an explicit tool-button click constructs the WhatsApp message.
  let lastWhatsApp=-Infinity;
  function onWhatsApp(e){if(e.type==='auxclick'&&e.button!==1)return;const target=e.target instanceof Element?e.target:null;if(!target)return;const tool=target.closest('[data-chsi-chat]'),link=target.closest('a[href]');let url;
   if(tool&&root.contains(tool)){e.preventDefault();e.stopImmediatePropagation();if(!validate())return;url='https://wa.me/8617620130150?text='+encodeURIComponent(message());}
   else if(link){try{const u=new URL(link.href,location.href);if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')url=link.href;}catch(_){}}
   if(!url)return;e.preventDefault();e.stopImmediatePropagation();const now=Date.now();if(now-lastWhatsApp<800)return;lastWhatsApp=now;
   const label=tool?'chsi_checker_whatsapp':link.closest('.navbar')?'chsi_nav_whatsapp':link.closest('footer')?'chsi_footer_whatsapp':link.closest('.wa-float')?'chsi_floating_whatsapp':'chsi_content_whatsapp';
   const params={event_category:'engagement',event_label:label,link_url:'https://wa.me/8617620130150'};
   if(typeof window.trackGAEvent==='function')window.trackGAEvent('whatsapp_click',params);else if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',params);
   window.open(url,'_blank','noopener');
  }
  document.addEventListener('click',onWhatsApp,true);document.addEventListener('auxclick',onWhatsApp,true);
  root.querySelectorAll('.chsi-faq-item').forEach(d=>{const summary=d.querySelector('summary');summary.setAttribute('aria-expanded',String(d.open));d.addEventListener('toggle',()=>summary.setAttribute('aria-expanded',String(d.open)));});
  const toc=Array.from(root.querySelectorAll('nav[aria-label="On this page"] a')),headings=Array.from(root.querySelectorAll('.chsi-article h2[id]'));
  function mark(id){toc.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
  let scheduled=false;function highlight(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;let active=headings[0];headings.forEach(h=>{if(h.getBoundingClientRect().top<=150)active=h;});if(active)mark(active.id);});}
  addEventListener('scroll',highlight,{passive:true});highlight();toc.forEach(a=>a.addEventListener('click',e=>{const heading=document.getElementById(a.hash.slice(1));if(!heading)return;e.preventDefault();window.scrollTo({top:heading.getBoundingClientRect().top+scrollY-100,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',a.hash);mark(heading.id);}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
