"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll(){
  const lenis=new Lenis({duration:1.2,smoothWheel:true});
  function raf(t:number){
    lenis.raf(t);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

export function reveal(){
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el)=>{
    gsap.fromTo(el,
      {y:60,opacity:0},
      {
        y:0,
        opacity:1,
        duration:1,
        ease:"power3.out",
        scrollTrigger:{
          trigger:el,
          start:"top 80%"
        }
      });
  });
}

export function counter(){
  document.querySelectorAll("[data-count]").forEach((item)=>{
    const end=Number(item.getAttribute("data-count")||0);
    gsap.fromTo(item,{innerHTML:0},{
      innerHTML:end,
      duration:2,
      snap:{innerHTML:1},
      ease:"power1.out",
      scrollTrigger:{trigger:item,start:"top 90%"}
    });
  });
}
