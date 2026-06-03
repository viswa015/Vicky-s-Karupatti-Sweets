import React, { useState } from 'react';
import { Contact } from '../components/Contact';
import { motion } from 'framer-motion';
import { ThreeBackground } from '../components/ThreeBackground';
import { Play, Sparkles } from 'lucide-react';

import contactHeroImg from '../assets/contactimage.png';
import distributorVideo from '../assets/distributor.mp4';
import probgImg from '../assets/probg.jpg';

export const ContactPage: React.FC = () => {
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  return (
    <div className="bg-[#150D0D] dark:bg-[#150D0D] text-white min-h-screen relative overflow-hidden transition-colors duration-500">

      {/* Page Header with Animated Background Image */}
      <div className="relative py-28 px-4 text-center border-b border-[#E6A817]/20 overflow-hidden bg-black flex items-center justify-center min-h-[300px]">

        {/* Continuous slow zoom background */}
        <motion.div
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.12, opacity: 0.95 }}
          transition={{
            scale: { duration: 8, ease: 'linear', repeat: Infinity, repeatType: 'mirror' },
            opacity: { duration: 1.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${contactHeroImg})` }}
        />

        {/* Glassmorphic overlay - Lighter for high background visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60 z-10 backdrop-blur-[0.5px]" />

        {/* Kolam pattern */}
        <div className="absolute inset-0 opacity-20 bg-kolam pointer-events-none z-10" />

        {/* 3D Interactive Three.js Golden Particles constellation */}
        <ThreeBackground />

        {/* Centered content */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto px-4">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <span className="text-[10px] font-extrabold tracking-widest text-[#E6A817] uppercase bg-black/55 px-4 py-2 rounded-full border border-[#E6A817]/30 backdrop-blur-md shadow-md">
              Connect With Vicky Sweets
            </span>
          </motion.div>

          {/* Title — each word from a different angle */}
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight drop-shadow-lg leading-tight">
            {/* "Contact" — swoops from bottom-left */}
            <motion.span
              initial={{ opacity: 0, x: -80, y: 40, rotate: -18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.3 }}
              className="inline-block text-[#FFF4D6]"
            >
              Contact
            </motion.span>

            <span className="inline-block w-4" />

            {/* "&" — pops from center */}
            <motion.span
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 10, stiffness: 150, delay: 0.48 }}
              className="inline-block text-[#E6A817]"
            >
              &amp;
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Support" — swoops from bottom-right */}
            <motion.span
              initial={{ opacity: 0, x: 80, y: 40, rotate: 18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.64 }}
              className="inline-block text-[#FFF4D6]"
            >
              Support
            </motion.span>
          </h1>

          {/* Tamil subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
            className="text-sm md:text-base font-bold text-[#E6A817] font-tamil mt-4 drop-shadow-md tracking-wide"
          >
            எங்களை எப்போது வேண்டுமானாலும் தொடர்பு கொள்ளுங்கள் – உதவக் காத்திருக்கிறோம்.
          </motion.p>

        </div>
      </div>

      {/* Distributor Video Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 overflow-hidden relative border-y border-[#E6A817]/20">
        
        {/* Custom text shine style for colorful header animation */}
        <style>{`
          @keyframes textShine {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
          .vfx-distributor-shine {
            background: linear-gradient(
              to right, 
              #6B1F1F 15%, 
              #E6A817 35%, 
              #DC2626 50%, 
              #E6A817 65%, 
              #6B1F1F 85%
            );
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            animation: textShine 4s linear infinite;
          }
          .dark .vfx-distributor-shine {
            background: linear-gradient(
              to right, 
              #E6A817 15%, 
              #FFF4D6 35%, 
              #DC2626 50%, 
              #FFF4D6 65%, 
              #E6A817 85%
            );
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
          }
        `}</style>

        {/* Beautiful Watercolor Background Image (probg.jpg) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 0.9, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${probgImg})` }}
        />

        {/* Soft elegant glassmorphic overlay to blend background content */}
        <div className="absolute inset-0 bg-white/50 dark:bg-[#150D0D]/85 z-0 backdrop-blur-[1px]" />

        {/* Traditional Kolam background texture */}
        <div className="absolute inset-0 opacity-[0.05] bg-kolam pointer-events-none z-0" />

        {/* Ambient background glows */}
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-[#E6A817]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#6B1F1F]/20 rounded-full blur-[100px] pointer-events-none" />

        {/* Floating golden spark particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -40, 0],
              opacity: [0.15, 0.5, 0.15],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.6
            }}
            className="absolute rounded-full bg-[#E6A817] pointer-events-none"
            style={{
              width: 3 + i * 2,
              height: 3 + i * 2,
              top: `${15 + i * 14}%`,
              left: `${8 + i * 15}%`,
              filter: "blur(0.5px)"
            }}
          />
        ))}
        
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          {/* Header elements matching the user screenshot layout style */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-center"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <Play size={14} className="text-[#6B1F1F] dark:text-[#E6A817]" />
              <span className="text-[10px] font-extrabold tracking-[0.25em] text-[#6B1F1F] dark:text-[#E6A817] uppercase">
                Our Network
              </span>
              <Play size={14} className="text-[#6B1F1F] dark:text-[#E6A817] rotate-180" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-serif vfx-distributor-shine tracking-tight pb-2">
              Vicky Sweets Distribution Network
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#614D4D] dark:text-[#FFF4D6]/85 font-tamil max-w-xl mx-auto font-medium">
              எங்கள் தரமான தயாரிப்புகளை உங்கள் பகுதிகளுக்கு கொண்டு சேர்க்கும் விநியோக நெட்வொர்க்.
            </p>
          </motion.div>

          {/* Centered, rounded video container cards matching products page */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[20px] sm:rounded-[28px] border border-[#E6A817]/20 shadow-[0_0_60px_rgba(230,168,23,0.12)] bg-black mx-auto overflow-hidden group"
          >
            {/* Spinning decorative glow behind the video */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 bg-gradient-to-tr from-[#E6A817]/20 via-[#6B1F1F]/20 to-[#E6A817]/30 rounded-[32px] blur-xl opacity-75 dark:opacity-50 pointer-events-none z-0"
            />

            {/* Corner Decorative Ornaments */}
            <div className="absolute -top-6 -left-6 z-20 pointer-events-none hidden sm:block">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 90, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="p-2.5 bg-[#FFF4D6] dark:bg-[#1F1212] rounded-full border border-[#E6A817]/30 shadow-md text-[#E6A817] flex items-center justify-center"
              >
                <Sparkles size={18} className="animate-pulse" />
              </motion.div>
            </div>

            <div className="absolute -bottom-6 -right-6 z-20 pointer-events-none hidden sm:block">
              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -90, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="p-2.5 bg-[#FFF4D6] dark:bg-[#1F1212] rounded-full border border-[#E6A817]/30 shadow-md text-[#6B1F1F] dark:text-[#E6A817] flex items-center justify-center"
              >
                <Sparkles size={18} className="animate-pulse" />
              </motion.div>
            </div>

            {/* Glowing border overlay */}
            <motion.div
              animate={{
                borderColor: [
                  "rgba(230, 168, 23, 0.25)",
                  "rgba(230, 168, 23, 0.65)",
                  "rgba(230, 168, 23, 0.25)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-[20px] sm:rounded-[28px] border-2 pointer-events-none z-20"
            />

            {/* Video player using object-cover to fit container perfectly - Height increased slightly */}
            <video
              ref={(el) => {
                if (el) {
                  el.setAttribute('muted', 'true');
                  el.defaultMuted = true;
                  el.muted = true;
                }
              }}
              src={distributorVideo}
              autoPlay
              muted
              loop
              playsInline
              onPause={(e) => {
                e.currentTarget.play().catch(() => {});
              }}
              className="w-full max-h-[420px] md:max-h-[550px] object-cover rounded-[20px] sm:rounded-[28px] relative z-10 bg-black"
            />
            
            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-20" />
          </motion.div>
        </div>
      </section>

      {/* Main Contact Component - Seamless background transition */}
      <div className="relative overflow-hidden bg-white dark:bg-[#150D0D] transition-colors duration-500">
        <Contact />
      </div>

    </div>
  );
};
