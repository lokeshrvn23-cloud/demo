import React from 'react';
import './Faculty.css';

const Faculty = () => {
  const facultyMembers = [
    {
      name: 'Dr. Sarah Jenkins',
      title: 'Dean of Computer Science',
      specialty: 'Artificial Intelligence & Machine Learning',
      image: 'SJ'
    },
    {
      name: 'Prof. Robert Chen',
      title: 'Associate Professor',
      specialty: 'Cybersecurity & Cryptography',
      image: 'RC'
    },
    {
      name: 'Dr. Emily Rodriguez',
      title: 'Head of Business School',
      specialty: 'International Business Strategy',
      image: 'ER'
    },
    {
      name: 'Prof. Michael Chang',
      title: 'Senior Lecturer',
      specialty: 'Data Analytics & Statistics',
      image: 'MC'
    },
    {
      name: 'Dr. Anita Patel',
      title: 'Assistant Professor',
      specialty: 'Software Engineering',
      image: 'AP'
    },
    {
      name: 'Dr. James Wilson',
      title: 'Professor of Finance',
      specialty: 'Corporate Finance & Investment',
      image: 'JW'
    }
  ];

  return (
    <div className="faculty-page animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>Our Faculty</h1>
          <p>Learn from industry experts, esteemed researchers, and dedicated educators.</p>
        </div>
      </div>

      <div className="container faculty-container">
        <div className="faculty-intro">
          <h2>World-Class Educators</h2>
          <p>Our faculty members are more than just teachers; they are mentors, researchers, and pioneers in their respective fields. With diverse backgrounds and a passion for student success, they provide an unparalleled educational experience.</p>
        </div>

        <div className="faculty-grid">
          {facultyMembers.map((faculty, index) => (
            <div className="faculty-card" key={index}>
              <div className="faculty-avatar">
                {faculty.image}
              </div>
              <div className="faculty-info">
                <h3>{faculty.name}</h3>
                <h4 className="faculty-title">{faculty.title}</h4>
                <p className="faculty-specialty">{faculty.specialty}</p>
                <div className="faculty-socials">
                  <button className="btn-social">LinkedIn</button>
                  <button className="btn-social">Email</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faculty;
