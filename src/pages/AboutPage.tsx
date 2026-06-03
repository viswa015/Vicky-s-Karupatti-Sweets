import React, { useState } from 'react';
import { About } from '../components/About';
import { motion } from 'framer-motion';
import { Award, Leaf, Heart, ShieldCheck, Sparkles, Sprout } from 'lucide-react';

// Assets
import aboutHeroImg from '../assets/about_hero.png';
import farmerSupportImg from '../assets/farmer_support.png';
import woodfirePrepImg from '../assets/woodfire_prep.png';

interface PrincipleCardProps {
  icon: React.ReactNode;
  title: string;
  titleTa: string;
  desc: string;
  descTa: string;
  index: number;
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({ icon, title, titleTa, desc, descTa, index }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    const rotateX = -(y - yc) / (rect.height / 8);
    const rotateY = (x - xc) / (rect.width / 8);
    
    setTilt({ x: rotateX, y: rotateY });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ 
        type: "spring", 
        stiffness: 90, 
        damping: 15, 
        delay: index * 0.12 
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      animate={{
        rotateX: isHovered ? tilt.x : 0,
        rotateY: isHovered ? tilt.y : 0,
        scale: isHovered ? 1.04 : 1,
      }}
      className="group relative p-8 rounded-premium bg-white dark:bg-[#1F1212] border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 text-center flex flex-col items-center shadow-premium-box hover:shadow-2xl transition-all duration-300 select-none cursor-pointer overflow-hidden w-full"
    >
      {/* Golden active border glow */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#6B1F1F] via-[#E6A817] to-[#8B5A2B] dark:from-[#E6A817] dark:via-[#F4B400] dark:to-[#E6A817] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />
      
      {/* Sparkle effect */}
      <div className="absolute top-4 right-4 text-[#E6A817] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <Sparkles size={16} className="animate-pulse" />
      </div>

      {/* Dynamic Floating Circular Icon Wrapper */}
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="p-1.5 rounded-full bg-gradient-to-tr from-[#6B1F1F] via-[#E6A817] to-[#8B5A2B] dark:from-[#E6A817] dark:via-[#F4B400] dark:to-[#E6A817] text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md relative z-20"
      >
        <div className="rounded-full bg-[#FFF4D6] dark:bg-[#150D0D] p-3.5 text-[#6B1F1F] dark:text-[#E6A817] transition-all duration-300">
          {icon}
        </div>
      </div>

      {/* Content */}
      <h3 
        style={{ transform: "translateZ(25px)" }}
        className="text-lg font-bold text-[#6B1F1F] dark:text-[#E6A817] font-serif leading-tight transition-colors duration-300 group-hover:text-[#4A1313] dark:group-hover:text-[#F4B400]"
      >
        {title}
      </h3>
      <h4 
        style={{ transform: "translateZ(20px)" }}
        className="text-xs font-semibold text-[#8B5A2B] dark:text-[#FFF4D6]/70 mt-1 font-tamil tracking-wide"
      >
        {titleTa}
      </h4>
      
      <p 
        style={{ transform: "translateZ(15px)" }}
        className="text-sm text-[#614D4D] dark:text-[#FFF4D6]/70 mt-4 leading-relaxed font-sans border-t border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 pt-3 w-full"
      >
        {desc}
      </p>
      
      <p 
        style={{ transform: "translateZ(10px)" }}
        className="text-xs text-[#8B5A2B] dark:text-[#E6A817]/80 mt-2 font-tamil leading-relaxed italic"
      >
        {descTa}
      </p>
    </motion.div>
  );
};

export const AboutPage: React.FC = () => {
  const principles = [
    {
      icon: <Leaf size={24} />,
      title: "100% Organic Jaggery",
      titleTa: "தரமான இயற்கை கருப்பட்டி",
      desc: "We strictly utilize hand-boiled, organic palm jaggery rich in potassium and iron, avoiding all chemical sweeteners or artificial colorings.",
      descTa: "உடலுக்கு நன்மை தரும் உயர்தர இயற்கை கருப்பட்டி மட்டுமே கொண்டு தயாரிப்பது.",
    },
    {
      icon: <Heart size={24} />,
      title: "Pristine Hygiene",
      titleTa: "சுத்தமான தயாரிப்பு",
      desc: "Handcrafted under rigid sanitary checks inside state-of-the-art sterile kitchens. Our cooks wear masks, gloves, and protective gear.",
      descTa: "அதிநவீன மற்றும் 100% சுத்தமான சூழலில் பாதுகாப்பான முறையில் தயாரிப்பது.",
    },
    {
      icon: <Award size={24} />,
      title: "Heritage Recipe Accuracy",
      titleTa: "பாரம்பரிய செய்முறை",
      desc: "We strictly adhere to exact measurements and handcrafting steps handed down by three generations of family sweet artisans.",
      descTa: "பல ஆண்டுகளாக பாதுகாக்கப்பட்டு வரும் எங்கள் குடும்பத்தின் பாரம்பரிய ரகசிய செய்முறை.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Zero Preservatives",
      titleTa: "ரசாயனங்கள் இல்லாதது",
      desc: "Fresh batches prepared daily with absolutely zero artificial preservatives, stabilizers, MSG, or chemical shelf-life enhancers.",
      descTa: "பாதுகாப்பான மற்றும் ஆரோக்கியமான முறையில் தயாரிக்கப்படும் சுத்தமான தின்பண்டங்கள்.",
    },
    {
      icon: <Sprout size={24} />,
      title: "Eco-Friendly Sourcing",
      titleTa: "சுற்றுச்சூழல் விழிப்புணர்வு",
      desc: "Crafted exclusively using renewable palmyra trees and support local eco-forests in the dry regions of South Tamil Nadu.",
      descTa: "இயற்கையான முறையில் பனை மரங்கள் வளர்ப்பை ஆதரித்து உற்பத்தி செய்வது.",
    },
  ];

  return (
    <div className="bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 min-h-screen">
      
      {/* Page Header with Animated Background Image */}
      <div className="relative py-28 px-4 text-center border-b border-[#E6A817]/20 overflow-hidden bg-black flex items-center justify-center min-h-[300px]">
        {/* Animated Background Image — continuous slow zoom */}
        <motion.div
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.12, opacity: 0.85 }}
          transition={{
            scale: { duration: 8, ease: 'linear', repeat: Infinity, repeatType: 'mirror' },
            opacity: { duration: 1.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${aboutHeroImg})` }}
        />

        {/* Premium Dark Glassmorphic/Vignette Overlay - Balanced Opacity for rich visual contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#4A1313]/40 to-black/75 z-10 backdrop-blur-[1px]" />

        {/* Soft background kolam overlayed over background */}
        <div className="absolute inset-0 opacity-20 bg-kolam pointer-events-none z-10" />
        
        {/* ── Centered content wrapper ── */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-4xl mx-auto px-4">

          {/* Badge — slides down from top */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <span className="text-[10px] font-extrabold tracking-widest text-[#E6A817] uppercase bg-black/55 px-4 py-2 rounded-full border border-[#E6A817]/30 backdrop-blur-md shadow-md">
              Our Golden Legacy
            </span>
          </motion.div>

          {/* Title — all 3 words on one line, each flying in from a different angle */}
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight drop-shadow-lg leading-tight">
            {/* "About" — bottom-left, CCW rotation */}
            <motion.span
              initial={{ opacity: 0, x: -80, y: 40, rotate: -18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.3 }}
              className="inline-block text-[#FFF4D6]"
            >
              About
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Our" — drops from top with scale bounce, gold */}
            <motion.span
              initial={{ opacity: 0, y: -70, scale: 0.4, rotate: 15 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 12, stiffness: 120, delay: 0.48 }}
              className="inline-block text-[#E6A817]"
            >
              Our
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Heritage" — bottom-right, CW rotation */}
            <motion.span
              initial={{ opacity: 0, x: 80, y: 40, rotate: 18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.64 }}
              className="inline-block text-[#FFF4D6]"
            >
              Heritage
            </motion.span>
          </h1>

          {/* Tamil subtitle — rises with blur */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
            className="text-sm md:text-base font-bold text-[#E6A817] font-tamil mt-4 drop-shadow-md tracking-wide"
          >
            மூன்று தலைமுறைகளாக உழைப்பால் உருவான தூய்மை மற்றும் சுவையின் வரலாறு.
          </motion.p>

        </div>
      </div>

      {/* Main About Component */}
      <About />

      {/* Philosophy section / Crafting Principles */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[#6B1F1F]/10 dark:border-[#E6A817]/10 bg-white dark:bg-[#1A0D0D] transition-colors duration-500 relative overflow-hidden bg-kolam">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1 bg-[#FFF4D6] dark:bg-[#4A1313] px-4 py-1.5 rounded-full border border-[#6B1F1F]/10 dark:border-[#E6A817]/20 text-[#6B1F1F] dark:text-[#E6A817] text-[10px] font-extrabold uppercase tracking-widest mb-4"
            >
              <Sparkles size={12} className="text-[#E6A817]" />
              <span>How We Craft</span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight">
              Our Crafting Principles
            </h2>
            <p className="mt-4 text-base text-[#8B5A2B] dark:text-[#E6A817] font-tamil font-bold">
              சுவை, ஆரோக்கியம் மற்றும் பாதுகாப்பு – எங்களின் மூவகை கொள்கை.
            </p>
          </div>

          {/* Dynamic 5 Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
            {principles.map((principle, index) => (
              <div 
                key={principle.title} 
                className={`${index === 3 || index === 4 ? 'lg:col-span-1 lg:max-w-md lg:mx-auto w-full' : ''}`}
              >
                <PrincipleCard
                  icon={principle.icon}
                  title={principle.title}
                  titleTa={principle.titleTa}
                  desc={principle.desc}
                  descTa={principle.descTa}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ADDED SECTION 1: Panaiyeri Legacy: Supporting Local Palm Climbers */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6]/30 dark:bg-[#150D0D]/50 border-t border-[#6B1F1F]/10 dark:border-[#E6A817]/10 transition-colors duration-500 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT: Text Story Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col justify-center text-left"
            >
              <div className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3">
                <Leaf size={16} />
                <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Sourcing & Fair Trade</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight leading-tight">
                Panaiyeri Legacy: Supporting Local Palm Climbers
              </h2>
              <h3 className="text-sm font-semibold text-[#8B5A2B] dark:text-[#E6A817] font-tamil tracking-wide mt-2">
                விவசாயிகள் மற்றும் பனை ஏறும் சமூகத்தின் வாழ்வாதாரத்தை காத்தல்
              </h3>
              
              <p className="mt-6 text-sm sm:text-base text-[#614D4D] dark:text-[#FFF4D6]/70 leading-relaxed font-sans">
                Every drop of organic palm nectar (Karuppatti) we use in Vicky Sweets is obtained through honest partnerships with rural palmyra tree climbers (Panaiyerigal) in Tirunelveli and Madurai. These brave artisans climb tall trees at sunrise and golden hour using traditional techniques to collect pure nectar.
              </p>
              
              <p className="mt-4 text-xs sm:text-sm text-[#8B5A2B] dark:text-[#E6A817]/90 leading-relaxed font-tamil font-medium italic border-l-2 border-[#E6A817] pl-4">
                "எங்கள் நிறுவனத்தின் மூலம் பல உள்ளூர் பனை ஏறும் தொழிலாளர்களின் வாழ்வாதாரம் காக்கப்படுகிறது. அவர்களுக்கு நியாயமான விலை வழங்கி, பனைத் தொழிலை அடுத்த தலைமுறைக்குக் கொண்டு செல்கிறோம்."
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#6B1F1F] dark:text-[#E6A817] font-serif">50+</span>
                  <span className="text-xs text-gray-500 dark:text-[#FFF4D6]/40 uppercase tracking-widest font-bold font-sans">Local Families Supported</span>
                </div>
                <div className="w-px h-10 bg-[#6B1F1F]/10 dark:bg-[#E6A817]/10" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-[#6B1F1F] dark:text-[#E6A817] font-serif">100%</span>
                  <span className="text-xs text-gray-500 dark:text-[#FFF4D6]/40 uppercase tracking-widest font-bold font-sans">Direct Fair Trade</span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Image container with 3D Float Frame and Pan Zoom */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative w-full flex justify-center"
            >
              {/* Outer decorative gold ring */}
              <div className="absolute inset-0 bg-[#E6A817]/10 blur-3xl rounded-full scale-75" />
              
              {/* Dynamic Image frame */}
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-premium overflow-hidden border-2 border-[#E6A817]/20 dark:border-[#E6A817]/40 shadow-2xl group cursor-pointer">
                {/* 3D sliding image inside frame */}
                <motion.img
                  src={farmerSupportImg}
                  alt="Traditional South Indian Palm Tree Climber Sourcing"
                  className="w-full h-full object-cover"
                  animate={{
                    scale: [1, 1.08, 1],
                    x: [-4, 4, -4],
                  }}
                  transition={{
                    duration: 12,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "mirror"
                  }}
                />
                
                {/* Overlay gold gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6B1F1F]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
                
                {/* Corner brand logo */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FFF4D6] z-10">
                  <span className="text-xs font-bold font-serif uppercase tracking-widest bg-black/60 px-3 py-1.5 rounded border border-[#E6A817]/20 backdrop-blur-md">
                    Sourced Direct
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ADDED SECTION 2: Clay Stove & Copper Pot Craftsmanship */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1A0D0D] border-t border-b border-[#6B1F1F]/10 dark:border-[#E6A817]/10 transition-colors duration-500 relative overflow-hidden bg-kolam">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT: Image container with 3D Float Frame and Pan Zoom */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 order-2 lg:order-1 relative w-full flex justify-center"
            >
              <div className="absolute inset-0 bg-[#4A1313]/10 blur-3xl rounded-full scale-75" />
              
              {/* Dynamic Image frame */}
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-premium overflow-hidden border-2 border-[#6B1F1F]/20 dark:border-[#E6A817]/40 shadow-2xl group cursor-pointer">
                {/* 3D sliding image inside frame */}
                <motion.img
                  src={woodfirePrepImg}
                  alt="Traditional Firewood sweets preparation Uruli"
                  className="w-full h-full object-cover"
                  animate={{
                    scale: [1, 1.08, 1],
                    y: [-4, 4, -4],
                  }}
                  transition={{
                    duration: 10,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "mirror"
                  }}
                />
                
                {/* Overlay gold gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
                
                {/* Corner brand logo */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#FFF4D6] z-10">
                  <span className="text-xs font-bold font-serif uppercase tracking-widest bg-black/60 px-3 py-1.5 rounded border border-[#E6A817]/20 backdrop-blur-md">
                    Slow Wooden Fire
                  </span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Text Story Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center text-left"
            >
              <div className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3">
                <Award size={16} className="text-[#E6A817]" />
                <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Slow Cooking Heritage</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight leading-tight">
                Slow Firewood Stirring & Copper pot Cooking
              </h2>
              <h3 className="text-sm font-semibold text-[#8B5A2B] dark:text-[#E6A817] font-tamil tracking-wide mt-2">
                மண்வாசம் மாறாத விறகடுப்பு மற்றும் செம்பு உருளி தயாரிப்பு
              </h3>
              
              <p className="mt-6 text-sm sm:text-base text-[#614D4D] dark:text-[#FFF4D6]/70 leading-relaxed font-sans">
                At Vicky Sweets, we strongly reject automated machines and factory gas stoves. We stay true to our heritage: cooking inside massive traditional brass and copper vessels (Uruli) heated strictly by slow tamarind-wood firewood clay stoves.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#614D4D] dark:text-[#FFF4D6]/70 leading-relaxed font-sans">
                Stirring sweets by hand over a slow firewood flame distributes the heat evenly and caramelizes the palm jaggery into a deep, earthy golden syrup. This produces that signature, authentic melt-in-the-mouth taste you can only find in traditional South Indian homes.
              </p>
              
              <p className="mt-4 text-xs sm:text-sm text-[#8B5A2B] dark:text-[#E6A817]/90 leading-relaxed font-tamil font-medium italic border-l-2 border-[#6B1F1F] dark:border-[#E6A817] pl-4">
                "விறகடுப்பின் மிதமான தணலில், செம்பு பாத்திரங்களில் வைத்து பல மணிநேரம் கைப்பட கிளறி தயாரிக்கப்படும் ஸ்நாக்ஸ்கள் தனித்துவமான சுவை மற்றும் மண்வாசத்தோடு இருக்கும்."
              </p>

              <div className="mt-8">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest border border-emerald-500/20 dark:border-emerald-500/30 bg-emerald-500/5 px-4 py-2 rounded-full">
                  100% Traditional Handcrafted
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};
