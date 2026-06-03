import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import pamphletImg from '../assets/1paamplet.png';

export const PamphletPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Only trigger once per session
    if (isDismissed) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerPoint = window.innerHeight * 0.45;

      if (scrollY > triggerPoint && !isDismissed) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleClose = () => {
    setIsVisible(false);
    // Small delay to let exit animation finish, then mark dismissed
    setTimeout(() => setIsDismissed(true), 600);
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Pamphlet container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 120, rotateX: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 80, rotateX: -15 }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 22,
              mass: 1.2,
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
          >
            <div className="relative pointer-events-auto max-w-lg w-full" style={{ perspective: '1200px' }}>
              {/* Outer glow ring */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -inset-3 rounded-2xl opacity-60 blur-xl"
                style={{
                  background: 'linear-gradient(135deg, #E6A817 0%, #6B1F1F 50%, #E6A817 100%)',
                }}
              />

              {/* Main card */}
              <motion.div
                initial={{ boxShadow: '0 0 0 rgba(230,168,23,0)' }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(230,168,23,0.2)',
                    '0 0 40px rgba(230,168,23,0.4)',
                    '0 0 20px rgba(230,168,23,0.2)',
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative rounded-2xl overflow-hidden bg-[#FFF4D6] dark:bg-[#1A0F0F] border-2 border-[#E6A817]/50"
              >
                {/* Close button */}
                <motion.button
                  onClick={handleClose}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
                  whileHover={{ scale: 1.15, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-[#6B1F1F] hover:bg-[#4A1313] dark:bg-[#E6A817] dark:hover:bg-[#F4B400] text-white dark:text-[#2A1A1A] shadow-lg transition-colors duration-200 cursor-pointer"
                  aria-label="Close pamphlet"
                >
                  <X size={18} strokeWidth={2.5} />
                </motion.button>

                {/* Decorative corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#E6A817]/40 rounded-tl-2xl pointer-events-none" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#E6A817]/40 rounded-tr-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#E6A817]/40 rounded-bl-2xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#E6A817]/40 rounded-br-2xl pointer-events-none" />

                {/* Image with shimmer overlay */}
                <div className="relative overflow-hidden w-full" style={{ aspectRatio: '1 / 1' }}>
                  <motion.img
                    src={pamphletImg}
                    alt="Why Divine Palm Jaggery — Process from palm tree to karupatti"
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ filter: 'brightness(0.7) blur(4px)' }}
                    animate={{ filter: 'brightness(1) blur(0px)' }}
                    transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
                  />

                  {/* Animated shimmer sweep */}
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{
                      delay: 0.8,
                      duration: 1.5,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatDelay: 4,
                    }}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(105deg, transparent 40%, rgba(255,244,214,0.35) 50%, transparent 60%)',
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating particles around the card */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 0.7, 0],
                    scale: [0, 1, 0],
                    x: [0, (i % 2 === 0 ? 1 : -1) * (20 + i * 12)],
                    y: [0, -(30 + i * 15)],
                  }}
                  transition={{
                    delay: 0.6 + i * 0.15,
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3 + i * 0.5,
                    ease: 'easeOut',
                  }}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: 4 + i * 1.5,
                    height: 4 + i * 1.5,
                    background: i % 2 === 0 ? '#E6A817' : '#FFF4D6',
                    top: `${20 + i * 12}%`,
                    left: i % 2 === 0 ? '-8px' : 'auto',
                    right: i % 2 !== 0 ? '-8px' : 'auto',
                    filter: 'blur(0.5px)',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
