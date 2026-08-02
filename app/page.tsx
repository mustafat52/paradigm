"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Projects from "@/components/Projects";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";
import { initSmoothScroll, reveal, counter } from "@/lib/animations";

export default function Home(){
  useEffect(() => {
    initSmoothScroll();
    reveal();
    counter();
  }, []);

  return (
    <>
      <Navbar/>
      <Hero/>
      <About/>
      <Expertise/>
      <Projects/>
      <Blog/>
      <Footer/>
    </>
  )
}
