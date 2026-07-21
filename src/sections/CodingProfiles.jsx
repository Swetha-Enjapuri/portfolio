import React from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { Code, Terminal, ExternalLink } from 'lucide-react';
import './CodingProfiles.css';

export default function CodingProfiles() {
  return (
    <section className="section coding-profiles-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Coding Profiles
        </motion.h2>

        <div className="profiles-grid">
          {/* LeetCode */}
          <motion.div 
            className="profile-card glass interactive"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="profile-header">
              <div className="profile-icon leetcode">
                <Code size={24} />
              </div>
              <h3 className="profile-name">LeetCode</h3>
            </div>
            <div className="profile-stats">
              <span className="stat-highlight">{profileData.codingProfiles.leetcode.stats}</span>
            </div>
            <div className="profile-topics">
              {profileData.codingProfiles.leetcode.topics.map(topic => (
                <span key={topic} className="topic-badge">{topic}</span>
              ))}
            </div>
            <a href={profileData.socials.leetcode} target="_blank" rel="noopener noreferrer" className="btn btn-secondary profile-btn">
              View Profile <ExternalLink size={16} />
            </a>
          </motion.div>

          {/* CodeChef */}
          <motion.div 
            className="profile-card glass interactive"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="profile-header">
              <div className="profile-icon codechef">
                <Terminal size={24} />
              </div>
              <h3 className="profile-name">CodeChef</h3>
            </div>
            <p className="profile-desc">{profileData.codingProfiles.codechef.description}</p>
            <a href={profileData.socials.codechef} target="_blank" rel="noopener noreferrer" className="btn btn-secondary profile-btn">
              View Profile <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          {profileData.stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              className="stat-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
