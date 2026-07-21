import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { Award, ExternalLink } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Certifications
        </motion.h2>

        <div className="certifications-grid">
          {profileData.certifications.map((cert, index) => (
            <motion.div 
              key={index}
              className="cert-card interactive"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="cert-icon">
                <Award size={28} />
              </div>
              <div className="cert-content">
                <span className="cert-type">{cert.type}</span>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-details">
                  <span className="cert-org">{cert.organization}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>
              </div>
              {cert.link && (
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link" aria-label={`View ${cert.title} credential`}>
                  <ExternalLink size={20} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
