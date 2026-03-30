import React from 'react';
import manImg from '../assets/man.png';
import './About.css';

const About = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="about" id="about">
      {/* Infinite Scrolling Tech Stack Marquee */}
      <div className="about__marquee">
        <div className="about__marquee-track">
          {/* We duplicate the content safely to ensure seamless infinite overflow anywhere */}
          {[1, 2, 3, 4].map((loopIndex) => (
            <div className="marquee__group" key={loopIndex}>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" />
                <span>React</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" alt="Next.js" />
                <span>Next.js</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript" />
                <span>TypeScript</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript" />
                <span>JavaScript</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-plain.svg" alt="Node.js" />
                <span>Node.js</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" alt="Figma" />
                <span>Figma</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" />
                <span>HTML5</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3" />
                <span>CSS3</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind" />
                <span>Tailwind</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" alt="Git" />
                <span>Git</span>
              </div>
              <div className="marquee__item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                <span>GitHub</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about__header">
        <span className="section-label">BIOGRAPHY</span>
        <h2 className="section-title">Who am I?</h2>
        <div className="section-divider" />
      </div>

      <div className="about__body">
        {/* Left — portrait */}
        <div className="about__img-col">
          <div className="about__dots" aria-hidden="true" />
          <div className="about__img-frame">
            <img src={manImg} alt="Rajesh Mozumder portrait" className="about__img" />
          </div>
        </div>

        {/* Right — details */}
        <div className="about__details">
          <span className="about__tag">About Me</span>
          <h3 className="about__details-title">Rajesh Mozumder Ranti</h3>
          <p className="about__bio">
            A creative web developer who transforms ideas into clean, responsive, and user-friendly digital experiences.
          </p>

          <div className="about__info-grid">
            <div className="about__info-card">
              <span className="about__info-label">Name</span>
              <span className="about__info-value">Rajesh Mozumder Ranti</span>
            </div>
            <div className="about__info-card">
              <span className="about__info-label">Email</span>
              <a href="mailto:rajeshmozumder334@gmail.com" className="about__info-value" style={{textDecoration: 'none'}}>rajeshmozumder334@gmail.com</a>
            </div>
            <div className="about__info-card">
              <span className="about__info-label">Address</span>
              <span className="about__info-value">Bangladesh, Earth</span>
            </div>
            <div className="about__info-card">
              <span className="about__info-label">Phone No.</span>
              <a href="https://wa.me/8801870793150" target="_blank" rel="noopener noreferrer" className="about__info-value" style={{textDecoration: 'none'}}>+880 187 079 3150</a>
            </div>
          </div>

          <a href="#" className="btn-primary about__cv-btn" id="about-download-cv-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
