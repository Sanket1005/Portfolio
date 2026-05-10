import { personal } from '../data/portfolio';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-mark">AR</span>
              <span className="logo-name">{personal.name}</span>
            </div>
            <p className="footer-tagline">{personal.role}</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <p className="footer-col-title">Navigation</p>
              {['Work', 'About', 'Services', 'Contact'].map(item => (
                <button
                  key={item}
                  className="footer-link"
                  onClick={() => document.querySelector(`#${item.toLowerCase()}`).scrollIntoView({ behavior: 'smooth' })}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <p className="footer-col-title">Connect</p>
              {Object.entries(personal.social).map(([name, url]) => (
                <a key={name} href={url} className="footer-link" target="_blank" rel="noreferrer">
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <p className="footer-made">
            Designed & Built with ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
