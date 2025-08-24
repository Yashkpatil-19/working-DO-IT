import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-Time Sync",
      description: "See changes instantly across all connected devices"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborative",
      description: "Work together with your team in real-time"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Simple & Fast",
      description: "Clean interface with powerful functionality"
    }
  ];

  return (
    <div className="landing-page">
      <div className="hero-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <h1 className="hero-title">
            Real-Time
            <span className="gradient-text"> Todo App</span>
          </h1>
          <p className="hero-subtitle">
            Experience the future of collaborative task management. 
            Create, update, and sync todos across all your devices in real-time.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-actions"
          >
            <Link to="/todo">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cta-button"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hero-visual"
        >
          <div className="floating-card">
            <div className="card-header">
              <div className="card-dots">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
              </div>
            </div>
            <div className="card-content">
              <div className="todo-item completed">
                <span className="checkmark">✓</span>
                <span className="todo-text">Welcome to Real-Time Todo App!</span>
              </div>
              <div className="todo-item">
                <span className="checkmark"></span>
                <span className="todo-text">Add your first todo item</span>
              </div>
              <div className="todo-item">
                <span className="checkmark"></span>
                <span className="todo-text">Experience real-time sync</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="features-section"
      >
        <h2 className="features-title">Why Choose Our Todo App?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              className="feature-card"
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="tech-section"
      >
        <h2 className="tech-title">Built with Modern Technologies</h2>
        <div className="tech-stack">
          <div className="tech-item">React</div>
          <div className="tech-item">Node.js</div>
          <div className="tech-item">Express</div>
          <div className="tech-item">Socket.IO</div>
          <div className="tech-item">Framer Motion</div>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
