import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react';
import vconfirmImg from '../assets/vconfirm.png';
import { ThreeBackground } from './ThreeBackground';

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-6 lg:py-12 transition-colors duration-500"
    >
      {/* Background Image vconfirm.png - 100% CLEAR, BRIGHT, AND FULLY VISIBLE! */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 transform scale-105" 
        style={{ backgroundImage: `url(${vconfirmImg})` }}
      />
      
      {/* Horizontal Gradient Overlay: Deep dark on the left for direct text contrast, completely transparent on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent pointer-events-none" />

      {/* 3D Interactive Three.js Golden Particles constellation */}
      <ThreeBackground />

      {/* Decorative Traditional Tamil Village Silhouette (soft overlay) */}
      <div className="absolute bottom-0 left-0 w-full h-[25%] pointer-events-none opacity-20 transition-opacity duration-500">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-full text-[#E6A817]/25"
          preserveAspectRatio="none"
        >
          <path
            d="M 0,200 L 0,170 Q 15,160 30,170 L 60,170 Q 75,150 90,170 L 140,170 L 160,150 L 180,170 L 250,170 Q 280,140 310,170 L 370,170 L 400,145 L 430,170 L 520,170 Q 545,155 570,170 L 680,170 L 710,135 L 740,170 L 850,170 L 890,140 L 930,170 L 1050,170 Q 1080,145 1110,170 L 1200,170 L 1230,140 L 1260,170 L 1440,170 L 1440,200 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8 lg:py-16">
        
        {/* Left Column: Majestic text contents sitting directly on the background gradient (Glassmorphism removed) */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center">
          {/* Small badge with Premium Multi-Stage Animations */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ 
              opacity: 1, 
              y: [0, -4, 0] // Continuous breathing float effect
            }}
            transition={{ 
              opacity: { duration: 0.8 },
              y: { 
                repeat: Infinity, 
                duration: 4, 
                ease: "easeInOut" 
              }
            }}
            className="inline-flex items-center justify-center lg:justify-start mb-6 select-none"
          >
            {/* Glowing Text with tracking expand and subtle gradient underline */}
            <motion.span 
              initial={{ letterSpacing: "0.1em", opacity: 0 }}
              animate={{ letterSpacing: "0.2em", opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="text-[#E6A817] font-black text-xs uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] relative py-0.5"
            >
              • Heritage Tamil Sweets Shop •
              <motion.span 
                className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E6A817] to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
              />
            </motion.span>
          </motion.div>

          {/* Main Heading in Tamil (Noto Sans Tamil) & English */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-5xl md:text-6xl font-black font-tamil tracking-wide leading-tight text-[#FFF4D6] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
          >
            மூன்று தலைமுறைகளாக <br className="hidden sm:inline" />
            தொடரும் <span className="text-[#E6A817] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">பாரம்பரிய சுவை</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 text-base sm:text-xl font-medium font-sans text-white/95 max-w-2xl mx-auto lg:mx-0 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
          >
            இயற்கை மூலப்பொருட்கள், சுத்தமான கருப்பட்டி மற்றும் பாரம்பரிய முறையில் தயாரிக்கப்படும் உயர்தர ஸ்நாக்ஸ்.
          </motion.p>

          {/* Brand Guarantee Description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-sm font-bold text-[#E6A817] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
          >
            <ShieldCheck size={18} className="text-[#E6A817]" />
            <span>சுவை, சுத்தம், தரம் – எதிலும் சமரசம் இல்லை.</span>
          </motion.div>

          {/* Premium Interactive Call-to-Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => handleScrollTo('#products')}
              className="w-full sm:w-auto px-8 py-4 rounded-[20px] bg-[#E6A817] hover:bg-[#F4B400] text-[#2A1A1A] font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer gold-shine-effect shadow-md"
            >
              <span>Explore Products</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleScrollTo('#contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-[20px] border-2 border-white/40 hover:bg-white/10 text-white font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-1 cursor-pointer shadow-md"
            >
              Contact Us
            </button>
          </motion.div>
        </div>

        {/* Right Column: Kept as a beautiful empty viewport spacer on desktop so the jaggery sweets background image is fully displayed, hidden on mobile */}
        <div className="lg:col-span-5 hidden lg:block lg:h-full pointer-events-none" />

      </div>

      {/* Floating Scroll Indicator Button */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <button
          onClick={() => handleScrollTo('#about')}
          className="p-2 rounded-full bg-white/20 hover:bg-white/40 dark:bg-black/10 dark:hover:bg-black/20 text-white transition-colors duration-300 animate-bounce cursor-pointer border border-white/5"
          aria-label="Scroll down"
        >
          <ChevronDown size={24} />
        </button>
      </div>
    </section>
  );
};
