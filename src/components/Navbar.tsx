import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleOrderClick = () => {
    setIsMobileMenuOpen(false);
    navigate('/contact');
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-700 ${
          isScrolled
            ? 'bg-[#FFF4D6]/90 dark:bg-[#150D0D]/90 backdrop-blur-xl py-2 shadow-2xl border-b-2 border-[#E6A817]/40 dark:border-[#E6A817]/30'
            : 'bg-transparent py-3'
        }`}
      >
        {/* Decorative Top Gold Thin Border */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#6B1F1F] via-[#E6A817] to-[#8B5A2B] dark:from-[#4A1313] dark:via-[#E6A817] dark:to-[#8B5A2B]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            
            {/* Logo with Spin/Glow Interactive Group */}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5 group relative"
            >
              <div className="relative">
                <Logo size={58} className="w-[58px] h-[58px] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105" />
                {/* Gold Sparkle Badge on top of logo */}
                <div className="absolute -top-0.5 -right-0.5 p-0.5 bg-[#E6A817] dark:bg-[#6B1F1F] text-white dark:text-[#E6A817] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 shadow">
                  <Sparkles size={9} className="animate-spin-slow" />
                </div>
              </div>
              
              <div className="flex flex-col text-left">
                <span className="font-serif font-black text-2xl tracking-widest text-[#6B1F1F] dark:text-[#E6A817] transition-colors duration-300 group-hover:text-[#4A1313] dark:group-hover:text-[#F4B400] drop-shadow-sm">
                  விக்கி'S
                </span>
                <span className="text-[10px] uppercase font-black tracking-[0.25em] text-[#8B5A2B] dark:text-[#FFF4D6]/70 mt-0.5 border-t border-[#6B1F1F]/10 dark:border-[#FFF4D6]/10 pt-0.5">
                  கருப்பட்டி ஸ்நாக்ஸ்
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links with Framer Motion Sliding Pill */}
            <div className="hidden lg:flex items-center space-x-1 bg-white/20 dark:bg-black/10 p-0.5 rounded-full border border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 backdrop-blur-sm">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2 text-xs font-black tracking-[0.15em] uppercase transition-colors duration-300 ${
                      isActive 
                        ? 'text-[#FFF4D6] dark:text-[#150D0D]' 
                        : 'text-[#2A1A1A] dark:text-[#FFF4D6] hover:text-[#6B1F1F] dark:hover:text-[#E6A817]'
                    }`}
                  >
                    <span>{link.name}</span>
                    
                    {/* Sliding active pill backdrop */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBackground"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-[#6B1F1F] dark:bg-[#E6A817] rounded-full -z-10 shadow-lg border border-[#E6A817]/20 dark:border-white/10"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons (Glowing Order CTA) */}
            <div className="hidden sm:flex items-center gap-4">
              {/* Waving Golden Halo Button */}
              <motion.button
                onClick={handleOrderClick}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="relative overflow-hidden px-5 py-2.5 rounded-full text-white hover:text-[#1A0D0D] font-black text-[11px] tracking-[0.2em] uppercase shadow-[0_4px_25px_rgba(230,168,23,0.4)] border border-[#E6A817]/40 flex items-center gap-2 cursor-pointer z-10 gold-shimmer-btn"
              >
                {/* Continuous background shimmer styles */}
                <style>{`
                  @keyframes goldFlow {
                    0% { background-position: 0% center; }
                    100% { background-position: -200% center; }
                  }
                  .gold-shimmer-btn {
                    background: linear-gradient(115deg, #6B1F1F 0%, #8B2C2C 25%, #E6A817 50%, #8B2C2C 75%, #6B1F1F 100%);
                    background-size: 200% auto;
                    animation: goldFlow 4s linear infinite;
                    transition: color 0.3s ease, border-color 0.3s ease;
                  }
                  .gold-shimmer-btn:hover {
                    background: linear-gradient(115deg, #E6A817 0%, #FFF4D6 25%, #F4B400 50%, #FFF4D6 75%, #E6A817 100%);
                    background-size: 200% auto;
                    animation: goldFlow 2s linear infinite;
                    border-color: #FFF4D6;
                  }
                  @keyframes buttonSweep {
                    0% { left: -150%; }
                    30%, 100% { left: 200%; }
                  }
                  .btn-sweep {
                    animation: buttonSweep 3.5s infinite cubic-bezier(0.4, 0, 0.2, 1);
                  }
                  @keyframes pulseGlow {
                    0%, 100% { transform: scale(1); opacity: 0.45; }
                    50% { transform: scale(1.18); opacity: 0.85; }
                  }
                `}</style>

                {/* Glowing halo behind */}
                <span 
                  className="absolute inset-0 rounded-full bg-[#E6A817]/45 blur-md pointer-events-none -z-10" 
                  style={{ animation: 'pulseGlow 2s infinite ease-in-out' }}
                />

                <ShoppingBag size={13} className="animate-pulse" />
                <span>Order Now</span>
                
                {/* Shiny reflection line */}
                <span className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#FFF4D6]/70 to-transparent skew-x-[25deg] btn-sweep pointer-events-none" />
              </motion.button>
            </div>

            {/* Mobile hamburger button */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full bg-[#FFF4D6] dark:bg-[#4A1313] text-[#6B1F1F] dark:text-[#E6A817] hover:bg-[#6B1F1F] hover:text-white dark:hover:bg-[#E6A817] dark:hover:text-[#2A1A1A] transition-all duration-300 border border-[#6B1F1F]/10 dark:border-[#E6A817]/25 shadow"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay with custom motion slide */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Mobile Sidebar */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-80 h-fit bg-[#FFF4D6] dark:bg-[#150D0D] shadow-2xl z-[10000] lg:hidden flex flex-col border-l border-b border-[#6B1F1F]/15 dark:border-[#E6A817]/25 rounded-bl-[24px] pb-6"
            >
              {/* Header inside drawer */}
              <div className="flex items-center justify-between p-6 border-b border-[#6B1F1F]/10 dark:border-[#E6A817]/10 bg-white/20 dark:bg-black/10">
                <div className="flex items-center gap-2">
                  <Logo size={46} className="w-[46px] h-[46px]" />
                  <span className="font-serif font-black text-lg tracking-wider text-[#6B1F1F] dark:text-[#E6A817]">
                    VST Sweets
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-[#6B1F1F] dark:text-[#E6A817] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links inside drawer */}
              <div className="flex-1 px-4 py-5 overflow-y-auto space-y-2 text-left flex flex-col">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`relative block text-sm font-bold uppercase tracking-wider py-2 px-3 rounded-[8px] border-b border-black/5 dark:border-white/5 transition-all duration-300 ${
                        isActive 
                          ? 'bg-[#6B1F1F] dark:bg-[#E6A817] text-[#FFF4D6] dark:text-[#150D0D] shadow-md' 
                          : 'text-[#2A1A1A] dark:text-[#FFF4D6] hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                {/* Compact Order Now Button next to/after Contact */}
                <div className="pt-4 px-3 flex justify-center w-full">
                  <motion.button
                    onClick={handleOrderClick}
                    whileTap={{ scale: 0.95 }}
                    className="relative overflow-hidden w-fit px-6 py-2.5 rounded-full text-white dark:text-[#2A1A1A] font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-[#E6A817]/25 gold-shimmer-btn"
                  >
                    <ShoppingBag size={14} className="animate-pulse" />
                    <span>Order Now</span>
                    <span className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-[#FFF4D6]/70 to-transparent skew-x-[25deg] btn-sweep pointer-events-none" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
