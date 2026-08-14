import Logo from './Logo.jsx';
import { MEDIA } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <h1>The yard of the future starts today.</h1>
        <a className="btn btn-lime" href="#contact">Take charge of your yard</a>
        <div className="gartner">
          <img src={MEDIA.gartner} alt="Gartner" />
          <span>2025 Market Guide<br />Yard Management<br />Featured Vendor</span>
        </div>
      </div>
      <div className="footer-grid">
        <div>
          <p className="footer-label">Technology</p>
          <a href="#top">Homepage</a>
          <a href="#platform">Yard Operating System</a>
          <a href="#platform">The Agentic AI Yard</a>
          <a href="#calculator">Yard Efficiency Calculator</a>
        </div>
        <div>
          <p className="footer-label">Company</p>
          <a href="#about">About</a>
          <a href="#faq">Resources</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <p className="footer-label">REACH US</p>
          <a href="#contact">Ready for your yard of the future?</a>
          <a href="tel:+17372795032">+1 (737) 279-5032</a>
          <p>Give us a call today.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <a href="#top" aria-label="Terminal"><Logo className="logo logo--footer" /></a>
        <div className="socials">
          <a href="https://www.linkedin.com" aria-label="linkedin">in</a>
          <a href="https://x.com" aria-label="x">X</a>
          <a href="https://youtube.com" aria-label="youtube">▶</a>
        </div>
        <span>Copyright Terminal Industries © 2025 All Rights Reserved</span>
      </div>
    </footer>
  );
}
