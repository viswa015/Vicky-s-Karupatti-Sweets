import React, { useState, useEffect, useRef } from 'react';
import { Hero } from '../components/Hero';
import { motion, useInView, animate } from 'framer-motion';
import threeGenImg from '../assets/three.png';

import { WhyChooseUs } from '../components/WhyChooseUs';
import { Timeline } from '../components/Timeline';
import { Testimonials } from '../components/Testimonials';
import { PamphletPopup } from '../components/PamphletPopup';

/* ── Animated Year Counter ── */
const YearCounter: React.FC<{ target: number }> = ({ target }) => {
  const [count, setCount] = useState(1900);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(1900, target, {
      duration: 2.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return <span ref={ref}>{count}</span>;
};

export const Home: React.FC = () => {

  return (
    <div className="bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500">
      {/* Scroll-triggered Pamphlet Popup */}
      <PamphletPopup />

      {/* Inline styles for shimmer & particles */}
      <style>{`
        @keyframes since1960Shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .since-shimmer {
          background: linear-gradient(
            90deg,
            #8B4513 0%,
            #E6A817 25%,
            #FFF4D6 50%,
            #E6A817 75%,
            #8B4513 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: since1960Shimmer 3s linear infinite;
        }
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.7; }
          50% { transform: translateY(-18px) scale(1.3); opacity: 1; }
        }
        @keyframes pulseRing {
          0%, 100% { box-shadow: 0 0 0 0 rgba(230,168,23,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(230,168,23,0); }
        }
      `}</style>

      {/* Cinematic Hero Header */}
      <Hero />

      {/* Heritage Banner Section — Three Generations */}
      <section className="relative overflow-hidden">
        {/* Subtle top/bottom gold accent lines */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6A817]/60 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#E6A817]/60 to-transparent z-10" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Golden glow behind the image */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#E6A817]/10 via-transparent to-[#E6A817]/10 dark:from-[#E6A817]/5 dark:to-[#E6A817]/5 pointer-events-none" />

          <img
            src={threeGenImg}
            alt="மூன்று தலைமுறைகளின் அன்புப் பகிர்வு — Three Generations sharing love through sweets since 1960"
            className="w-full h-auto block"
            loading="eager"
          />

          {/* ═══ "Since 1960" Dynamic Overlay ═══ */}
          <div className="absolute top-[2%] sm:top-[3%] md:top-[4%] left-[60%] sm:left-[58%] lg:left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 sm:gap-2">
            
            {/* Glowing ring badge with year counter */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="relative"
            >
              {/* Floating sparkle particles */}
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="absolute rounded-full bg-[#E6A817]"
                  style={{
                    width: `${2 + i}px`,
                    height: `${2 + i}px`,
                    top: `${15 + i * 20}%`,
                    left: `${-5 + i * 30}%`,
                    animation: `floatParticle ${2 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
                    filter: 'blur(0.5px)',
                  }}
                />
              ))}

              {/* Main badge */}
              <div
                className="relative flex flex-col items-center justify-center w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] md:w-[120px] md:h-[120px] rounded-full border-[1.5px] sm:border-2 md:border-[3px] border-[#E6A817]/70 bg-[#FFF4D6]/80 backdrop-blur-md"
                style={{ animation: 'pulseRing 2.5s ease-in-out infinite' }}
              >
                {/* Inner decorative ring */}
                <div className="absolute inset-[3px] sm:inset-[5px] rounded-full border border-[#8B4513]/20" />
                
                <span className="text-[7px] sm:text-[10px] md:text-xs font-semibold text-[#8B4513]/80 tracking-[0.2em] uppercase">
                  Since
                </span>
                <span className="text-sm sm:text-2xl md:text-3xl font-black since-shimmer leading-none mt-0.5">
                  <YearCounter target={1960} />
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Brand History Timeline Section */}
      <Timeline />

      {/* Testimonials Review Section */}
      <Testimonials />
    </div>
  );
};
