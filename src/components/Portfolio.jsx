import React, { useState } from 'react';
import './Portfolio.css';

const categories = ['Frontend', 'Backend', 'Full-Stack', 'API'];

const projects = [
  {
    id: 1,
    category: 'Frontend',
    title: 'E-commerce React Application',
    subtitle: 'Responsive Storefront',
    color: '#2a3d2e',
    accent: '#4ade80',
    preview: (
      <div className="proj-preview proj-preview--discover">
        <div className="proj-circle" />
        <div className="proj-label">DISCOVER</div>
        <div className="proj-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    category: 'Frontend',
    title: 'SaaS Dashboard UI',
    subtitle: 'Interactive Analytics',
    color: '#1a2035',
    accent: '#60a5fa',
    preview: (
      <div className="proj-preview proj-preview--cosmic">
        <div className="proj-ring" />
        <div className="proj-ring proj-ring--2" />
        <div className="proj-dot" />
        <div className="proj-label">DASHBOARD</div>
      </div>
    ),
  },
  {
    id: 3,
    category: 'Backend',
    title: 'Node.js Microservices',
    subtitle: 'Complex Architecture',
    color: '#1a1025',
    accent: '#a855f7',
    preview: (
      <div className="proj-preview proj-preview--neon">
        <div className="proj-cube" />
        <div className="proj-label">NEON CITY</div>
        <div className="proj-glow" />
      </div>
    ),
  },
  {
    id: 4,
    category: 'Full-Stack',
    title: 'Next.js Blog Platform',
    subtitle: 'Server-Side Rendering',
    color: '#1f1a10',
    accent: '#f59e0b',
    preview: (
      <div className="proj-preview proj-preview--flow">
        <div className="proj-wave" />
        <div className="proj-wave proj-wave--2" />
        <div className="proj-label">FLOW</div>
      </div>
    ),
  },
  {
    id: 5,
    category: 'API',
    title: 'GraphQL API',
    subtitle: 'Server Abstraction',
    color: '#1a1a1a',
    accent: '#c8a96e',
    preview: (
      <div className="proj-preview proj-preview--apex">
        <div className="proj-logo-mark">A</div>
        <div className="proj-label">APEX</div>
      </div>
    ),
  },
  {
    id: 6,
    category: 'Frontend',
    title: 'Health Tracker SPA',
    subtitle: 'Single Page App',
    color: '#0f2418',
    accent: '#34d399',
    preview: (
      <div className="proj-preview proj-preview--health">
        <div className="proj-heart">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
        </div>
        <div className="proj-label">HEALTH</div>
      </div>
    ),
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio__header">
        <span className="section-label">PORTFOLIO</span>
        <h2 className="section-title">Latest Projects</h2>
        <div className="section-divider" />
      </div>

      {/* Filter tabs */}
      <div className="portfolio__filters" id="portfolio-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`portfolio__filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            id={`filter-${cat.replace(/\s+/g, '-').replace(/\//g, '-')}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="portfolio__grid">
        {projects.map((p) => (
          <div
            key={p.id}
            className={`portfolio__card ${activeCategory !== p.category ? 'portfolio__card--hidden' : ''}`}
            id={`project-${p.id}`}
            style={{ '--accent': p.accent, '--card-bg': p.color }}
          >
            <div className="portfolio__card-img" style={{ background: p.color }}>
              {p.preview}
              <div className="portfolio__card-overlay">
                <button className="portfolio__view-btn" id={`view-project-${p.id}`}>View Project</button>
              </div>
            </div>
            <div className="portfolio__card-info">
              <span className="portfolio__card-sub">{p.subtitle}</span>
              <h3 className="portfolio__card-title">{p.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
