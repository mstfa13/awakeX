import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './ServicesCards.css';

const ServicesCards = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const services = [
    { title: 'Brand\nStrategy', color: 'purple', icon: '◇' },
    { title: 'Web\nDevelopment', color: 'pink', icon: '▣' },
    { title: 'Digital\nMarketing', color: 'blue', icon: '▢' },
    { title: 'UI/UX\nDesigning', color: 'orange', icon: '✂' },
    { title: 'Analytics &\nReporting', color: 'green', icon: '📊' }
  ];

  return (
    <section className="services-cards" id="services" ref={ref}>
      <div className="services-cards-container">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            className={`service-card card-${service.color}`}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-card-title">
              {service.title.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br />}
                </React.Fragment>
              ))}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesCards;
