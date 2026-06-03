import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX, Sparkles, Film } from 'lucide-react';

import video1 from '../assets/gallery.mp4';
import video2 from '../assets/vidoe2.mp4';
import video3 from '../assets/video3.mp4';

interface VideoItem {
  id: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  videoUrl: string;
}

export const Gallery: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const videoItems: VideoItem[] = [
    {
      id: "sweet-sap-harvesting",
      titleEn: "Palm Jaggery Harvesting",
      titleTa: "பனைமர பதநீர் சேகரிப்பு",
      descEn: "Traditional extraction of organic sweet sap (Pathaneer) in hanging clay pots from Madurai palm tree groves, boiled down to make solid jaggery blocks.",
      descTa: "மதுரையின் பனைமர தோப்புகளில் பனைநீர் சேகரிக்கப்பட்டு, காய்ச்சி கருப்பட்டி தயாரிக்கும் பாரம்பரிய காட்சி.",
      videoUrl: video1,
    },
    {
      id: "traditional-stirring",
      titleEn: "Handcrafted Jaggery Boiling",
      titleTa: "கருப்பட்டி பாகு காய்ச்சுதல்",
      descEn: "Traditional boiling process inside a wide heavy brass cooking vessel (Uruli), slowly hand-stirred by third-generation sweet experts over woodfires.",
      descTa: "விறகு அடுப்பில் வெண்கல உருளியில் கருப்பட்டி பாகினை பக்குவமாக காய்ச்சும் கைவினை முறை.",
      videoUrl: video2,
    },
    {
      id: "gift-packaging",
      titleEn: "Liquid Jaggery Preparation",
      titleTa: "திடமான பனை வெல்ல தயாரிப்பு",
      descEn: "Exquisite molding and preparation of hot jaggery liquid into premium traditional shapes ready for the packaging process.",
      descTa: "சூடான பனை வெல்லக் கரைசலை பாரம்பரிய அச்சுகளில் ஊற்றி தயாரிக்கும் நிறைவுப் பகுதி.",
      videoUrl: video3,
    },
  ];

  // Auto-play modal video with sound when selected
  useEffect(() => {
    if (selectedVideo && modalVideoRef.current) {
      modalVideoRef.current.muted = isMuted;
      modalVideoRef.current.play().catch(err => console.log("Autoplay error: ", err));
    }
  }, [selectedVideo, isMuted]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = !isMuted;
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3"
          >
            <Film size={16} />
            <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Visual Story</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight"
          >
            Our Gallery & Heritage
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#614D4D] dark:text-[#FFF4D6]/80"
          >
            பாரம்பரிய முறையில் கருப்பட்டி சேகரிப்பது முதல் வாடிக்கையாளர்களை சென்றடைவது வரையிலான ஒரு பார்வை.
          </motion.p>
        </div>

        {/* 3-Column Autoplay Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {videoItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => {
                setIsMuted(false); // Enable sound automatically when clicked into modal
                setSelectedVideo(item);
              }}
              className="group relative p-[2.5px] rounded-premium overflow-hidden bg-[#E6A817]/20 dark:bg-[#E6A817]/35 shadow-premium-box hover:shadow-[0_0_25px_rgba(244,180,0,0.5)] dark:hover:shadow-[0_0_30px_rgba(230,168,23,0.7)] transition-all duration-500 h-[500px] bg-black cursor-pointer"
            >
              {/* Looping Rotating Border Glow - Elite Liquid Gold Nectar Sweep */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#FFF4D6_0%,#E6A817_25%,transparent_40%,#F4B400_50%,#E6A817_70%,transparent_85%,#FFF4D6_100%)] animate-border-rotate opacity-75 group-hover:opacity-100 transition-opacity duration-500 z-0" />

              {/* Inner Card Container */}
              <div className="relative w-full h-full bg-black rounded-[18px] overflow-hidden z-10 flex flex-col justify-end">
                {/* Autoplay Video Element */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <video
                    src={item.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                </div>

                {/* Dark Hover Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-10" />

                {/* Hover Play Icon Hotspot */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="p-4 rounded-full bg-white/20 backdrop-blur-md text-[#FFF4D6] border border-white/30 scale-90 group-hover:scale-100 transition-transform duration-500 shadow-lg">
                    <Play size={28} className="fill-[#FFF4D6] translate-x-0.5" />
                  </div>
                </div>

                {/* Floating Chapter Badge - Removed as requested */}

                {/* Video Title and Subtitle Overlay at the bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col justify-end">
                  <h3 className="text-xl font-black font-serif text-white tracking-tight drop-shadow-md group-hover:text-[#E6A817] transition-colors duration-300">
                    {item.titleEn}
                  </h3>
                  <h4 className="text-sm font-bold text-[#FFF4D6] font-tamil mt-0.5 drop-shadow-sm">
                    {item.titleTa}
                  </h4>
                  
                  {/* Description sliding up on hover */}
                  <div className="h-0 group-hover:h-auto overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <p className="text-xs text-white/80 mt-3 leading-relaxed font-sans border-t border-white/10 pt-3">
                      {item.descEn}
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Cinematic Modal Video Lightbox */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4 md:p-8"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#150D0D] max-w-3xl w-full md:h-[480px] rounded-premium overflow-hidden shadow-2xl border border-[#E6A817]/25 flex flex-col md:flex-row relative z-10"
            >

              {/* Video Player Left Panel */}
              <div className="md:w-1/2 bg-black flex items-center justify-center relative h-[250px] md:h-full">
                <video
                  ref={modalVideoRef}
                  src={selectedVideo.videoUrl}
                  loop
                  playsInline
                  controls
                  className="w-full h-full object-contain"
                />

                {/* Floating Custom Audio control */}
                <button
                  onClick={toggleMute}
                  className="absolute bottom-4 right-4 z-30 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 transition-all shadow-md flex items-center justify-center"
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
              </div>

              {/* Story Details Right Panel */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-gradient-to-br from-[#1F1212] to-[#150D0D] overflow-y-auto h-full">
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#E6A817] uppercase mb-2 block flex items-center gap-1.5">
                    <Sparkles size={11} className="animate-pulse" />
                    <span>Vicky Sweets Heritage Story</span>
                  </span>
                  
                  {/* Titles */}
                  <h3 className="text-xl md:text-2xl font-extrabold text-[#E6A817] font-serif leading-tight">
                    {selectedVideo.titleEn}
                  </h3>
                  <h4 className="text-sm font-bold text-[#FFF4D6] font-tamil mt-0.5">
                    {selectedVideo.titleTa}
                  </h4>

                  {/* Narrative Details */}
                  <p className="text-xs md:text-sm text-white/80 mt-4 leading-relaxed font-sans border-t border-[#E6A817]/10 pt-3">
                    {selectedVideo.descEn}
                  </p>
                  <p className="text-[11px] md:text-xs text-[#E6A817]/90 mt-2 font-tamil leading-relaxed italic">
                    {selectedVideo.descTa}
                  </p>
                </div>

                {/* Footer Brand Info */}
                <div className="mt-6 pt-3 border-t border-[#E6A817]/10 text-[9px] font-semibold text-[#FFF4D6]/40 uppercase tracking-widest font-sans flex items-center gap-1">
                  <span>Since 1960</span>
                  <span>•</span>
                  <span>Authentic Handcrafted Process</span>
                </div>
              </div>

              {/* Close Button overlay - Highly Visible Golden Circular Badge inside inner top right of modal */}
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/85 hover:bg-black text-[#E6A817] hover:text-white border border-[#E6A817]/60 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:scale-110 active:scale-95 z-50"
                aria-label="Close Lightbox"
              >
                <X size={20} strokeWidth={2.5} />
              </button>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
