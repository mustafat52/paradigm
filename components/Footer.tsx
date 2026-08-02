"use client";
import "./../styles/footer.css";

export default function Footer(){
  return(
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h2 className="logo">PARADIGM</h2>
          <p>Architecture • Interior • Engineering</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/expertise">Expertise</a>
          <a href="/projects">Projects</a>
          <a href="/career">Career</a>
          <a href="/contact">Contact</a>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Dubai, UAE</p>
          <p>info@paradigm.com</p>
          <p>+971 XX XXX XXXX</p>
        </div>

        <div>
          <h4>Start Your Project</h4>
          <p>Let's create inspiring spaces together.</p>
          <a className="cta" href="/contact">Get In Touch</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Paradigm. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
