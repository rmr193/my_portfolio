import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <span className="footer__logo">Rajesh <sup>®</sup></span>
          <p className="footer__tagline">Professional Web Developer</p>
        </div>

        <div className="footer__links">
          {[
            { label: 'About me', id: 'about' },
            { label: 'Services', id: 'services' },
            { label: 'Skills', id: 'skills' },
            { label: 'Portfolio', id: 'portfolio' },
            { label: 'Contact', id: 'contact' },
          ].map(({ label, id }) => (
            <button
              key={id}
              className="footer__link"
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="footer__right">
          <button className="footer__back-top" onClick={scrollToTop} id="back-to-top-btn" aria-label="Back to top">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">© {new Date().getFullYear()} Rajesh Mozumder. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
