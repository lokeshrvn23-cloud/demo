import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Trophy, Globe } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>Shape Your Future at <span className="highlight">Aura College</span></h1>
          <p>Discover a world of opportunities with our industry-leading programs, expert faculty, and vibrant campus life. Your journey to excellence starts here.</p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn btn-secondary">Explore Programs</Link>
            <Link to="/about" className="btn btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card">
            <h2>15k+</h2>
            <p>Students Enrolled</p>
          </div>
          <div className="stat-card">
            <h2>50+</h2>
            <p>Degree Programs</p>
          </div>
          <div className="stat-card">
            <h2>95%</h2>
            <p>Placement Rate</p>
          </div>
          <div className="stat-card">
            <h2>120+</h2>
            <p>Expert Faculty</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Aura?</h2>
            <p>We provide a comprehensive educational experience designed to foster growth and innovation.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><BookOpen size={32} /></div>
              <h3>Academic Excellence</h3>
              <p>Our rigorous curriculum is designed to challenge students and prepare them for real-world success.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Users size={32} /></div>
              <h3>Vibrant Community</h3>
              <p>Join a diverse community of learners, thinkers, and innovators from around the globe.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Trophy size={32} /></div>
              <h3>Top Rankings</h3>
              <p>Consistently ranked among the top institutions for research and student satisfaction.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Globe size={32} /></div>
              <h3>Global Network</h3>
              <p>Access a worldwide network of alumni and partner institutions to broaden your horizons.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-container">
          <h2>Access Your Student Portal</h2>
          <p>Already a student or faculty member? Login to access your courses, grades, and resources.</p>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
