(function(){'use strict';
function init(){
 const root=document.querySelector('main.wes-zh-guide');if(!root||root.dataset.ready)return;root.dataset.ready='true';const form=document.getElementById('wes-form'),controls=[...form.querySelectorAll('select')],result=document.getElementById('wes-result'),validation=document.getElementById('wes-validation');const base='https://wa.me/8617620130150';
 const catalog=[
 {title:"一般材料准备",next:"将现有学术记录与当前WES个人材料清单逐项比较。",link:["china-academic-document-guides.html","学术文件准备指南（英文）"]},
 {title:"加拿大移民ECA材料核对",next:"确认使用移民ECA申请，并逐项检查各段中国学历的材料说明。",link:["blog-wes-china-degree-evaluation-zh.html","中国学历WES评估专题"]},
 {title:"美国用途材料核对",next:"向美国接收机构确认报告要求，按适用的WES说明准备材料。",link:["blog-wes-china-degree-evaluation-zh.html","中国学历与WES评估"]},
 {title:"缺少学位证或毕业证",next:"先确定被要求的证书是否缺失，再了解大学档案获取或合法补充证明的方式。",link:["lost-chinese-university-diploma-replacement.html","毕业证遗失及证明材料（英文）"]},
 {title:"缺少大学成绩单",next:"核对当前WES要求是否需要成绩单，以及由学校哪个部门出具。",link:["get-chinese-university-transcript-after-graduation.html","毕业后获取大学成绩单（英文）"]},
 {title:"多份学术材料缺失",next:"先列明无法取得的文件，核对实际要求，再安排学校档案获取。",link:["lost-chinese-university-diploma-replacement.html","缺失学术证书准备（英文）"]},
 {title:"学信网／CSSD验证尚未开始",next:"先确定WES要求的报告类别，再开始适用的验证服务。",link:["china-degree-transcript-verification-chsi-resource-center-zh.html","学信网验证报告资源"]},
 {title:"学信网／CSSD验证处理中",next:"查看所申请服务、待补证据及验证机构的具体要求。",link:["china-degree-transcript-verification-chsi-resource-center-zh.html","学术验证资源"]},
 {title:"验证报告已过期",next:"先核对报告服务、当前有效状态及WES要求，再考虑延长或重新申请。",link:["chsi-verification-report-expired-extension.html","学信网报告有效期与延长（英文）"]},
 {title:"学历或学位记录无法查询",next:"检查记录类别、查询条件、历史身份，以及在哪个办理阶段查不到记录。",link:["blog-china-degree-not-found-on-chsi.html","学信网查不到学历或学位（英文）"]},
 {title:"姓名或护照信息不一致",next:"比较历史与当前合法身份材料，并向受影响机构确认可接受的关联证据。",link:["blog-chsi-old-passport-name-mismatch.html","旧护照与姓名匹配（英文）"]},
 {title:"等待大学递送材料",next:"确认学校需要开具记录、发送材料，还是回复进一步核验。",link:["blog-chinese-university-wont-send-transcript-wes.html","大学材料递送问题（英文）"]},
 {title:"已递送：核对接收与接受状态",next:"先检查递送凭据、WES材料状态及待处理要求，再决定是否需要重新发送。",link:["blog-wes-rejected-chinese-documents.html","WES材料状态与补充要求（英文）"]},
 {title:"WES要求补充材料",next:"优先阅读具体通知，确认要求的文件、发送者或机构核验，而不是重新套用通用清单。",link:["blog-wes-rejected-chinese-documents.html","WES补件及拒件指引（英文）"]},
 {title:"多段学历材料核对",next:"逐段检查学历，明确每段需要的材料、验证报告和递送方式。",link:["blog-wes-china-degree-evaluation-zh.html","不同学历的评估要求"]},
 {title:"未完成或在读学历核对",next:"先向WES及接收方确认是否适用、可考虑哪些学习记录。",link:["blog-wes-china-degree-evaluation-zh.html","学历与评估适用范围"]},
 {title:"等待CSSD／学信网递送",next:"区分报告完成与官方发送，核对适用的CSSD–WES递送状态。",link:["china-degree-transcript-verification-chsi-resource-center-zh.html","学术报告递送资源"]},
 {title:"信息或阶段需要进一步确认",next:"先确认实际验证和递送阶段，再决定优先处理哪项准备工作。",link:["china-academic-document-guides.html","学术文件指引（英文）"]}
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
  if(documents===0)docs.push("您表示材料基本齐全。仍须核对被要求的具体文件、完整性、语言及发送方；持有材料不代表已经完成准备。");
  else if(documents===1){docs.push("目前只有学位证。先检查是否要求毕业证或成绩单，再安排获取其他材料。");add(catalog[4].link)}
  else if(documents===2){docs.push("目前只有毕业证。它不自动等同于学位证；请核对成绩单及学位材料要求。");add(catalog[4].link)}
  else if(documents===3){docs.push("目前只有成绩单。核对是否要求学位证或毕业证，以及可取得哪些合法证明。");add(catalog[3].link)}
  else if(documents===4||documents===5){docs.push(documents===5?"目前没有个人学术材料。可检查学校档案及既有验证报告；这不意味着此前验证必然不可能完成。":"部分材料无法取得。先明确缺少的具体文件，再与当前要求逐项比较。");add(catalog[5].link)}
  else docs.push("材料情况尚不明确。先列清实际持有的记录，不直接认定某项材料缺失。");
  const verificationNotes=[
   "验证尚未开始。先检查WES是否要求特定的CSSD／学信网报告，再核对相应申请要求。",
   "您表示验证已完成。请核对报告类别、范围、语言及适用有效状态；报告本身不代表已官方发送、被WES收到或接受。",
   "您表示报告已过期。先查当前有效状态及服务规则；延长有效期不保证自动满足WES验证或递送要求。",
   "记录无法查询。检查类别、查询条件及历史身份。一次查询无结果，不足以证明学历无效或学校源数据错误；也不能假定重新递送报告就解决记录问题。",
   "存在历史身份或护照信息差异。请比较合法证据并确认机构接受的关联方式，不自动修改历史上正确的记录。",
   "验证正在处理中。请查看当前阶段和待补证据，不将其描述为已经完成。",
   "是否需要验证尚不明确。请核对针对本人学历的WES说明，不直接认定免验证，也不一概要求申请报告。"
  ];verify.push(verificationNotes[verification]);const vm={0:7,2:9,3:10,4:11,5:8};if(vm[verification])add(catalog[vm[verification]-1].link);
  const deliveryNotes=[
   "递送尚未开始。先确定要求的发送方及接受渠道，再传送文件。",
   "正在等待大学。请确认负责部门、文件及是否需要学校回复进一步核验。",
   "正在等待CSSD／学信网。请分清等待的是报告处理、翻译还是实际发送。",
   "材料已经递送。保留这一状态，同时核对已发内容、渠道及WES接收／接受情况；不要自动重复发送。",
   "WES要求补充材料。以这份具体通知为当前优先事项，确认项目及指定发送方，不简单从头准备。",
   "递送状态尚不确定。先核对实际发送凭据与WES状态，不直接假设已收到或未收到。"
  ];send.push(deliveryNotes[delivery]);if(delivery===1)add(catalog[11].link);if(delivery===3||delivery===4)add(catalog[13].link);
  if(unclear)context.push("所选阶段需要进一步确认：验证尚未开始，但正在等待CSSD／学信网递送。请检查是否涉及早期报告、另一段学历或处理中申请；工具没有修改您的选择。");
  if(documents===5&&verification===1)context.push("没有个人纸质材料而早期验证已完成，并不必然矛盾。请找出既有报告，并核对当前申请真正要求的内容。");
  if(delivery===3&&[2,3,4,5].includes(verification))context.push("两项情况应同时保留：材料已发送，但仍有验证或身份问题。请明确受影响的是哪份记录、报告或后续通知，不否定其中任何一项。");
  if(delivery===4&&verification!==6)context.push("先处理WES的具体补件要求，同时检查所选验证状态。进一步机构核验，不一定可以通过重新递送成绩单解决。");
  if(qualification===4)context.push("涉及多段学历时，每段的材料清单、验证状态及发送者可能不同。不要把一份报告视为覆盖全部学历。");
  if(qualification===5)context.push("这些学习经历尚未完成或仍在进行。请向WES及接收方确认适用性和记录要求，不套用已获学位清单，也不承诺学籍记录会被评为已获学位。");
  if(qualification===1)context.push("硕士学历请核对是否确实要求前置学历，不自动安排本科验证。");
  if(qualification===2)context.push("博士学历请按个人账户清单办理，不假定所有人都适用相同的成绩单要求。");
  if(qualification===3||qualification===6)context.push("先确认具体学历及证书类别，不同专科或其他文凭类型不一定采用相同验证流程。");
  if(purpose===0)context.push("加拿大移民ECA请使用相应申请和说明，不以其他报告用途替代，也不据此保证移民获批。");
  else if(purpose===1)context.push("加拿大留学或就业请核对接收机构要求，不自动照搬移民ECA的材料路径。");
  else if(purpose===2)context.push("美国用途请向学校、雇主或执业机构确认报告，并按其适用的WES材料说明准备。");
  else context.push("先明确目的地与评估用途，再支付报告费用或选择材料路径。");
  return{type,title:catalog[type-1].title,next:catalog[type-1].next,documents:docs,verification:verify,delivery:send,context,links};
 }
 function block(title,items){if(!items.length)return;const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');for(const text of items){const li=document.createElement('li');li.textContent=text;ul.append(li)}result.append(h,ul)}
 function invalidate(){result.hidden=true;result.replaceChildren();delete result.dataset.resultType;validation.textContent='';controls.forEach(c=>c.removeAttribute('aria-invalid'));schedule()}
 form.addEventListener('change',invalidate);form.addEventListener('reset',invalidate);
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>c.value==='');if(missing.length){invalidate();validation.textContent='请回答全部五个问题，再查看准备建议。';missing.forEach(c=>c.setAttribute('aria-invalid','true'));missing[0].focus();return}
  validation.textContent='';controls.forEach(c=>c.removeAttribute('aria-invalid'));const g=guidance(controls.map(c=>Number(c.value)));result.replaceChildren();result.dataset.resultType=String(g.type);const h=document.createElement('h3');h.textContent=g.title;result.append(h);block('当前优先事项',[g.next]);block('学历材料准备',g.documents);block('学信网／CSSD验证',g.verification);block('官方递送',g.delivery);block('同时需要注意',g.context);const r=document.createElement('h4');r.textContent='相关专题资源';result.append(r);for(const[href,text]of g.links){const p=document.createElement('p'),a=document.createElement('a');a.href=href;a.textContent=text;p.append(a);result.append(p)}
  const actions=document.createElement('div');actions.className='zh-actions';for(const[label,href,kind]of[['微信咨询','contact-zh.html','wechat'],['WhatsApp咨询',base,'whatsapp'],['联系表单','contact-zh.html','contact']]){const a=document.createElement('a');a.className='zh-button '+(kind==='wechat'?'zh-primary':'zh-secondary');a.textContent=label;a.href=href;a.dataset.consult=kind;if(kind==='whatsapp'){a.target='_blank';a.rel='noopener'}actions.append(a)}result.append(actions);const note=document.createElement('p');note.className='zh-small';note.textContent='一般准备建议，不代表WES官方审核结论或结果保证。微信入口前往现有中文联系页，可复制页面显示的公司微信联系号码。';result.append(note);result.hidden=false;measure();result.focus({preventScroll:true});
 });
 // Actual public main.js provides a helper only. This page owns native consultation analytics.
 const handled=new WeakSet();function consult(e){if((e.type==='click'&&e.button!==0)||(e.type==='auxclick'&&e.button!==1)||handled.has(e))return;const a=e.target instanceof Element?e.target.closest('a[href]'):null;if(!a)return;let u;try{u=new URL(a.href,location.href)}catch(_){return}let name;if(u.origin==='https://wa.me'&&u.pathname==='/8617620130150')name='whatsapp_click';else if(u.origin===location.origin&&u.pathname==='/contact-zh.html')name='contact_click';else return;handled.add(e);const place=a.closest('.wa-float')?'floating':a.closest('#wes-result')?'checker':a.closest('.navbar')?'header':a.closest('footer')?'footer':a.closest('aside')?'sidebar':a.closest('.zh-final')?'final':'hero';if(typeof gtag==='function')gtag('event',name,{page_type:'academic_guide',page_path:'/wes-certification-guide-zh.html',button_location:place});}
 document.addEventListener('click',consult);document.addEventListener('auxclick',consult);
 const floating=document.querySelector('body>a.wa-float'),toc=[...document.querySelectorAll('.zh-toc a')],heads=[...root.querySelectorAll('.zh-section>h2[id]')];
 toc.forEach(a=>a.addEventListener('click',e=>{const h=document.getElementById(a.hash.slice(1));if(!h)return;e.preventDefault();scrollTo({top:h.getBoundingClientRect().top+scrollY-100,behavior:'instant'});history.replaceState(null,'',a.hash);mark()}));
 function mark(){let selected=heads[0];for(const h of heads)if(h.getBoundingClientRect().top<=112)selected=h;if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)selected=heads.at(-1);for(const a of toc){if(a.hash==='#'+selected.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 // Every registered boundary is exclusive: its descendants receive no second clearance.
 function zones(){return[...root.querySelectorAll('.zh-hero-copy,.zh-cover figcaption,.zh-section>h2,.zh-section>p,.zh-section>.zh-grid,.zh-section>ol,.zh-section>ul,.zh-section>details,.zh-checker,.zh-final,.zh-disclaimer,.zh-sticky'),...document.querySelectorAll('body.wes-zh-v2 .ga-footer-shell,body.wes-zh-v2 .navbar-collapse')].filter(e=>!e.closest('[hidden]'))}
 function measure(){if(!floating)return;const f=floating.getBoundingClientRect(),safe=f.left-16;for(const e of zones()){const r=e.getBoundingClientRect(),s=getComputedStyle(e),current=parseFloat(s.getPropertyValue('--zh-clearance'))||0;const naturalEnd=r.right-(parseFloat(s.paddingRight)||0)+current-(parseFloat(s.borderRightWidth)||0);const required=Math.max(0,Math.ceil(naturalEnd-safe));if(current!==required)e.style.setProperty('--zh-clearance',required+'px')}
  const sticky=root.querySelector('.zh-sticky'),nav=sticky.querySelector('nav'),help=sticky.querySelector('.zh-help');if(getComputedStyle(sticky.parentElement).display!=='none'){const box=nav.parentElement,chrome=box.getBoundingClientRect().height-nav.getBoundingClientRect().height;nav.style.maxHeight=Math.max(90,Math.floor(f.top-16-24-help.getBoundingClientRect().height-18-chrome))+'px'}mark();}
 let frame=0;function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;measure()})}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('orientationchange',schedule);addEventListener('load',schedule,{once:true});document.fonts?.ready.then(schedule);root.querySelectorAll('details').forEach(e=>e.addEventListener('toggle',schedule));document.querySelector('.navbar-collapse')?.addEventListener('transitionend',schedule);new MutationObserver(schedule).observe(document.querySelector('.navbar-collapse'),{attributes:true,attributeFilter:['class']});new ResizeObserver(schedule).observe(document.body);measure();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
