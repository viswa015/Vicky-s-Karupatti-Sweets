import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// Video Asset
import sirSpeakingVideo from '../assets/sir speaking.mp4';

/* ═══════════════════════════════════════════════════
   ANIMATED COUNTER HOOK
   ═══════════════════════════════════════════════════ */
function useCounter(target: number, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const duration = 2000;
    const steps = Math.min(target, 100);
    const stepTime = Math.max(Math.floor(duration / steps), 16);
    const increment = Math.ceil(target / steps);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);
  return count;
}

/* ═══════════════════════════════════════════════════
   STAT CARD — Gold Coin Medallion Style
   ═══════════════════════════════════════════════════ */
interface StatData {
  value: number;
  suffix: string;
  tamilLabel: string;
  englishLabel: string;
}

const StatCard: React.FC<StatData & { delay: number }> = ({
  value, suffix, tamilLabel, englishLabel, delay,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useCounter(value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      {/* True Glassmorphism Card with Animated Border */}
      <div className="relative rounded-2xl overflow-hidden p-[2px] group-hover:-translate-y-2 transition-transform duration-500 shadow-[0_8px_32px_0_rgba(31,38,135,0.12)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.2)] dark:hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]">
        
        {/* Dual Chasing Lights Border Animation */}
        <div 
          className="absolute inset-[-150%] animate-spin opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-0" 
          style={{ 
            animationDuration: '4s',
            background: 'conic-gradient(from 90deg at 50% 50%, #DC2626 0%, transparent 15%, transparent 50%, #E6A817 50%, transparent 65%, transparent 100%)'
          }} 
        />
        
        {/* Inner Glassmorphism Container with Dashed Track */}
        <div className="relative z-10 w-full h-full backdrop-blur-[24px] bg-white/40 dark:bg-black/40 rounded-[14px] border-[1.5px] border-dashed border-white/40 dark:border-white/10 overflow-hidden">
          
          {/* Elegant Corner Accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-red-600 rounded-tl-[14px] z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-[3px] border-r-[3px] border-[#E6A817] rounded-tr-[14px] z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-[3px] border-l-[3px] border-[#E6A817] rounded-bl-[14px] z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-red-600 rounded-br-[14px] z-20 pointer-events-none" />

        <div className="p-5 sm:p-6 flex flex-col items-center text-center mt-2">


          {/* Number - Hero Element */}
          <div className="mb-2 mt-2 relative inline-flex justify-center">

            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: delay + 0.1 }}
              className="flex items-baseline justify-center relative z-10"
            >
              <span className="text-3xl sm:text-4xl font-extrabold font-sans text-red-600 dark:text-red-500 tracking-tight leading-none tabular-nums drop-shadow-sm">
                {count}
              </span>
              <span className="text-xl sm:text-2xl font-extrabold font-sans text-red-600 dark:text-red-500 ml-0.5">
                {suffix}
              </span>
            </motion.div>
          </div>

          {/* Gold divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delay + 0.3 }}
            className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#C5A059] via-[#E6A817] to-[#C5A059] mb-2.5 origin-center"
          />

          {/* Tamil Label */}
          <p className="text-sm sm:text-[15px] font-extrabold text-[#4A1313] dark:text-[#FFF4D6] font-tamil leading-snug mb-1">
            {tamilLabel}
          </p>

          {/* English Label */}
          <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.2em] text-[#8B5A2B]/50 dark:text-[#E6A817]/40 font-sans">
            {englishLabel}
          </p>
        </div>

        {/* Bottom subtle border accent */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#E6A817]/20 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════════════════
   STATS DATA
   ═══════════════════════════════════════════════════ */
const stats: StatData[] = [
  { value: 60, suffix: '+', tamilLabel: 'ஆண்டுகள் பாரம்பரியம்', englishLabel: 'Years of Tradition' },
  { value: 3, suffix: '', tamilLabel: 'தலைமுறைகள்', englishLabel: 'Generations' },
  { value: 1000, suffix: '+', tamilLabel: 'மகிழ்ச்சியான வாடிக்கையாளர்கள்', englishLabel: 'Happy Customers' },
  { value: 100, suffix: '%', tamilLabel: 'இயற்கை மூலப்பொருட்கள்', englishLabel: 'Natural Ingredients' },
];

/* ═══════════════════════════════════════════════════
   ABOUT SECTION
   ═══════════════════════════════════════════════════ */
export const About: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isPlaying) {
      const timer = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(err => console.log("Autoplay blocked:", err));
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isPlaying]);

  return (
    <section
      id="about"
      className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 overflow-hidden"
    >
      {/* Background ornament */}
      <div className="absolute -left-20 top-20 w-80 h-80 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-[#6B1F1F]">
          <path d="M50,0 Q60,35 100,50 Q60,65 50,100 Q40,65 0,50 Q40,35 50,0 Z" />
        </svg>
      </div>
      <div className="absolute -right-24 bottom-32 w-64 h-64 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-[#E6A817]">
          <path d="M50,0 Q60,35 100,50 Q60,65 50,100 Q40,65 0,50 Q40,35 50,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* ── LEFT: Video Player ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="absolute w-72 h-96 bg-[#E6A817]/25 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

            <div
              onClick={() => setIsPlaying(true)}
              className="relative w-full max-w-[310px] aspect-[9/16] rounded-[36px] overflow-hidden border-8 border-[#2A1A1A] dark:border-[#4A1313] ring-4 ring-[#E6A817]/40 shadow-2xl bg-black group cursor-pointer z-10 hover:ring-[#E6A817] transition-all duration-300 hover:scale-[1.02]"
            >
              <video src={sirSpeakingVideo} muted autoPlay loop playsInline className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out group-hover:opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 z-10 pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-16 h-16 rounded-full bg-[#E6A817] text-[#2A1A1A] flex items-center justify-center shadow-2xl group-hover:bg-[#FFF4D6] transition-colors duration-300 border border-white/20"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 translate-x-0.5"><path d="M8 5v14l11-7z" /></svg>
                </motion.div>
              </div>
              <div className="absolute top-4 left-4 bg-red-600 text-white font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md z-20 flex items-center gap-1 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" /><span>Live Preview</span>
              </div>
              <div className="absolute bottom-6 left-4 right-4 z-20 flex flex-col gap-1 text-white text-left pointer-events-none">
                <span className="text-[9px] font-extrabold text-[#E6A817] uppercase tracking-widest block">Message from Founder</span>
                <span className="text-sm font-bold block font-serif">Sri. Vicky's Address</span>
                <div className="mt-1 inline-flex self-start text-[10px] font-semibold text-white/90 uppercase tracking-wider font-sans bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-sm border border-white/5">Click to Play</div>
              </div>
            </div>

            <div className="absolute -bottom-4 bg-[#6B1F1F] dark:bg-[#E6A817] text-[#FFF4D6] dark:text-[#2A1A1A] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg border border-[#E6A817]/30 z-20 pointer-events-none">
              🎥 Watch Vicky Sweets Address
            </div>
          </motion.div>

          {/* ── RIGHT: Text + Stats ── */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 text-[#6B1F1F] dark:text-[#E6A817] mb-2"
            >
              <Sparkles size={18} />
              <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Brand Legacy</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold font-serif tracking-tight text-[#4A1313] dark:text-[#FFF4D6]"
            >
              About Vicky Sweets
            </motion.h2>

            {/* Description */}
            <div className="mt-4 space-y-3.5 text-base md:text-lg leading-relaxed text-[#614D4D] dark:text-[#FFF4D6]/80 font-sans">
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}>
                Since 1960, Vicky Sweets has preserved authentic traditional South Indian flavors through three generations of master sweet makers. Deeply rooted in Madurai's cultural heritage, we formulate our signatures with uncompromised dedication.
              </motion.p>
              <motion.p initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} className="font-semibold text-[#6B1F1F] dark:text-[#E6A817] font-tamil italic">
                "மூன்று தலைமுறைகளாக தொடரும் எங்கள் குடும்ப பாரம்பரியம் தரமான கருப்பட்டி ஸ்நாக்ஸ்களை வழங்கி வருகிறது."
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}>
                Every bite of our snacks takes you on a nostalgic journey, using 100% natural palm jaggery (Karuppatti) instead of white sugar, ensuring a healthy yet incredibly rich traditional sweet-eating experience.
              </motion.p>
            </div>

            {/* ★ STATS — True Glassmorphism */}
            <div className="relative mt-10">
              {/* Background Glow Orbs for Glassmorphism contrast */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-[#E6A817]/40 to-[#F4D478]/40 dark:from-[#E6A817]/20 dark:to-transparent rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[50px] transform -translate-x-1/4 -translate-y-1/4 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-[#6B1F1F]/40 to-[#4A1313]/40 dark:from-[#6B1F1F]/30 dark:to-transparent rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[50px] transform translate-x-1/4 translate-y-1/4 pointer-events-none" />
              
              <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:gap-5">
                {stats.map((s, i) => (
                  <StatCard key={i} {...s} delay={0.1 + i * 0.12} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPlaying(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[350px] sm:max-w-[380px] aspect-[9/16] rounded-[36px] overflow-hidden bg-black border-8 border-[#2A1A1A] dark:border-[#4A1313] ring-4 ring-[#E6A817]/40 shadow-2xl flex flex-col"
            >
              <button onClick={() => setIsPlaying(false)} className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#6B1F1F] hover:bg-[#4A1313] text-white hover:text-[#FFF4D6] transition-all cursor-pointer border-2 border-[#E6A817] shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center" aria-label="Close Player">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
              <div className="relative w-full h-full bg-black">
                <video ref={videoRef} src={sirSpeakingVideo} controls playsInline className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-16 z-20 flex flex-col gap-3 text-left pointer-events-none">
                <div className="pointer-events-none">
                  <span className="text-[10px] font-bold tracking-widest text-[#E6A817] uppercase mb-1 block">★ Sri. Vicky's Heritage Talk</span>
                  <h3 className="text-base font-bold font-serif text-white leading-tight drop-shadow-md">"மூன்று தலைமுறைகளின் அன்புப் பகிர்வு" – Sri. Vicky's Address</h3>
                  <p className="text-[10px] text-white/60 mt-1 font-sans">Recorded Live in Madurai, Tamil Nadu</p>
                </div>
                <div className="flex gap-2.5 mt-1 pointer-events-auto">
                  <button onClick={() => setIsPlaying(false)} className="px-4 py-2 rounded-[12px] bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border border-white/10 backdrop-blur-sm">Close</button>
                  <a href="https://wa.me/919952323008" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-[12px] bg-[#E6A817] hover:bg-[#F4B400] text-[#2A1A1A] text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 shadow cursor-pointer font-sans"><span>Order Sweets</span></a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
