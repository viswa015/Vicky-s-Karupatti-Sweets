import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Award } from 'lucide-react';

import recipeIcon from '../assets/recipe_icon.png';
import karuppattiIcon from '../assets/karuppatti_icon.png';
import hygieneIcon from '../assets/hygiene_icon.png';
import qualityIcon from '../assets/quality_icon.png';

interface FeatureCardProps {
  icon: React.ReactNode;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, titleEn, titleTa, descEn, descTa, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    // Mouse coordinates relative to card boundaries
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate center coordinates
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Calculate tilt rotation (Max 12 degrees tilt)
    const rotateX = -(y - yc) / (rect.height / 8);
    const rotateY = (x - xc) / (rect.width / 8);
    
    setTilt({ x: rotateX, y: rotateY });
    setSpotlight({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ 
        type: "spring",
        stiffness: 90,
        damping: 15,
        delay: index * 0.15 
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      animate={{
        rotateX: isHovered ? tilt.x : 0,
        rotateY: isHovered ? tilt.y : 0,
        scale: isHovered ? 1.04 : 1,
      }}
      className="group relative bg-[#FFFDF9] dark:bg-[#1E1111] p-8 rounded-3xl border-2 border-[#E6A817]/25 dark:border-[#E6A817]/15 shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-300 w-full select-none text-center cursor-pointer flex flex-col items-center"
    >
      {/* Elegant Dynamic Royal Gold Corner Ornaments */}
      <motion.div 
        animate={{ x: isHovered ? -6 : 0, y: isHovered ? -6 : 0, borderColor: isHovered ? '#F4B400' : '#E6A817' }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 rounded-tl-lg pointer-events-none" 
        style={{ borderColor: '#E6A817' }}
      />
      <motion.div 
        animate={{ x: isHovered ? 6 : 0, y: isHovered ? -6 : 0, borderColor: isHovered ? '#F4B400' : '#E6A817' }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 rounded-tr-lg pointer-events-none" 
        style={{ borderColor: '#E6A817' }}
      />
      <motion.div 
        animate={{ x: isHovered ? -6 : 0, y: isHovered ? 6 : 0, borderColor: isHovered ? '#F4B400' : '#E6A817' }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 rounded-bl-lg pointer-events-none" 
        style={{ borderColor: '#E6A817' }}
      />
      <motion.div 
        animate={{ x: isHovered ? 6 : 0, y: isHovered ? 6 : 0, borderColor: isHovered ? '#F4B400' : '#E6A817' }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 rounded-br-lg pointer-events-none" 
        style={{ borderColor: '#E6A817' }}
      />

      {/* Radial Spotlight Glow Overlay matching cursor */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 240px at ${spotlight.x}px ${spotlight.y}px, rgba(230, 168, 23, 0.18), transparent)`,
          }}
        />
      )}

      {/* Animated Glowing Corner Accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#E6A817]/15 to-transparent rounded-bl-full group-hover:scale-150 transition-transform duration-500" />
      
      {/* Active Gold Border Glow */}
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#6B1F1F] via-[#E6A817] to-[#8B5A2B] dark:from-[#E6A817] dark:via-[#F4B400] dark:to-[#E6A817] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />

      {/* Floating Sparkle on Hover */}
      <div className="absolute top-4 right-4 text-[#E6A817] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <Sparkles size={16} className="animate-spin-slow" />
      </div>

      {/* Icon Frame floating on tilt - Larger, circular gold ring with hover effects */}
      <div 
        style={{ transform: "translateZ(35px)" }}
        className="inline-flex w-24 h-24 p-[4px] overflow-hidden rounded-full bg-gradient-to-tr from-[#6B1F1F] via-[#E6A817] to-[#8B5A2B] dark:from-[#E6A817] dark:via-[#F4B400] dark:to-[#E6A817] mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl z-20 relative mx-auto"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#FFFDF9] dark:bg-[#1E1111] p-0.5">
          <div className="w-full h-full rounded-full overflow-hidden relative">
            {icon}
            {/* Glowing overlay on card hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#E6A817]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Multilingual Titles floating on tilt */}
      <div style={{ transform: "translateZ(25px)" }} className="flex flex-col items-center">
        <h3 className="text-xl font-black text-[#6B1F1F] dark:text-[#E6A817] font-serif leading-tight transition-colors duration-300 group-hover:text-[#4A1313] dark:group-hover:text-[#F4B400] text-center">
          {titleEn}
        </h3>
        <h4 className="text-xs font-bold text-[#8B5A2B] dark:text-[#FFF4D6]/90 font-tamil mt-1.5 tracking-wide text-center">
          {titleTa}
        </h4>
      </div>

      {/* Elegant Mini gold divider line */}
      <div style={{ transform: "translateZ(20px)" }} className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#E6A817]/60 to-transparent my-4" />

      {/* Multilingual Descriptions floating on tilt */}
      <div style={{ transform: "translateZ(15px)" }} className="space-y-2.5">
        <p className="text-[13px] text-[#614D4D] dark:text-[#FFF4D6]/70 leading-relaxed font-sans text-center">
          {descEn}
        </p>
        <p className="text-[11px] text-[#8B5A2B]/90 dark:text-[#E6A817]/75 font-tamil leading-relaxed italic text-center">
          {descTa}
        </p>
      </div>
    </motion.div>
  );
};

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: (
        <motion.img 
          src={recipeIcon} 
          alt="Traditional Recipe" 
          className="w-full h-full object-cover"
          animate={{
            scale: [1.15, 1.3, 1.15],
            x: [-6, 6, -6],
            y: [-3, 3, -3]
          }}
          transition={{
            duration: 10,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror"
          }}
        />
      ),
      titleEn: "Traditional Recipe",
      titleTa: "பாரம்பரிய செய்முறை",
      descEn: "Generations of strictly guarded family secrets, preserving authentic South Indian heritage snacks in every single batch.",
      descTa: "பல ஆண்டுகளாக பாதுகாக்கப்பட்டு வரும் எங்கள் குடும்பத்தின் பாரம்பரிய ரகசிய செய்முறை.",
    },
    {
      icon: (
        <motion.img 
          src={karuppattiIcon} 
          alt="Pure Karuppatti" 
          className="w-full h-full object-cover"
          animate={{
            scale: [1.15, 1.3, 1.15],
            x: [6, -6, 6],
            y: [-3, 3, -3]
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror"
          }}
        />
      ),
      titleEn: "Pure Karuppatti",
      titleTa: "தரமான இயற்கை கருப்பட்டி",
      descEn: "We strictly avoid chemical white sugars, crafting our sweets exclusively with organic palm jaggery (Karuppatti) rich in vitamins.",
      descTa: "உடலுக்கு நன்மை தரும் உயர்தர இயற்கை கருப்பட்டி மட்டுமே கொண்டு தயாரிப்பது.",
    },
    {
      icon: (
        <motion.img 
          src={hygieneIcon} 
          alt="Hygienic Preparation" 
          className="w-full h-full object-cover"
          animate={{
            scale: [1.15, 1.3, 1.15],
            x: [-6, 6, -6],
            y: [3, -3, 3]
          }}
          transition={{
            duration: 11,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror"
          }}
        />
      ),
      titleEn: "Hygienic Preparation",
      titleTa: "சுத்தமான தயாரிப்பு",
      descEn: "Prepared in state-of-the-art sterile kitchens with utmost cleanliness, masks, gloves, and strict safety audits.",
      descTa: "அதிநவீன மற்றும் 100% சுத்தமான சூழலில் பாதுகாப்பான முறையில் தயாரிப்பது.",
    },
    {
      icon: (
        <motion.img 
          src={qualityIcon} 
          alt="Premium Quality" 
          className="w-full h-full object-cover"
          animate={{
            scale: [1.15, 1.3, 1.15],
            x: [6, -6, 6],
            y: [3, -3, 3]
          }}
          transition={{
            duration: 13,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror"
          }}
        />
      ),
      titleEn: "Premium Quality",
      titleTa: "உயர்தர சுவை மற்றும் தரம்",
      descEn: "Finest quality raw ingredients, standard inspections, premium golden crunch, and luxury aesthetic packaging.",
      descTa: "முதல் தர மூலப்பொருட்கள், சமரசமில்லாத உயர்தர சுவை மற்றும் அழகிய பேக்கேஜிங்.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1A0D0D] transition-colors duration-500 overflow-hidden bg-kolam"
    >
      <style>{`
        @keyframes textShine {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .vfx-quality-shine {
          background: linear-gradient(
            to right, 
            #4A1313 15%, 
            #E6A817 35%, 
            #FFF4D6 50%, 
            #E6A817 65%, 
            #4A1313 85%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: textShine 5s linear infinite;
        }
        .dark .vfx-quality-shine {
          background: linear-gradient(
            to right, 
            #E6A817 15%, 
            #FFF4D6 35%, 
            #F4B400 50%, 
            #FFF4D6 65%, 
            #E6A817 85%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
        }
      `}</style>

      <div className="absolute right-0 top-1/3 w-96 h-96 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-[#E6A817] w-full h-full">
          <path d="M50,0 Q60,35 100,50 Q60,65 50,100 Q40,65 0,50 Q40,35 50,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-[#FFF4D6] dark:bg-[#4A1313] text-[#6B1F1F] dark:text-[#E6A817] border border-[#6B1F1F]/10 dark:border-[#E6A817]/25 shadow-sm mb-4 cursor-pointer hover:scale-105 transition-transform duration-300"
          >
            <Award size={14} className="animate-pulse text-[#E6A817]" />
            <span className="text-[10px] uppercase font-black tracking-[0.2em] font-sans">Why Vicky Sweets</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
            className="text-3xl sm:text-4xl font-black font-serif tracking-tight vfx-quality-shine pb-2"
          >
            Our Quality Standards
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 text-base sm:text-lg text-[#614D4D] dark:text-[#FFF4D6]/80 font-medium font-tamil"
          >
            மூன்று தலைமுறைகளாக தொடரும் எங்கள் குடும்ப விசுவாசம் – சுவை மற்றும் ஆரோக்கியத்தின் இணையில்லா சேர்க்கை.
          </motion.p>
        </div>

        {/* Feature Cards Grid (Staggered spring entry) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.titleEn}
              icon={feature.icon}
              titleEn={feature.titleEn}
              titleTa={feature.titleTa}
              descEn={feature.descEn}
              descTa={feature.descTa}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
