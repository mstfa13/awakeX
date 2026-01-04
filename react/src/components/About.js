import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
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

  const tags = [
    { name: 'Creativity', color: 'orange', icon: '✂' },
    { name: 'Innovation', color: 'purple', icon: '✦' },
    { name: 'Strategy', color: 'coral', icon: '⊕' }
  ];

  return (
    <section className="about" id="about-us" ref={ref}>
      <div className="about-container">
        <motion.h2 
          ref={titleRef}
          className="about-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ color: titleColor }}
        >
          Crafting exceptional, well experienced & technology<br/>
          driven strategies to drive <motion.span style={{ color: lightTextColor }}>impactful results with</motion.span>
        </motion.h2>
        <div className="about-tags">
          {tags.map((tag, index) => (
            <motion.span
              key={tag.name}
              className={`tag tag-${tag.color}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <span className="tag-icon">{tag.icon}</span>
              {tag.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
