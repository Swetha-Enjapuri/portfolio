import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, FileText, ChevronDown } from 'lucide-react';
import { profileData } from '../data/profile';
import './Hero.css';

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % profileData.rotatingPhrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        
        <div className="hero-content">
          <motion.div 
            className="status-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="status-dot"></span>
            Available for opportunities
          </motion.div>

          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hi, I'm <span className="highlight">{profileData.name.split(' ')[0]}</span>.
            <br />
            {profileData.primaryHeadline.split(' | ')[0]}
          </motion.h1>

          <motion.div 
            className="hero-rotating-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rotating-phrase"
              >
                {profileData.rotatingPhrases[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {profileData.heroIntro}
          </motion.p>

          <motion.div 
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a href="#contact" className="btn btn-primary interactive">
              Hire Me <ArrowRight size={18} />
            </a>
            <div className="resume-actions">
              <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary interactive">
                <FileText size={18} /> View Resume
              </a>
              <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-icon interactive" aria-label="Resume">
                <Download size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="profile-image-container">
            <div className="animated-ring"></div>
            <img 
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt={profileData.name} 
              className="profile-image"
              onError={(e) => {
                e.target.src = 'https://ui-avatars.com/api/?name=Swetha+Enjapuri&background=3b82f6&color=fff&size=400';
              }}
            />
            
            {/* Technical Background Elements */}
            <div className="floating-elements">
              <div className="float-el el-1">&lt;/&gt;</div>
              <div className="float-el el-2">{"{ }"}</div>
              <div className="float-el el-3">JS</div>
              <div className="float-el el-4">☕</div>
            </div>
          </div>
        </motion.div>
        
      </div>
      
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <a href="#about" aria-label="Scroll to About section">
          <ChevronDown size={28} />
        </a>
      </motion.div>
    </section>
  );
}
