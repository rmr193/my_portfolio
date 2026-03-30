import React from 'react';
import './Skills.css';

const skills = [
  {
    id: 1,
    title: 'Web Development',
    rating: 5.0,
    desc: 'Designing and building scalable web applications with a focus on modern frameworks, clean code, and fast performance.',
  },
  {
    id: 2,
    title: 'System Architecture',
    rating: 4.0,
    desc: 'Structuring complex backend infrastructures and microservices to handle high traffic and ensure platform stability.',
  },
  {
    id: 3,
    title: 'Computer Science Basics',
    rating: 4.5,
    desc: 'Deep understanding of data structures, core algorithms, and object-oriented programming methodologies.',
  },
  {
    id: 4,
    title: 'Programming',
    rating: 4.0,
    desc: 'Proficient in writing robust, type-safe, and asynchronous code logic across multiple modern server languages.',
  },
  {
    id: 5,
    title: 'Frontend Development',
    rating: 5.0,
    desc: 'Translating design mockups into highly pixel-perfect, interactive, and beautifully animated UI components.',
  },
  {
    id: 6,
    title: 'Backend Development',
    rating: 4.5,
    desc: 'Developing secure REST APIs, optimizing database queries, and managing server-side authentication flows.',
  },
];

const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="stars" aria-label={`Rating: ${rating} out of 5`}>
      {[...Array(full)].map((_, i) => (
        <svg key={`f${i}`} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="star star--full">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      {half && (
        <svg key="h" width="16" height="16" viewBox="0 0 24 24" className="star star--half">
          <defs>
            <linearGradient id="half-grad">
              <stop offset="50%" stopColor="currentColor"/>
              <stop offset="50%" stopColor="rgba(255,255,255,0.15)"/>
            </linearGradient>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half-grad)"/>
        </svg>
      )}
      {[...Array(empty)].map((_, i) => (
        <svg key={`e${i}`} width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.15)" className="star star--empty">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span className="stars__value">{rating.toFixed(1)}</span>
    </div>
  );
};

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills__header">
        <span className="section-label">2+ YEAR EXPERIENCE</span>
        <h2 className="section-title">My skills</h2>
        <div className="section-divider" />
      </div>

      {/* Decorative vertical lines */}
      <div className="skills__track">
        <div className="skills__track-line skills__track-line--left">
          <div className="skills__track-dot" />
        </div>
        <div className="skills__grid">
          {skills.map((s) => (
            <div key={s.id} className="skills__card" id={`skill-card-${s.id}`}>
              <div className="skills__card-top">
                <h3 className="skills__card-title">{s.title}</h3>
                <Stars rating={s.rating} />
              </div>
              <p className="skills__card-desc">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="skills__track-line skills__track-line--right">
          <div className="skills__track-dot" />
        </div>
      </div>
    </section>
  );
};

export default Skills;
