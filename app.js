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
    gsap.from(el.children,{y:36,opacity:0,duration:.9,ease:"expo.out",stagger:.09,
      scrollTrigger:{trigger:el,start:"top 86%"}});
  });
  document.querySelectorAll("[data-fade]").forEach(function(el){
    gsap.from(el,{y:30,opacity:0,duration:.95,ease:"expo.out",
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
    tl.fromTo(".sig-oval",{scale:.55,borderRadius:"999px"},{scale:1.55,borderRadius:"28px",ease:"none"},0)
      .fromTo(".sig-title",{letterSpacing:".3em",opacity:.55},{letterSpacing:".1em",opacity:1,ease:"none"},0);
  }
}
})();
