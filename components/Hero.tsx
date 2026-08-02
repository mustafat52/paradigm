"use client";
import "./../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="eyebrow">ARCHITECTURE • INTERIOR • ENGINEERING</p>

        <h1>
          Designing Spaces
          <br />
          That Inspire.
        </h1>

        <p className="description">
          Premium architecture, interior design and engineering solutions
          crafted for residential, hospitality and commercial developments.
        </p>

        <div className="hero-buttons">
          <a href="/projects" className="btn-primary">Explore Projects</a>
          <a href="/contact" className="btn-secondary">Start Your Project</a>
        </div>
      </div>

      <div className="hero-stats">
        <div><strong>20+</strong><span>Years</span></div>
        <div><strong>25+</strong><span>Projects</span></div>
        <div><strong>3</strong><span>Countries</span></div>
      </div>
    </section>
  );
}
