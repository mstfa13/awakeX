import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './CTABanner.css';

const CTABanner = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  return (
    <section className="cta-banner" ref={ref}>
      <motion.div 
        className="cta-banner-container"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="cta-banner-content">
          <h3>See Our Work in Action.<br/>Start Your Creative Journey with Us!</h3>
        </div>
        <div className="cta-banner-buttons">
          <motion.a 
            href="#contact" 
            className="cta-btn cta-btn-outline"
            whileHover={{ scale: 1.05, borderColor: '#666' }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Collaborate
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
          <motion.a 
            href="#work" 
            className="cta-btn cta-btn-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Portfolio
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTABanner;
