import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Brands.css';

const Brands = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const brands = [
    { name: 'logoipsum', icon: '◎' },
    { name: 'Logoipsum', icon: '⊕' },
    { name: 'Logoipsum University', icon: '▣' },
    { name: 'Logoipsum', icon: '✦' },
    { name: 'logoipsum', icon: '△' },
    { name: 'logoipsum', icon: '◉' },
    { name: 'Logoipsum', icon: '⊖' }
  ];

  return (
    <section className="brands" ref={ref}>
      <motion.p 
        className="brands-label"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Loved by 100,00+ big and small brands around the worlds
      </motion.p>
      <div className="brands-logos">
        {brands.map((brand, index) => (
          <motion.div
            key={index}
            className="brand-logo"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.1 }}
          >
            <span className="brand-icon">{brand.icon}</span>
            <span>{brand.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Brands;
