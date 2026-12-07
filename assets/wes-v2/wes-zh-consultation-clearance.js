
/* Phase 0: page-scoped geometry only; never moves the shared floating link. */
(function(){'use strict';function init(){
 if(!location.pathname.endsWith('/wes-cn.html'))return;const target=document.querySelector("main.wes-v2 .wv2-final .wv2-actions"),floating=document.querySelector('body>a.wa-float');if(!target||!floating)return;
 let frame=0;function measure(){frame=0;const f=floating.getBoundingClientRect(),r=target.getBoundingClientRect(),s=getComputedStyle(target),value=parseFloat(s.getPropertyValue("--p0-wes-zh-clearance"))||0;
 const naturalEnd="padding"==='padding'?r.right-(parseFloat(s.borderRightWidth)||0)-(parseFloat(s.paddingRight)||0)+value:r.right+(parseFloat(s.marginRight)||0);
 const next=Math.ceil(Math.max(0,naturalEnd-f.left+12))+'px';if(target.style.getPropertyValue("--p0-wes-zh-clearance")!==next)target.style.setProperty("--p0-wes-zh-clearance",next);}
 function schedule(){if(!frame)frame=requestAnimationFrame(measure);}measure();addEventListener('load',schedule,{once:true});addEventListener('resize',schedule,{passive:true});addEventListener('orientationchange',schedule,{passive:true});addEventListener('scroll',schedule,{passive:true});
 if(window.ResizeObserver){const o=new ResizeObserver(schedule);o.observe(target);o.observe(floating);}if(document.fonts)document.fonts.ready.then(schedule);
 }if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
