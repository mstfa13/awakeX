import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="black"/>
                <path d="M2 17L12 22L22 17" stroke="black" strokeWidth="2"/>
                <path d="M2 12L12 17L22 12" stroke="black" strokeWidth="2"/>
              </svg>
              <span>Awake</span>
            </div>
            <p className="footer-tagline">Empowering businesses with innovative solutions. Let's create something amazing together.</p>
            <div className="footer-social">
              {['X', 'in', '📷', '😊'].map((icon, i) => (
                <motion.a 
                  key={i} 
                  href="#" 
                  className="social-link"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <div className="footer-links">
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4>Sitemap</h4>
              <ul>
                {['About us', 'Work', 'Services', 'Pricing'].map(link => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4>Other Pages</h4>
              <ul>
                {['Contact Us', 'Error 404'].map(link => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4>Contact Details</h4>
              <ul className="contact-list">
                <li>81 Rivington Street London<br/>EC2A 3AY</li>
                <li>hello@awake.agnecy</li>
                <li>0105 192 3556</li>
              </ul>
            </motion.div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">©2025 Awake. All Rights Reserved. Powered by Webflow</p>
          <div className="footer-bottom-links">
            {['Style Guide', 'Licenses', 'Changelog'].map(link => (
              <motion.a 
                key={link} 
                href="#"
                whileHover={{ color: '#1a1a1a' }}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
