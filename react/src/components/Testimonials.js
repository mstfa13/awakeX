import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Testimonials.css';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const titleRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start 0.9", "start 0.3"]
  });
  const titleColor = useTransform(scrollYProgress, [0, 1], ["#d1d5db", "#1a1a1a"]);
  const lightTextColor = useTransform(scrollYProgress, [0, 1], ["#e5e7eb", "#999"]);

  return (
    <section className="testimonials" ref={ref}>
      <div className="testimonials-container">
        <motion.h2 
          ref={titleRef}
          className="testimonials-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span style={{ color: titleColor }}>What our satisfied customers</motion.span><br/>
          <motion.span style={{ color: titleColor }}>are sayi</motion.span><motion.span style={{ color: lightTextColor }}>ng</motion.span> <motion.em style={{ color: lightTextColor }}>about us</motion.em>
        </motion.h2>
        
        <div className="testimonials-grid">
          <motion.div 
            className="testimonial-card testimonial-main"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="testimonial-label">CUSTOMER STORIES</span>
            <div className="testimonial-image">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop" alt="Sarah Mitchell" />
            </div>
            <div className="testimonial-content">
              <p className="testimonial-quote">Awake's expertise transformed my vision into success with creativity, precision, and a deep understanding of my goals.</p>
              <div className="testimonial-author">
                <h4>Sarah Mitchell</h4>
                <p>Founder of Chipsland</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="testimonial-card testimonial-stats"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="testimonial-label-dark">FACTS & NUMBERS</span>
            <div className="stats-content">
              <motion.h3 
                className="stats-number"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              >
                91%
              </motion.h3>
              <p className="stats-text">clients recommend our design services."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
