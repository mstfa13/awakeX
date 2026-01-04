import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Stats.css';

const AnimatedNumber = ({ target, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, target]);

  return <span>{count}</span>;
};

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  const stats = [
    { number: 40, label: 'Total Projects Completed' },
    { number: 15, label: 'Years of Experience' },
    { number: 12, label: 'Design Awards' }
  ];

  return (
    <section className="stats" ref={ref}>
      <div className="stats-container">
        {stats.map((stat, index) => (
          <React.Fragment key={stat.label}>
            <motion.div
              className="stat-item"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="stat-number">
                <sup>+</sup>
                <AnimatedNumber target={stat.number} inView={inView} />
              </div>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
            {index < stats.length - 1 && <div className="stat-divider" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default Stats;
