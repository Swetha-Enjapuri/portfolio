import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, GitMerge, AlertCircle } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './ProjectModal.css';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          className="project-modal-content glass"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.3, type: 'spring', damping: 25, stiffness: 300 }}
        >
          <button className="modal-close interactive" onClick={onClose}>
            <X size={24} />
          </button>

          <div className="modal-header">
            <span className="project-type">{project.type}</span>
            <h2 className="project-title">{project.title}</h2>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>

          <div className="modal-body-scroll">
            <div className="project-description">
              <h3>Overview</h3>
              <p>{project.description}</p>
            </div>

            {project.disclaimer && (
              <div className="project-disclaimer">
                <AlertCircle size={20} />
                <p>{project.disclaimer}</p>
              </div>
            )}

            <div className="project-features">
              <h3>Key Features & Contributions</h3>
              <ul>
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-architecture">
              <h3>Architecture Flow</h3>
              <div className="architecture-flow">
                {project.architecture.map((layer, idx) => (
                  <React.Fragment key={idx}>
                    <div className="arch-layer">{layer}</div>
                    {idx < project.architecture.length - 1 && (
                      <GitMerge size={20} className="arch-arrow" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="project-technologies">
              <h3>Technologies Used</h3>
              <div className="tech-tags">
                {project.technologies.map(tech => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <FaGithub size={18} /> View Source
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
