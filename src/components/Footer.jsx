import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <Link to="/" className="footer-logo">
            <GraduationCap className="logo-icon" size={32} />
            <span className="logo-text">Aura College</span>
          </Link>
          <p className="footer-desc">
            Empowering minds and shaping futures through excellence in education, research, and community engagement.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><span style={{fontWeight: 'bold', fontSize: '14px'}}>FB</span></a>
            <a href="#" aria-label="Twitter"><span style={{fontWeight: 'bold', fontSize: '14px'}}>X</span></a>
            <a href="#" aria-label="Instagram"><span style={{fontWeight: 'bold', fontSize: '14px'}}>IG</span></a>
            <a href="#" aria-label="LinkedIn"><span style={{fontWeight: 'bold', fontSize: '14px'}}>IN</span></a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/courses">Academic Programs</Link></li>
            <li><Link to="/faculty">Our Faculty</Link></li>
            <li><Link to="/contact">Contact & Map</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Resources</h3>
          <ul className="footer-links">
            <li><a href="#">Student Portal</a></li>
            <li><a href="#">Library</a></li>
            <li><a href="#">Alumni Network</a></li>
            <li><a href="#">Career Services</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} />
              <span>123 University Avenue, Innovation City, IC 10001</span>
            </li>
            <li>
              <Phone size={18} />
              <span>+1 (555) 123-4567</span>
            </li>
            <li>
              <Mail size={18} />
              <span>admissions@auracollege.edu</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Aura College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
