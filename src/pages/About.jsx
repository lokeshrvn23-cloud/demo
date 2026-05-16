import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>About Aura College</h1>
          <p>Empowering students to lead and innovate since 1950.</p>
        </div>
      </div>

      <div className="container">
        <section className="about-section">
          <div className="about-content">
            <h2>Our Story</h2>
            <p>
              Founded in 1950, Aura College was established with a bold vision: to create an institution where academic excellence meets real-world application. Over the decades, we have grown from a small specialized school into a comprehensive university, recognized globally for our research, innovation, and commitment to student success.
            </p>
            <p>
              Our campus, located in the heart of Innovation City, is a hub of creativity and intellectual pursuit. We pride ourselves on a rich history of nurturing leaders who go on to make significant contributions to society.
            </p>
          </div>
          <div className="about-image-placeholder">
            <span>Campus Image</span>
          </div>
        </section>

        <section className="mission-vision">
          <div className="mv-card">
            <h3>Our Mission</h3>
            <p>To provide a transformative educational experience that equips students with the knowledge, skills, and ethical foundation to excel in their chosen fields and contribute meaningfully to a global society.</p>
          </div>
          <div className="mv-card">
            <h3>Our Vision</h3>
            <p>To be a premier institution of higher learning, recognized for our innovative teaching, impactful research, and dedication to shaping the next generation of global leaders.</p>
          </div>
        </section>

        <section className="core-values">
          <h2>Core Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-number">01</div>
              <h4>Excellence</h4>
              <p>We strive for the highest standards in teaching, learning, and research.</p>
            </div>
            <div className="value-item">
              <div className="value-number">02</div>
              <h4>Integrity</h4>
              <p>We uphold honesty, transparency, and ethical conduct in all our endeavors.</p>
            </div>
            <div className="value-item">
              <div className="value-number">03</div>
              <h4>Diversity</h4>
              <p>We embrace and celebrate the diverse backgrounds, perspectives, and experiences of our community.</p>
            </div>
            <div className="value-item">
              <div className="value-number">04</div>
              <h4>Innovation</h4>
              <p>We encourage creative thinking and bold solutions to address complex challenges.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
