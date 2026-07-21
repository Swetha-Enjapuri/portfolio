import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import './HireMeModal.css';

export default function HireMeModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('email'); // 'email' | 'form'
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const handleEmailClick = () => {
    const subject = encodeURIComponent("Opportunity for Software Engineer / Java Full Stack Developer — Swetha Enjapuri");
    const body = encodeURIComponent("Hi Swetha,\n\nI came across your portfolio and I am interested in discussing an opportunity with you.\n\nBest regards,\n[Your Name]");
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('loading');
    
    // Simulate form submission for static site
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => {
        setFormStatus('idle');
        onClose();
      }, 3000);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          className="modal-content glass"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
        >
          <button className="modal-close interactive" onClick={onClose}>
            <X size={24} />
          </button>

          <h2 className="modal-title">Let's connect</h2>
          
          <div className="modal-tabs">
            <button 
              className={`modal-tab ${activeTab === 'email' ? 'active' : ''}`}
              onClick={() => setActiveTab('email')}
            >
              Email Me
            </button>
            <button 
              className={`modal-tab ${activeTab === 'form' ? 'active' : ''}`}
              onClick={() => setActiveTab('form')}
            >
              Send Message
            </button>
          </div>

          <div className="modal-body">
            {activeTab === 'email' ? (
              <div className="email-option">
                <p>Send me an email directly using your default email client.</p>
                <button className="btn btn-primary" onClick={handleEmailClick}>
                  <Mail size={18} /> Send Me an Email
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" required placeholder="john@company.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" required rows="4" placeholder="Hi Swetha..."></textarea>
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
                
                <p className="form-note">
                  * Note: As this is a static site, please configure Formspree/Web3Forms in the source code to enable form submissions.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
