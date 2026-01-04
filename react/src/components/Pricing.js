import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Pricing.css';

const Pricing = () => {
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

  const plans = [
    {
      name: 'Starter',
      description: 'For companies who need design support. One request at a time',
      price: '$2500',
      type: 'starter',
      features: [
        'Design Updates Every 2 Days',
        'Mid-level Designer',
        'SEO optimization',
        'Monthly analytics',
        '2x Calls Per Month',
        'License free assets'
      ]
    },
    {
      name: 'Pro',
      description: '2x the speed. Great for an MVP, Web App or complex problem',
      price: '$3500',
      type: 'pro',
      features: [
        'Design Updates Daily',
        'Senior-level Designer',
        'AI Advisory Framework',
        'Full-service Creative Team',
        '4x Calls Per Month',
        'License free assets'
      ]
    }
  ];

  return (
    <section className="pricing" id="pricing" ref={ref}>
      <div className="pricing-container">
        <motion.h2 
          ref={titleRef}
          className="pricing-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span style={{ color: titleColor }}>Pick the plan that fits</motion.span><br/>
          <motion.span style={{ color: titleColor }}>your</motion.span> <motion.em style={{ color: lightTextColor }}>start-up</motion.em>
        </motion.h2>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`pricing-card pricing-${plan.type}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="pricing-left">
                <span className={`plan-badge plan-badge-${plan.type === 'starter' ? 'dark' : 'light'}`}>
                  {plan.name}
                </span>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price">
                  <span className="price">{plan.price}</span><span className="period">/month</span>
                </div>
                <motion.a 
                  href="#contact" 
                  className={`plan-btn plan-btn-${plan.type === 'starter' ? 'dark' : 'yellow'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Let's Collaborate
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.a>
              </div>
              <div className="pricing-right">
                <h4 className="features-title">Features</h4>
                <ul className="features-list">
                  {plan.features.map((feature, i) => (
                    <motion.li 
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    >
                      <span className="check">✓</span> {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
