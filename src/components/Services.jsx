import React from 'react';
import './Services.css';

const services = [
  {
    id: 1,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: 'Frontend Architecture',
    desc: 'Crafting robust client-side applications with modern JavaScript frameworks, prioritizing performance and user experience.',
  },
  {
    id: 2,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: 'Web Development',
    desc: 'Building fast, responsive, and accessible web applications using modern frameworks and best practices.',
  },
  {
    id: 3,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/>
        <line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="14.83" y1="9.17" x2="18.36" y2="5.64"/>
        <line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>
      </svg>
    ),
    title: 'API Development',
    desc: 'Building scalable, secure, and highly available RESTful and GraphQL APIs to power seamless data integration.',
  },
  {
    id: 4,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Database Architecture',
    desc: 'Designing efficient database schemas, query optimization, and implementing scalable storage solutions for web applications.',
  },
  {
    id: 5,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
    title: 'Cloud Deployment',
    desc: 'Deploying robust server infrastructures and managing continuous integration pipelines for seamless software delivery.',
  },
  {
    id: 6,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    ),
    title: 'Backend Systems',
    desc: 'Writing complex server-side logic, managing authentication, and ensuring secure data flow across the entire application.',
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services__header">
        <span className="section-label">SERVICES</span>
        <h2 className="section-title">What I Do?</h2>
        <div className="section-divider" />
      </div>

      <div className="services__grid">
        {services.map((s) => (
          <div key={s.id} className="services__card" id={`service-card-${s.id}`}>
            <div className="services__icon">{s.icon}</div>
            <h3 className="services__card-title">{s.title}</h3>
            <p className="services__card-desc">{s.desc}</p>
            <div className="services__card-line" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
