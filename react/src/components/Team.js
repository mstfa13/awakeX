import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Team.css';

const Team = () => {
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

  const team = [
    { name: 'Logan Dang', role: 'Wordpress Developer', color: 'purple', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=faces' },
    { name: 'Ana Belić', role: 'Social Media Specialist', color: 'orange', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=faces' },
    { name: 'Brian Hanley', role: 'Product Designer', color: 'yellow', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=faces' },
    { name: 'Darko Stanković', role: 'UI Designer', color: 'blue', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=faces' }
  ];

  return (
    <section className="team" id="team" ref={ref}>
      <div className="team-container">
        <motion.h2 
          ref={titleRef}
          className="team-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span style={{ color: titleColor }}>Meet the creative minds</motion.span><br/>
          <motion.span style={{ color: titleColor }}>be</motion.span><motion.span style={{ color: lightTextColor }}>hind</motion.span> <motion.em style={{ color: lightTextColor }}>our success</motion.em>
        </motion.h2>
        
        <div className="team-grid">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              className="team-member"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <motion.div 
                className={`team-photo team-photo-${member.color}`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img src={member.image} alt={member.name} />
              </motion.div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
