import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to help and answer any question you might have. We look forward to hearing from you.</p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-grid">
          
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>Whether you're a prospective student, an alumni, or someone looking to partner with us, we'd love to hear from you.</p>
            
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon"><MapPin size={24} /></div>
                <div>
                  <h3>Our Location</h3>
                  <p>123 University Avenue<br/>Innovation City, IC 10001</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon"><Phone size={24} /></div>
                <div>
                  <h3>Phone Numbers</h3>
                  <p>Admissions: +1 (555) 123-4567<br/>General Info: +1 (555) 987-6543</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon"><Mail size={24} /></div>
                <div>
                  <h3>Email Addresses</h3>
                  <p>admissions@auracollege.edu<br/>info@auracollege.edu</p>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon"><Clock size={24} /></div>
                <div>
                  <h3>Office Hours</h3>
                  <p>Monday - Friday: 8:00 AM - 5:00 PM<br/>Saturday & Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Send us a Message</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" required>
                  <option value="">Select a subject...</option>
                  <option value="admissions">Admissions Inquiry</option>
                  <option value="campus_tour">Schedule Campus Tour</option>
                  <option value="financial_aid">Financial Aid</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary btn-submit">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

        </div>

        {/* Map Placeholder */}
        <div className="map-placeholder">
          <div className="map-overlay">
            <h3>Interactive Campus Map</h3>
            <p>Explore our beautiful campus located in the heart of Innovation City.</p>
            <button className="btn btn-secondary">View Full Map</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
