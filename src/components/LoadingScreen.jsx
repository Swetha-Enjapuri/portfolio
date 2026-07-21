import React from 'react';
import { motion } from 'framer-motion';
import './LoadingScreen.css';

export default function LoadingScreen() {
  return (
    <div className="loading-container">
      <motion.div
        className="loading-logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <span className="loading-text">SE</span>
      </motion.div>
      <motion.div
        className="loading-bar-container"
        initial={{ width: 0 }}
        animate={{ width: 100 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeInOut' }}
      >
        <div className="loading-bar"></div>
      </motion.div>
    </div>
  );
}
