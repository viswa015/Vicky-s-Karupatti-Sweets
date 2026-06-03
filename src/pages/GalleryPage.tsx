import React from 'react';
import { Gallery } from '../components/Gallery';
import { motion } from 'framer-motion';
import { ImageGallery } from '../components/ui/carousel-circular-image-gallery';

import galleryHeroImg from '../assets/galleryimage.png';
import galleryBgImg from '../assets/gallerybg.jpg';

export const GalleryPage: React.FC = () => {
  return (
    <div className="bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 min-h-screen">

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
          style={{ backgroundImage: `url(${galleryHeroImg})` }}
        />

        {/* Glassmorphic overlay - Lighter for high background visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60 z-10 backdrop-blur-[0.5px]" />

        {/* Kolam pattern */}
        <div className="absolute inset-0 opacity-20 bg-kolam pointer-events-none z-10" />

        {/* Centered content */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto px-4">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <span className="text-[10px] font-extrabold tracking-widest text-[#E6A817] uppercase bg-black/55 px-4 py-2 rounded-full border border-[#E6A817]/30 backdrop-blur-md shadow-md">
              Visual Brand Heritage
            </span>
          </motion.div>

          {/* Title — each word from a different angle */}
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight drop-shadow-lg leading-tight">
            {/* "Our" — drops from top */}
            <motion.span
              initial={{ opacity: 0, y: -70, scale: 0.4, rotate: 15 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 12, stiffness: 120, delay: 0.3 }}
              className="inline-block text-[#E6A817]"
            >
              Our
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Gallery" — swoops from bottom-left */}
            <motion.span
              initial={{ opacity: 0, x: -80, y: 40, rotate: -18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.46 }}
              className="inline-block text-[#FFF4D6]"
            >
              Gallery
            </motion.span>

            <span className="inline-block w-4" />

            {/* "&" — pops from center with scale */}
            <motion.span
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 10, stiffness: 150, delay: 0.6 }}
              className="inline-block text-[#E6A817]"
            >
              &amp;
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Process" — swoops from bottom-right */}
            <motion.span
              initial={{ opacity: 0, x: 80, y: 40, rotate: 18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.74 }}
              className="inline-block text-[#FFF4D6]"
            >
              Process
            </motion.span>
          </h1>

          {/* Tamil subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
            className="text-sm md:text-base font-bold text-[#E6A817] font-tamil mt-4 drop-shadow-md tracking-wide"
          >
            கருப்பட்டி தயாரிப்பு மற்றும் எங்களின் பாரம்பரிய தயாரிப்பு முறைகளின் சில காட்சிகள்.
          </motion.p>

        </div>
      </div>

      {/* 3D Interactive Circular Image Gallery (Premium Custom with Zooming BG Image!) */}
      <div className="relative py-16 border-b border-[#E6A817]/15 overflow-hidden flex flex-col items-center justify-center min-h-[600px] bg-black">
        
        {/* Continuous slow zoom background of traditional mandalas */}
        <motion.div
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.08, opacity: 0.95 }}
          transition={{
            scale: { duration: 15, ease: 'linear', repeat: Infinity, repeatType: 'mirror' },
            opacity: { duration: 1.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${galleryBgImg})` }}
        />

        {/* Dynamic Glassmorphic color overlay to blend beautifully into light/dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF4D6]/20 via-[#FFF9E6]/10 to-[#FFF4D6]/35 dark:from-[#150D0D]/45 dark:via-[#1F1212]/25 dark:to-[#150D0D]/55 z-10 backdrop-blur-[0.5px]" />

        {/* Traditional Tamil Kolam Pattern Overlay */}
        <div className="absolute inset-0 opacity-15 bg-kolam pointer-events-none z-10" />

        {/* Content Wrapper */}
        <div className="relative z-20 w-full flex flex-col items-center">
          <div className="max-w-7xl mx-auto w-full px-4 text-center mb-6">
            <span className="inline-block text-[10px] font-extrabold tracking-widest text-[#E6A817] uppercase bg-black/60 px-4 py-2 rounded-full border border-[#E6A817]/40 backdrop-blur-md shadow-lg mb-4">
              ★ Interactive Showcase
            </span>
            <h3 className="text-2xl font-black font-serif text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Discover Our Jaggery Collection
            </h3>
            <p className="text-xs text-white/95 mt-2 max-w-lg mx-auto leading-relaxed font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              Experience our range of natural jaggery snacks in an interactive 3D gallery. Click the navigation dots or arrows to seamlessly explore every product.
            </p>
          </div>
          <ImageGallery />
        </div>
      </div>

      {/* Main Gallery Component */}
      <Gallery />

    </div>
  );
};
