import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Portfolio.css';

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const projects = [
    {
      title: 'FlowBank',
      tags: ['UX Research', 'Interface Design'],
      type: 'flowbank'
    },
    {
      title: 'Academy.co',
      tags: ['Product Design', 'Interaction Design'],
      type: 'academy'
    },
    {
      title: 'Genome',
      tags: ['Brand identity design', 'UX Research'],
      image: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&h=400&fit=crop'
    },
    {
      title: 'Hotto',
      tags: ['Visual Story telling', 'Web & Mobile Design'],
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&h=400&fit=crop'
    }
  ];

  return (
    <section className="portfolio" ref={ref}>
      <div className="portfolio-container">
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="portfolio-item"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <motion.div 
                className={`portfolio-image portfolio-image-${project.type || 'default'}`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : project.type === 'flowbank' ? (
                  <FlowBankMockup />
                ) : project.type === 'academy' ? (
                  <AcademyMockup />
                ) : null}
              </motion.div>
              <div className="portfolio-info">
                <h3 className="portfolio-title">{project.title}</h3>
                <div className="portfolio-tags">
                  {project.tags.map(tag => (
                    <motion.span 
                      key={tag} 
                      className="portfolio-tag"
                      whileHover={{ scale: 1.05, backgroundColor: '#f5f5f5' }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FlowBankMockup = () => (
  <div className="flowbank-content">
    <div className="flowbank-cards">
      <div className="currency-card">
        <span className="currency-icon">€</span>
        <div className="currency-info">
          <small>Euro</small>
          <span>1,952.00</span>
        </div>
      </div>
      <div className="currency-card">
        <span className="currency-icon currency-blue">£</span>
        <div className="currency-info">
          <small>Pound</small>
          <span>2,374.00</span>
        </div>
      </div>
      <div className="currency-card">
        <span className="currency-icon currency-pink">₣</span>
        <div className="currency-info">
          <small>Swiss</small>
          <span>3,156.05</span>
        </div>
      </div>
    </div>
    <div className="phone-mockup">
      <div className="phone-screen">
        <div className="phone-balance">
          <p>Market Best</p>
          <h4>$2,101.70</h4>
        </div>
        <div className="phone-keypad">
          {[1,2,3,4,5,6,7,8,9,'.',0,'⌫'].map(key => (
            <div key={key} className="key">{key}</div>
          ))}
        </div>
        <button className="phone-send-btn">Send</button>
      </div>
    </div>
    <div className="usd-card">
      <div className="usd-header">
        <span>USD</span>
      </div>
      <div className="usd-amount">
        <h4>$26,887.09</h4>
        <span className="usd-change">+$421.03</span>
      </div>
    </div>
  </div>
);

const AcademyMockup = () => (
  <div className="academy-content">
    <div className="dashboard-mockup">
      <div className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">◇</span>
          <span>Academy</span>
        </div>
        <nav className="sidebar-nav">
          {['Dashboard', 'Courses', 'Chats', 'Grades', 'Schedule', 'Settings'].map((item, i) => (
            <a key={item} href="#" className={`sidebar-link ${i === 0 ? 'active' : ''}`}>{item}</a>
          ))}
        </nav>
      </div>
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h4>Dashboard</h4>
          <div className="search-bar">🔍 Search</div>
        </div>
        <div className="courses-section">
          <h5>New Courses</h5>
          <div className="course-cards">
            {[
              { name: 'Geography', lessons: 12, color: 'geo' },
              { name: 'JavaScript', lessons: 15, color: 'js' },
              { name: 'Photography', lessons: 8, color: 'photo' }
            ].map(course => (
              <div key={course.name} className={`course-card course-${course.color}`}>
                <div className="course-img"></div>
                <p>{course.name}</p>
                <small>{course.lessons} lessons</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Portfolio;
