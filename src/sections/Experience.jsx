import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { Briefcase } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          {profileData.experience.map((exp, index) => (
            <motion.div 
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="timeline-marker">
                <div className="marker-icon">
                  <Briefcase size={16} />
                </div>
                <div className="marker-line"></div>
              </div>
              
              <div className="timeline-content glass">
                <div className="timeline-header">
                  <h3 className="role">{exp.role}</h3>
                  <span className="duration">{exp.duration}</span>
                </div>
                <div className="company">{exp.company}</div>
                
                <ul className="responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
