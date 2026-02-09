import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import logo from '../../assets/logo.png';

export function AnimatedLogo() {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    // After 3.5 seconds, trigger the move to top left
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Full screen logo intro with pulsating animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: animationComplete ? 0 : 1,
        }}
        transition={{ 
          opacity: { duration: 1 },
        }}
        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        style={{ 
          display: animationComplete ? 'none' : 'flex',
          background: 'linear-gradient(135deg, #faf8f3 0%, #f4e4b7 50%, #faf8f3 100%)'
        }}
      >
        <motion.img
          src={logo}
          alt="Vee Organics"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: [0.5, 1.1, 1],
          }}
          transition={{ 
            opacity: { duration: 0.8 },
            scale: { 
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }
          }}
          className="w-[450px] max-w-[85vw]"
        />
      </motion.div>

      {/* Top left logo after animation */}
      <motion.div
        initial={{ opacity: 0, x: -100, y: -100 }}
        animate={{ 
          opacity: animationComplete ? 1 : 0,
          x: animationComplete ? 0 : -100,
          y: animationComplete ? 0 : -100,
        }}
        transition={{ 
          duration: 1,
          ease: "easeOut"
        }}
        className="fixed top-6 left-6 z-40 cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <img
          src={logo}
          alt="Vee Organics"
          className="w-32 md:w-40 drop-shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </motion.div>
    </>
  );
}
