import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Transform.css';

const Transform = () => {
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
  const lightTextColor = useTransform(scrollYProgress, [0, 1], ["#e5e7eb", "#999"]);

  return (
    <section className="transform" id="work" ref={ref}>
      <div className="transform-container">
        <motion.h2 
          ref={titleRef}
          className="transform-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span style={{ color: titleColor }}>How we transformed a small</motion.span><br/>
          <motion.span style={{ color: titleColor }}>business's</motion.span> <motion.em style={{ color: lightTextColor }}>online presence</motion.em>
        </motion.h2>
      </div>
    </section>
  );
};

export default Transform;
