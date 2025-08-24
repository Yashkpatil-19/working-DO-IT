import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import TodoPage from './pages/TodoPage';
import CursorEffect from './components/CursorEffect';
import './styles.css';

function App() {
  return (
    <Router>
      <div className="App">
        <CursorEffect />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/todo" element={<TodoPage />} />
          </Routes>
        </motion.div>
      </div>
    </Router>
  );
}

export default App;
