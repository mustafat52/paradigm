"use client";
import "./../styles/about.css";

export default function About(){
 return (
  <section className="about">
    <div className="about-image">
      <img src="/images/about.jpg" alt="About Paradigm"/>
    </div>
    <div className="about-content">
      <span className="tag">ABOUT PARADIGM</span>
      <h2>Design Beyond Boundaries.</h2>
      <p>
        Paradigm delivers integrated Architecture, Interior Fit-Out and
        Engineering solutions with a strong focus on functionality,
        timeless aesthetics and execution excellence.
      </p>
      <div className="highlights">
        <div><h3>20+</h3><p>Years Experience</p></div>
        <div><h3>25+</h3><p>Projects</p></div>
      </div>
      <a href="/about" className="about-btn">Discover Our Story</a>
    </div>
  </section>
 );
}
