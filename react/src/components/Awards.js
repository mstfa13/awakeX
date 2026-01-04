import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Awards.css';

const Awards = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const awards = [
    {
      title: 'Webflow Awards',
      description: 'Celebrated for cutting-edge interaction design and seamless user experiences.',
      year: '2025',
      icon: 'W'
    },
    {
      title: 'Dribbble Awards',
      description: 'Recognized for creative excellence and innovative design solutions',
      year: '2024',
      icon: '●'
    },
    {
      title: 'awwwards Awards',
      description: 'Honored with the Best Website Design for creativity, usability, and innovation.',
      year: '2023',
      icon: '◇'
    }
  ];

  return (
    <section className="awards" id="awards" ref={ref}>
      <div className="awards-container">
        <motion.h2 
          className="awards-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-dark">Accolades and achievements</span><br/>
          <span className="text-dark">celebration our</span> <em className="text-light">design excellence</em>
        </motion.h2>
        
        <div className="awards-grid">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              className="award-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <div className="award-icon">{award.icon}</div>
              <div className="award-content">
                <span className="award-label">{award.title}</span>
                <p className="award-description">{award.description}</p>
              </div>
              <span className="award-year">{award.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
