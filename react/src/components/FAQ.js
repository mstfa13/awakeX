import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './FAQ.css';

const FAQ = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const [openIndex, setOpenIndex] = useState(null);

  const titleRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start 0.9", "start 0.3"]
  });
  const titleColor = useTransform(scrollYProgress, [0, 1], ["#d1d5db", "#1a1a1a"]);
  const lightTextColor = useTransform(scrollYProgress, [0, 1], ["#e5e7eb", "#999"]);

  const faqs = [
    { question: 'What services does Awake Agency offer?', answer: 'We offer a comprehensive range of design services including brand strategy, web development, UI/UX design, digital marketing, and analytics reporting.' },
    { question: 'How long does a typical project take?', answer: 'Project timelines vary based on scope and complexity. A typical branding project takes 4-6 weeks, while web development projects range from 8-12 weeks.' },
    { question: 'How is pricing structured at Awake Agency?', answer: 'We offer flexible pricing models including monthly retainers and project-based pricing. Our Starter plan begins at $2,500/month and Pro plan at $3,500/month.' },
    { question: 'Do you offer ongoing support after project completion?', answer: 'Yes! We provide ongoing support and maintenance packages to ensure your digital assets remain up-to-date and performing optimally.' },
    { question: 'How often will I receive updates on my project?', answer: 'We provide regular updates through scheduled check-ins, typically 2-4 times per month depending on your plan, plus access to our project management dashboard.' },
    { question: 'How do I get started with Awake Agency?', answer: 'Simply click the "Let\'s Collaborate" button to schedule a discovery call. We\'ll discuss your needs and create a tailored proposal for your project.' }
  ];

  return (
    <section className="faq" ref={ref}>
      <div className="faq-container">
        <motion.h2 
          ref={titleRef}
          className="faq-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span style={{ color: titleColor }}>Got questions?</motion.span><br/>
          <motion.span style={{ color: titleColor }}>We've got</motion.span> <motion.em style={{ color: lightTextColor }}>answers</motion.em>
        </motion.h2>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <button 
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span>{faq.question}</span>
                <motion.svg 
                  className="faq-icon" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </motion.svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
