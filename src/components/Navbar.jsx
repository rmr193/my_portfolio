import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__left">
        <button className="navbar__link" onClick={() => scrollTo('about')}>About me</button>
        <button className="navbar__link" onClick={() => scrollTo('services')}>Services</button>
      </div>

      <div className="navbar__brand">
        <span className="navbar__logo">Rajesh <sup>®</sup></span>
      </div>

      <div className="navbar__right">
        <button className="navbar__link" onClick={() => scrollTo('portfolio')}>Portfolio</button>
        <button className="navbar__link" onClick={() => scrollTo('contact')}>Contact</button>
      </div>

      {/* Mobile Hamburger */}
      <button
        className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        id="hamburger-btn"
      >
        <span /><span /><span />
      </button>

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'active' : ''}`}>
        <button onClick={() => scrollTo('about')}>About me</button>
        <button onClick={() => scrollTo('services')}>Services</button>
        <button onClick={() => scrollTo('portfolio')}>Portfolio</button>
        <button onClick={() => scrollTo('contact')}>Contact</button>
      </div>
    </nav>
  );
};

export default Navbar;
