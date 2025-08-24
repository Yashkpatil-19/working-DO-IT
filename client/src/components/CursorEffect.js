import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const CursorEffect = () => {
  const cursorRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const updateCursor = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      
      cursorX += dx * 0.1;
      cursorY += dy * 0.1;
      
      if (cursor) {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Create particle effect
      createParticle(e.clientX, e.clientY);
    };

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.className = 'cursor-particle';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      
      document.body.appendChild(particle);
      
      // Animate particle
      const animation = particle.animate([
        { 
          transform: 'scale(1)',
          opacity: 1
        },
        { 
          transform: 'scale(0)',
          opacity: 0
        }
      ], {
        duration: 600,
        easing: 'ease-out'
      });
      
      animation.onfinish = () => {
        document.body.removeChild(particle);
      };
      
      particlesRef.current.push(particle);
    };

    const handleMouseEnter = () => {
      if (cursor) {
        cursor.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      if (cursor) {
        cursor.style.opacity = '0';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const animationLoop = () => {
      updateCursor();
      requestAnimationFrame(animationLoop);
    };
    animationLoop();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      // Clean up particles
      particlesRef.current.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
    };
  }, []);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="custom-cursor"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      <style jsx>{`
        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          transition: transform 0.1s ease;
        }
        
        .cursor-particle {
          position: fixed;
          width: 4px;
          height: 4px;
          background: #667eea;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
        }
      `}</style>
    </>
  );
};

export default CursorEffect;
