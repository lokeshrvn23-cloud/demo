import React from 'react';
import { Monitor, Code, Database, Globe, Briefcase, Calculator } from 'lucide-react';
import './Courses.css';

const Courses = () => {
  const programs = [
    {
      title: 'Computer Science (B.S.)',
      description: 'A comprehensive program covering software engineering, algorithms, and systems design.',
      icon: <Code size={32} />,
      duration: '4 Years',
      type: 'Undergraduate'
    },
    {
      title: 'Information Technology (B.S.)',
      description: 'Focus on network administration, cybersecurity, and IT infrastructure.',
      icon: <Monitor size={32} />,
      duration: '4 Years',
      type: 'Undergraduate'
    },
    {
      title: 'Data Science (M.S.)',
      description: 'Advanced studies in machine learning, big data analytics, and statistical modeling.',
      icon: <Database size={32} />,
      duration: '2 Years',
      type: 'Graduate'
    },
    {
      title: 'Business Administration (B.B.A.)',
      description: 'Develop leadership skills and business acumen for the modern corporate world.',
      icon: <Briefcase size={32} />,
      duration: '4 Years',
      type: 'Undergraduate'
    },
    {
      title: 'International Relations (B.A.)',
      description: 'Understand global politics, diplomacy, and international organizations.',
      icon: <Globe size={32} />,
      duration: '4 Years',
      type: 'Undergraduate'
    },
    {
      title: 'Finance & Accounting (M.S.)',
      description: 'Expert-level training in corporate finance, investment analysis, and accounting.',
      icon: <Calculator size={32} />,
      duration: '2 Years',
      type: 'Graduate'
    }
  ];

  return (
    <div className="courses-page animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>Academic Programs</h1>
          <p>Discover courses designed to challenge, inspire, and prepare you for your future career.</p>
        </div>
      </div>

      <div className="container courses-container">
        <div className="courses-filter">
          <button className="filter-btn active">All Programs</button>
          <button className="filter-btn">Undergraduate</button>
          <button className="filter-btn">Graduate</button>
          <button className="filter-btn">Online</button>
        </div>

        <div className="programs-grid">
          {programs.map((program, index) => (
            <div className="program-card" key={index}>
              <div className="program-icon">{program.icon}</div>
              <div className="program-content">
                <span className="program-type">{program.type}</span>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="program-footer">
                  <span className="program-duration">Duration: {program.duration}</span>
                  <button className="btn-link">Learn More &rarr;</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
