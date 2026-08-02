"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="logo">PARADIGM</div>

        <nav className={`nav-links ${open ? "active" : ""}`}>
          <a href="/">Home</a>
          <a href="/expertise">Expertise</a>
          <a href="/projects">Projects</a>
          <a href="/career">Career</a>
          <a href="/contact">Contact</a>
          <a className="cta" href="/contact">Start Your Project</a>
        </nav>

        <button className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </header>
  );
}
