import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './CTASection.css';

const CTASection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  const titleRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start 0.9", "start 0.3"]
  });
  const titleColor = useTransform(scrollYProgress, [0, 1], ["#d1d5db", "#1a1a1a"]);

  return (
    <section className="cta-section" ref={ref}>
      <div className="cta-section-container">
        <motion.div 
          className="cta-card"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-gradient-left"></div>
          <div className="cta-gradient-right"></div>
          <div className="cta-content">
            <motion.h2 
              ref={titleRef}
              className="cta-title"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.span style={{ color: titleColor }}>Innovative Solutions for</motion.span> <motion.em style={{ color: titleColor }} className="text-dark-italic">bold brands</motion.em>
            </motion.h2>
            <motion.p 
              className="cta-description"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Looking to elevate your brand? We craft immersive experiences that captivate, engage, and make your business unforgettable in every interaction.
            </motion.p>
            <motion.a 
              href="#contact" 
              className="cta-btn-dark"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's craft together
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
