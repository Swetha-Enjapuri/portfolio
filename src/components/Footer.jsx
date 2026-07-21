import React from 'react';
import { profileData } from '../data/profile';
import { Code, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>{profileData.name}</h3>
            <p>{profileData.primaryHeadline}</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-nav">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            
            <div className="footer-socials">
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub size={20} />
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href={profileData.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                <Code size={20} />
              </a>
              <a href={profileData.socials.codechef} target="_blank" rel="noopener noreferrer" aria-label="CodeChef">
                <Terminal size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} {profileData.name}. All rights reserved.</p>
          <p className="built-with">Built with React and passion for software engineering.</p>
        </div>
      </div>
    </footer>
  );
}
