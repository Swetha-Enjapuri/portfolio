import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { Mail, Phone, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('loading');
    
    // Simulate static form submission
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="contact-title">Let's Build Something Together</h2>
            <p className="contact-desc">
              Whether you're looking for a Software Engineer, Java Full Stack Developer, or someone passionate about building practical technology solutions, I'd love to connect.
            </p>

            <div className="contact-methods">
              <a href={`mailto:${profileData.email}`} className="contact-method interactive">
                <div className="method-icon"><Mail size={20} /></div>
                <span>{profileData.email}</span>
              </a>
              <a href={`tel:${profileData.phone}`} className="contact-method interactive">
                <div className="method-icon"><Phone size={20} /></div>
                <span>{profileData.phone}</span>
              </a>
            </div>

            <div className="contact-socials">
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" className="social-icon interactive" aria-label="GitHub">
                <FaGithub size={22} />
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon interactive" aria-label="LinkedIn">
                <FaLinkedin size={22} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper glass"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input type="text" id="contact-name" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" id="contact-email" required placeholder="john@company.com" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input type="text" id="contact-subject" required placeholder="Opportunity for Software Engineer" />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" required rows="5" placeholder="Hi Swetha, I'd like to discuss..."></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${formStatus}`}
                disabled={formStatus !== 'idle'}
              >
                {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
                {formStatus === 'loading' && 'Sending...'}
                {formStatus === 'success' && 'Message Sent!'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
