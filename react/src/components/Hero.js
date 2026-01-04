import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-background"></div>
      <motion.div 
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-content">
          <motion.p className="hero-label" variants={itemVariants}>
            H1 heading
          </motion.p>
          <motion.h1 className="hero-title" variants={itemVariants}>
            Building bold brands with<br/><em>thoughtful design</em>
          </motion.h1>
          <motion.p className="hero-description" variants={itemVariants}>
            At Awake, we help small startups tackle the world's biggest challenges with tailored solutions,<br/>
            guiding you from strategy to success in a competitive market.
          </motion.p>
          
          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.a 
              href="#contact" 
              className="get-started-btn"
              whileHover={{ scale: 1.05, boxShadow: "0 6px 30px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
            
            <div className="trust-section">
              <div className="avatars">
                {[32, 44, 67, 85, 68].map((id, index) => (
                  <motion.img
                    key={id}
                    src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${id}.jpg`}
                    alt="Client"
                    className="avatar"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                  />
                ))}
              </div>
              <motion.div 
                className="trust-info"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
              >
                <div className="stars">★★★★★</div>
                <p>Trusted by 200+ clients</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
