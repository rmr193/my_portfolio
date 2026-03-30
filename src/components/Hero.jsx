import React from 'react';
import heroImg from '../assets/man1.png';
import './Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      {/* LEFT PANEL */}
      <div className="hero__left">
        <div className="hero__left-content">
          <h1 className="hero__greeting">
            Hello<span className="hero__dot">.</span>
          </h1>
          <div className="hero__name-row">
            <span className="hero__dash">—</span>
            <span className="hero__name">I am Rajesh Mozumder Ranti</span>
          </div>
          <p className="hero__role">Professional Web Developer</p>
          <a href="#" className="btn-primary hero__btn" id="download-cv-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>
      </div>

      {/* CENTER — HERO IMAGE */}
      <div className="hero__center">
        <div className="hero__img-wrapper">
          <img src={heroImg} alt="Rajesh Mozumder — Web Developer" className="hero__img" />
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hero__right">
        <div className="hero__right-content">
          <p className="hero__bio">
            I am a Professional Web Developer. My expertise lies in building dynamic frontend interfaces and robust backend architectures that translate complex ideas into highly functional solutions.
          </p>
          <button
            className="hero__cta"
            onClick={() => scrollTo('contact')}
            id="lets-talk-btn"
          >
            Lets Talk
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
