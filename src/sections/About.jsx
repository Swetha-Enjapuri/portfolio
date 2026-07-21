import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { Code2, Database, Cpu, Wrench } from 'lucide-react';
import './About.css';

const iconMap = {
  code: Code2,
  database: Database,
  cpu: Cpu,
  tool: Wrench
};

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div 
            className="about-text glass"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p>{profileData.about.story}</p>
          </motion.div>

          <div className="about-cards">
            {profileData.about.cards.map((card, index) => {
              const Icon = iconMap[card.icon] || Code2;
              return (
                <motion.div 
                  key={index}
                  className="about-card interactive"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <div className="card-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="card-title">{card.title}</h3>
                  <p className="card-desc">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
