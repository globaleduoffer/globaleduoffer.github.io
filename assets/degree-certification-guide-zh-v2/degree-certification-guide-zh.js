(function(){'use strict';
function init(){
 const root=document.querySelector('main.dc-guide-v2');if(!root||root.dataset.wesReady)return;root.dataset.wesReady='true';
 const form=root.querySelector('#wes-form'),controls=[...form.querySelectorAll('select')],result=root.querySelector('[data-wes-result]'),validation=root.querySelector('#wes-validation');
 let completed=null;
 const handledClicks=new WeakSet();
 const base='https://wa.me/8617620130150';
 const generic='';
 const track=(name,location)=>{if(typeof window.gtag==='function')window.gtag('event',name,{page_type:'academic_guide',page_path:'/degree-certification-guide-zh.html',button_location:location});};
 function invalidate(){result.hidden=true;result.replaceChildren();validation.textContent='';requestAnimationFrame(measure);controls.forEach(c=>c.removeAttribute('aria-invalid'));}
 const catalog=[{"title": "学信网／CSSD验证准备", "meaning": "接收方提出的是相应中国学历记录验证要求。", "advice": ["先确认需要学籍、学历、学位还是成绩单报告。", "核对当前服务申请条件、报告语言与接收方接受的递送方式。"], "link": ["china-degree-transcript-verification-chsi-resource-center-zh.html", "学信网学历与成绩单资源"]}, {"title": "大学学历记录核实", "meaning": "接收方要求由原毕业院校确认记录或提供文件。", "advice": ["联系适用的教务、档案或国际学生部门。", "确认文件类别、授权材料及被接受的学校回复渠道。"], "link": ["get-chinese-university-transcript-after-graduation.html", "毕业后获取大学记录｜英文指南"]}, {"title": "WES或其他海外学历评估", "meaning": "当前要求是由接收方认可的机构进行学历评估。", "advice": ["确认评估机构、报告用途和接收方要求。", "按本人学历的当前材料、验证及官方递送说明准备。"], "link": ["blog-wes-china-degree-evaluation-zh.html", "WES中国学历评估专题"]}, {"title": "学历文件翻译", "meaning": "接收方要求按适用规则提供相应语言版本。", "advice": ["确认语言、译者资格及认证格式。", "保留原始学历文件；翻译本身不核验学历真实性。"], "link": ["chinese-university-transcript-translation.html", "成绩单翻译要求｜英文指南"]}, {"title": "学历文件公证", "meaning": "当前要求涉及特定公证文书或证明形式。", "advice": ["明确需要公证书、经证明的副本还是其他形式。", "向实际公证机构核对原件、身份及翻译要求。"], "link": ["degree-verification-zh.html", "学历文件办理协助"]}, {"title": "海牙认证要求核查", "meaning": "接收方要求对符合条件的公文书办理附加证明书。", "advice": ["核对公约适用关系、文件形式和主管机关。", "确认是否需要前置公证及接收方接受的文书。"], "link": ["china-degree-apostille-zh.html", "中国学历海牙认证指南"]}, {"title": "使领馆认证要求核查", "meaning": "接收方提出使领馆认证要求，仍须确认实际适用路径。", "advice": ["查询有权限的主管机关及相关使领馆当前说明。", "核对该文件来源、目的地及文书是否适用海牙认证路径。"], "link": ["embassy-certification-guide-zh.html", "使领馆认证指南"]}, {"title": "原始来源核实（PSV）准备", "meaning": "当前要求涉及向原签发机构核对记录。", "advice": ["确认实际监管机构、雇主或接收方及指定服务。", "核对学历类别、支持材料和申请人授权要求。"], "link": ["chinese-degree-verification-uae-dataflow.html", "DataFlow原始来源核实｜英文指南"]}, {"title": "先处理学历材料缺失", "meaning": "缺失材料可能需要先获取或确认被接受的合法替代文件。", "advice": ["列明缺少什么，以及仍持有的原件、副本或档案。", "向学校查询档案或证明书手续，并向接收方确认接受情况。"], "link": ["lost-chinese-university-diploma-replacement.html", "学历证书遗失处理｜英文指南"]}, {"title": "先核对护照或姓名差异", "meaning": "相关学历记录可能需要关联历史身份与当前身份。", "advice": ["比较学习时使用的身份、当前材料及历史凭据。", "向机构确认接受何种关联证据，不假定正确历史信息必须改写。"], "link": ["blog-chsi-old-passport-name-mismatch.html", "新旧护照与姓名差异｜英文指南"]}, {"title": "先核查未找到的学历记录", "meaning": "应按记录类别调查当前缺失的查询结果，再作判断。", "advice": ["核对记录类型、查询条件、历史身份及具体服务阶段。", "一次查询无结果，不证明学历无效或学校源数据错误。"], "link": ["blog-china-degree-not-found-on-chsi.html", "学信网查不到学位｜英文指南"]}, {"title": "先处理学校记录或递送问题", "meaning": "当前障碍可能涉及获取记录、学校回复或指定递送渠道。", "advice": ["区分无法获取、学校不发送及尚未回复核验。", "先确认发送方和被接受的渠道，再考虑重复提交。"], "link": ["blog-chinese-university-wont-send-transcript-wes.html", "学校成绩单递送问题｜英文指南"]}, {"title": "多项认证要求需一起核对", "meaning": "接收方要求多种服务，其顺序取决于具体说明。", "advice": ["取得逐项书面要求，并区分每项服务的作用。", "核对学校记录、翻译或公证等依赖关系，不自动办理所有项目。"], "link": ["resources-zh.html", "中文文件办理资源中心"]}, {"title": "先取得接收机构明确要求", "meaning": "目前不足以选择唯一确定的认证路径。", "advice": ["向实际接收方取得文件、语言及提交方式的书面要求。", "确认文件类型及用途后，再决定验证、评估或认证服务。"], "link": ["resources-zh.html", "中文材料准备资源"]}];
 function guidance(values){
  const [destination,purpose,documentType,request,situation]=values;
  const targets=[1,3,2,4,5,6,7,8,13,14];
  const target=targets[request];
  // Retain explicit requirements as the destination route, with actual blockers identified first.
  const obstacle=({1:9,2:10,3:11,4:12})[situation]||null;
  const type=obstacle||target,item=catalog[type-1];
  const advice=[...item.advice],supplements=[],links=[item.link];
  const addLink=l=>{if(!links.some(x=>x[0]===l[0]))links.push(l);};
  if(target!==type){supplements.push("目标处理路径："+catalog[target-1].title+"。保留该目标要求，同时先处理当前材料障碍，再按接收方说明继续。");addLink(catalog[target-1].link);}
  if(situation===5)supplements.push("已有验证或评估出现问题：请取得具体通知、受影响文件及当前状态，再决定是否重新申请或递送。");
  if(situation===6)supplements.push("文件情况尚不明确。先列清实际持有的记录及机构要求，再安排付费服务。");
  if(request===8)supplements.push("多项要求应同时核对。完成一项服务不一定满足其他要求；先后顺序取决于实际情况。");
  if(request===9)supplements.push("尚无明确认证要求。仅凭国家不能选择完整路径，请先向接收方确认。");
  if(documentType===3){supplements.push("学籍或在读记录说明注册、学习状态，不证明已获学位，也可能没有独立纸质证书。请确认是否适用于当前用途，尤其是已完成学历的评估。");if(situation===1)supplements.push("请明确缺少哪类学籍证据。没有独立纸质证书本身不构成矛盾，也不证明学籍记录异常。");}
  if(documentType===2){supplements.push("所选文件为大学成绩单。请确认是否另需学位证或毕业证，以及接受的成绩单签发与递送形式。");if(request===5)addLink(['blog-china-academic-transcript-apostille.html',"成绩单海牙认证｜英文指南"]);}
  if(documentType===0||documentType===1)supplements.push("学位证和毕业证是不同记录，不能互相替代；请核对接收方具体要求。");
  if(documentType===4)supplements.push("多种学历文件应逐份核对，一份验证、翻译或认证不自动覆盖全部材料。");
  if(documentType===5)supplements.push("先确认需要的是学位证、毕业证、成绩单还是学籍记录。本工具未确定文件的最终适用资格。");
  const destinations=["加拿大","美国","澳大利亚","英国","欧洲国家","阿联酋","沙特阿拉伯","卡塔尔","其他国家或地区","暂不确定"];
  const purposes=["移民","继续升学","就业","专业执业资格","学历认可","用途尚未确认"];
  supplements.push("申请背景："+destinations[destination]+"；"+purposes[purpose]+"。请确认实际受理机构及其当前书面要求。");
  if(destination===0&&purpose===0)supplements.push("加拿大移民用途应核对具体项目及IRCC指定机构或专业团体。WES并非唯一选择，ECA不保证移民获批或取得执业资格。");
  if(destination===1)supplements.push("美国用途请向实际学校、雇主或执业机构确认评估机构和报告。");
  if(destination===2)supplements.push("澳大利亚用途须区分学历认可与移民职业评估，并核对实际评估机构的翻译规则，不自动认定所有申请均需NAATI。");
  if(destination===3)supplements.push("英国用途请确认是否要求UK ENIC比对，或其他入学、专业、移民相关服务。");
  if(destination===4)supplements.push("欧洲各国认可与翻译要求可能不同，请核对实际国家、主管机关及公约适用关系。");
  if(destination===5)supplements.push("阿联酋文件认证、学历认可与原始来源核实是不同程序。仅在实际接收方或监管机构要求时采用DataFlow。");
  if(destination===6)supplements.push("沙特用途请核对主管机构及Mosadaqa、QVP或其他程序的实际适用性，不凭国家名称判定要求。");
  if(destination===7)supplements.push("卡塔尔用途请核对当前主管部门、使领馆及接收方说明，不照搬阿联酋或沙特流程。");
  if(purpose===3)supplements.push("专业执业申请可能另有评估或核查，文件认证本身不授予执照。");
  if(request===5||request===6)supplements.push("认证涉及符合条件公文书的来源，不是学历等效性。明确要求与常见目的地流程不一致时，应先核实，不按国家自动覆盖原要求。");
  const docs=["实际接收机构的明确书面要求。","所选学历记录及实际持有的原件或合法副本。","仅在被要求时准备身份关联证据、已有通知或申请人授权。"];
  return {type,target,obstacle,title:item.title,meaning:item.meaning,advice,supplements,documents:docs,links};
 }
 function block(title,items){if(!items.length)return;const h=document.createElement('h4');h.textContent=title;const ul=document.createElement('ul');items.forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});result.append(h,ul);}
 form.addEventListener('submit',e=>{e.preventDefault();const missing=controls.filter(c=>c.value==='');if(missing.length){invalidate();validation.textContent="请回答全部五个问题，再查看准备建议。";missing.forEach(c=>c.setAttribute('aria-invalid','true'));missing[0].focus();return;}
  controls.forEach(c=>c.removeAttribute('aria-invalid'));validation.textContent='';const values=controls.map(c=>Number(c.value)),g=guidance(values);result.replaceChildren();result.dataset.resultType=String(g.type);const h=document.createElement('h3');h.textContent="建议下一步："+g.title;result.append(h);result.dataset.targetType=String(g.target);result.dataset.obstacleType=String(g.obstacle||'');block("当前要求的含义",[g.meaning]);block("优先准备事项",g.advice);block("同时保留的情况与目标路径",g.supplements);block("材料准备方向",g.documents);block("适用边界",["此结果仅为初步准备建议，不是资格、等效性或接受决定。实际路径、文件及提交方式由相关机构确定。"]);const resourceTitle=document.createElement('h4');resourceTitle.textContent="相关专题资源";result.append(resourceTitle);
  g.links.forEach(([href,text])=>{const p=document.createElement('div'),a=document.createElement('a');a.className='zh-card';a.href=href;a.textContent=text;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}p.append(a);result.append(p);});
  const note=document.createElement('p');note.className='zh-small';note.textContent="一般准备建议，不代表官方审核或结果保证。如有多个材料问题，应一并向相关机构核对。";result.append(note);
  const actions=document.createElement('div');actions.className='zh-actions';const contact=document.createElement('a');contact.href='contact-zh.html';contact.className='zh-button zh-primary';contact.textContent="微信／联系表单咨询";const chat=document.createElement('a');chat.href=base;chat.target='_blank';chat.rel='noopener';chat.className='zh-button zh-secondary';chat.dataset.wesChat='';chat.textContent="WhatsApp咨询";actions.append(contact,chat);result.append(actions);result.hidden=false;result.focus({preventScroll:true});requestAnimationFrame(measure);const key=values.join('|');if(key!==completed){track('degree_certification_checker_complete','checker');completed=key;}
 });
 form.addEventListener('change',invalidate);form.addEventListener('reset',()=>{invalidate();completed=null;});
 // The consent-gated shared analytics resource exclusively owns consultation anchors.
 root.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>(d.querySelector('summary').setAttribute('aria-expanded',String(d.open)),requestAnimationFrame(measure))));
 const floating=document.querySelector('body>a.wa-float'),toc=[...document.querySelectorAll('.zh-toc a')],heads=[...root.querySelectorAll('.zh-section>h2[id]')];
 toc.forEach(a=>a.addEventListener('click',e=>{const h=document.getElementById(a.hash.slice(1));if(!h)return;e.preventDefault();scrollTo({top:h.getBoundingClientRect().top+scrollY-100,behavior:'instant'});history.replaceState(null,'',a.hash);mark()}));
 function mark(){let selected=heads[0];for(const h of heads)if(h.getBoundingClientRect().top<=112)selected=h;if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)selected=heads.at(-1);for(const a of toc){if(a.hash==='#'+selected.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 // Every registered boundary is exclusive: its descendants receive no second clearance.
 function zones(){return[...root.querySelectorAll('.zh-hero-copy,.zh-cover figcaption,.zh-section>h2,.zh-section>p,.zh-section>.zh-grid,.zh-section>ol,.zh-section>ul,.zh-section>details,.zh-checker,.zh-final,.zh-disclaimer,.zh-sticky'),...document.querySelectorAll('body.degree-zh-v2 .ga-footer-shell')].filter(e=>!e.closest('[hidden]'))}
 function measure(){if(!floating)return;const f=floating.getBoundingClientRect(),safe=f.left-16;for(const e of zones()){const r=e.getBoundingClientRect(),s=getComputedStyle(e),current=parseFloat(s.getPropertyValue('--zh-clearance'))||0;const naturalEnd=r.right-(parseFloat(s.paddingRight)||0)+current-(parseFloat(s.borderRightWidth)||0);const required=Math.max(0,Math.ceil(naturalEnd-safe));if(current!==required)e.style.setProperty('--zh-clearance',required+'px')}
  const sticky=root.querySelector('.zh-sticky'),nav=sticky.querySelector('nav'),help=sticky.querySelector('.zh-help');if(getComputedStyle(sticky.parentElement).display!=='none'){const box=nav.parentElement,chrome=box.getBoundingClientRect().height-nav.getBoundingClientRect().height;nav.style.maxHeight=Math.max(90,Math.floor(f.top-16-24-help.getBoundingClientRect().height-18-chrome))+'px'}mark();}
 let frame=0;function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;measure()})}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('orientationchange',schedule);addEventListener('load',schedule,{once:true});document.fonts?.ready.then(schedule);root.querySelectorAll('details').forEach(e=>e.addEventListener('toggle',schedule));document.querySelector('.navbar-collapse')?.addEventListener('transitionend',schedule);new ResizeObserver(schedule).observe(document.body);measure();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
