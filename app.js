(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* header state */
var header=document.querySelector("header");
function onScroll(){if(header)header.classList.toggle("scrolled",window.scrollY>40);}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
/* menu */
var menu=document.querySelector(".menu"),burger=document.querySelector(".burger"),closeBtn=document.querySelector(".menu .close");
function setMenu(open){if(!menu)return;menu.classList.toggle("open",open);document.body.style.overflow=open?"hidden":"";}
if(burger)burger.addEventListener("click",function(){setMenu(true);});
if(closeBtn)closeBtn.addEventListener("click",function(){setMenu(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false);});
/* curtain transition (JS-only; content visible without JS) */
var curtain=document.querySelector(".curtain");
var hasGsap=typeof window.gsap!=="undefined";
if(hasGsap&&curtain&&!reduced){
  gsap.fromTo(".curtain i",{scaleY:1,transformOrigin:"top"},{scaleY:0,duration:.75,ease:"power4.inOut",stagger:.06,delay:.05});
  document.querySelectorAll('a[href$=".html"],a[href="./"],a[href="index.html"]').forEach(function(a){
    a.addEventListener("click",function(e){
      var href=a.getAttribute("href");
      if(!href||href.indexOf("http")===0)return;
      e.preventDefault();setMenu(false);
      var done=false;function go(){if(!done){done=true;window.location.href=href;}}
      gsap.fromTo(".curtain i",{scaleY:0,transformOrigin:"bottom"},{scaleY:1,duration:.55,ease:"power4.inOut",stagger:.05,onComplete:go});
      setTimeout(go,1100);
    });
  });
}
/* Lenis + GSAP */
if(hasGsap&&typeof window.ScrollTrigger!=="undefined"&&!reduced){
  gsap.registerPlugin(ScrollTrigger);
  if(typeof window.Lenis!=="undefined"){
    var lenis=new Lenis({lerp:.09,smoothWheel:true});
    lenis.on("scroll",ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000);});
    gsap.ticker.lagSmoothing(0);
  }
  /* masked line rises */
  document.querySelectorAll(".mask>span").forEach(function(el){
    gsap.from(el,{yPercent:115,duration:1.05,ease:"expo.out",
      scrollTrigger:{trigger:el,start:"top 92%"}});
  });
  /* fade-rise groups */
  document.querySelectorAll("[data-rise]").forEach(function(el){
    gsap.fromTo(el.children,{y:36,opacity:0},{y:0,opacity:1,duration:.9,ease:"expo.out",stagger:.09,overwrite:"auto",
      scrollTrigger:{trigger:el,start:"top 86%"}});
  });
  document.querySelectorAll("[data-fade]").forEach(function(el){
    gsap.fromTo(el,{y:30,opacity:0},{y:0,opacity:1,duration:.95,ease:"expo.out",overwrite:"auto",
      scrollTrigger:{trigger:el,start:"top 88%"}});
  });
  /* hero parallax */
  var heroBg=document.querySelector(".hero .bg");
  if(heroBg)gsap.to(heroBg,{yPercent:12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  /* film strips parallax */
  document.querySelectorAll(".strip").forEach(function(el,i){
    gsap.fromTo(el,{y:i%2?50:-10},{y:i%2?-30:20,ease:"none",
      scrollTrigger:{trigger:".film",start:"top bottom",end:"bottom top",scrub:true}});
  });
  /* signature pinned expanding oval */
  var sig=document.querySelector(".signature");
  if(sig){
    var tl=gsap.timeline({scrollTrigger:{trigger:sig,start:"top top",end:"+=130%",scrub:1,pin:true}});
    tl.fromTo(".sig-oval",{scale:.55,borderRadius:"999px"},{scale:1.16,borderRadius:"28px",ease:"none"},0)
      .fromTo(".sig-title",{letterSpacing:".3em",opacity:.55},{letterSpacing:".1em",opacity:1,ease:"none"},0);
  }
}

/* v2 magic */
window.__magic={gsap:typeof gsap!=="undefined",lenis:typeof Lenis!=="undefined",triggers:0,videos:0};
document.querySelectorAll("video").forEach(function(v){
  v.muted=true;var p=v.play();if(p)p.catch(function(){});
  new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var q=v.play();if(q)q.catch(function(){});}else v.pause();});},{threshold:.12}).observe(v);
});
if(hasGsap&&typeof ScrollTrigger!=="undefined"&&!reduced){
  document.querySelectorAll(".clipimg").forEach(function(el){
    gsap.fromTo(el,{clipPath:"inset(12% 8% 12% 8% round 14px)",scale:1.18},{clipPath:"inset(0% 0% 0% 0% round 0px)",scale:1,duration:1.25,ease:"expo.out",scrollTrigger:{trigger:el,start:"top 90%"}});
  });
  document.querySelectorAll("[data-parallax]").forEach(function(el){
    gsap.fromTo(el,{yPercent:-8},{yPercent:8,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
  });
  document.querySelectorAll(".manifesto .word").forEach(function(w,i){
    gsap.to(w,{opacity:1,ease:"none",scrollTrigger:{trigger:".manifesto",start:"top 70%",end:"center center",scrub:true}});
  });
  document.querySelectorAll("[data-count]").forEach(function(el){
    var end=parseFloat(el.getAttribute("data-count")),obj={v:0};
    gsap.to(obj,{v:end,duration:1.8,ease:"expo.out",scrollTrigger:{trigger:el,start:"top 88%"},onUpdate:function(){el.textContent=Math.round(obj.v).toLocaleString("en-US");}});
  });
  gsap.utils.toArray(".gal3 figure,.tile").forEach(function(el,i){
    gsap.fromTo(el,{y:60,opacity:0,rotate:i%2?1.2:-1.2},{y:0,opacity:1,rotate:0,duration:1,ease:"expo.out",overwrite:"auto",scrollTrigger:{trigger:el,start:"top 92%"}});
  });
  window.__magic.triggers=ScrollTrigger.getAll().length;
}
document.querySelectorAll(".ba").forEach(function(ba){
  var wrap=ba.querySelector(".afterwrap"),handle=ba.querySelector(".handle"),img=wrap.querySelector("img");
  function set(x){var r=ba.getBoundingClientRect(),p=Math.max(4,Math.min(96,(x-r.left)/r.width*100));wrap.style.width=p+"%";handle.style.left=p+"%";img.style.width=r.width+"px";}
  function move(e){set(e.touches?e.touches[0].clientX:e.clientX);}
  ba.addEventListener("pointerdown",function(e){ba.setPointerCapture(e.pointerId);move(e);ba.addEventListener("pointermove",move);});
  ba.addEventListener("pointerup",function(){ba.removeEventListener("pointermove",move);});
  window.addEventListener("resize",function(){img.style.width=ba.getBoundingClientRect().width+"px";});
  img.style.width=ba.getBoundingClientRect().width+"px";
});
if(window.matchMedia("(pointer:fine)").matches&&!reduced){
  var cur=document.createElement("div");cur.className="cursor";document.body.appendChild(cur);
  var cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy;
  addEventListener("mousemove",function(e){tx=e.clientX;ty=e.clientY;});
  (function loop(){cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;cur.style.left=cx+"px";cur.style.top=cy+"px";requestAnimationFrame(loop);})();
  document.querySelectorAll("a,.cat,.tile,.ba").forEach(function(el){
    el.addEventListener("mouseenter",function(){cur.classList.add("big");});
    el.addEventListener("mouseleave",function(){cur.classList.remove("big");});
  });
}
/* reveal failsafe: never leave in-view content at opacity 0 */
if(hasGsap&&typeof ScrollTrigger!=="undefined"){window.addEventListener("load",function(){ScrollTrigger.refresh();});}
setInterval(function(){
  document.querySelectorAll("[data-rise]>*,[data-fade],.tile,.gal3 figure").forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top<innerHeight*.92&&r.bottom>0&&parseFloat(getComputedStyle(el).opacity)<.05){
      var t=+(el.dataset.fs||0);
      if(!t)el.dataset.fs=Date.now();
      else if(Date.now()-t>1700){el.style.opacity="1";el.style.transform="none";}
    }else if(el.dataset.fs)delete el.dataset.fs;
  });
},700);
setTimeout(function(){window.__magic.videos=[].filter.call(document.querySelectorAll("video"),function(v){return !v.paused&&v.readyState>2;}).length;window.__magic.triggers=(typeof ScrollTrigger!=="undefined")?ScrollTrigger.getAll().length:0;},2500);
})();
