import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Sparkles } from 'lucide-react';

type CategoryId = 'all' | 'sweets' | 'mittai' | 'savory' | 'fusion';

interface Category {
  id: CategoryId;
  nameEn: string;
  nameTa: string;
}

interface Product {
  id: string;
  nameEn: string;
  nameTa: string;
  descEn: string;
  descTa: string;
  svgGraphic: React.ReactNode;
  categoryId: CategoryId;
}

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const whatsappNumber = '919952323008';
  const message = `Hi Vicky Sweets, I'm interested in ordering your delicious "${product.nameEn} (${product.nameTa})"! Please share pricing and delivery options.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white dark:bg-[#1F1212] rounded-premium overflow-hidden border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box hover:border-[#E6A817] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
    >

      {/* Product Image Panel (Luxury SVG Graphics with Hover Zoom & Gold Shine Effect) */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#FFF4D6] to-[#FFF9E6] dark:from-[#2A1A1A] dark:to-[#1F1212] flex items-center justify-center p-8 border-b border-[#6B1F1F]/5 dark:border-[#E6A817]/5 gold-shine-effect">
        {/* Floating Sparkle on top */}
        <div className="absolute top-4 left-4 p-1.5 rounded-full bg-white/80 dark:bg-black/40 text-[#E6A817] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Sparkles size={14} className="animate-spin-slow" />
        </div>

        {/* Vector SVG Graphic inside transition wrapper */}
        <div className="w-full h-full max-w-[200px] max-h-[200px] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-2">
          {product.svgGraphic}
        </div>

        {/* Subtle Brand Watermark Label */}
        <div className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-widest text-[#6B1F1F]/30 dark:text-[#E6A817]/30 font-sans">
          VST Premium
        </div>
      </div>

      {/* Product Details Panel */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Badge */}
          <div className="text-[10px] font-bold tracking-widest text-[#E6A817] uppercase dark:text-[#E6A817]/80">
            ★ Traditional Specialty
          </div>

          {/* Titles */}
          <h3 className="text-xl font-extrabold text-[#6B1F1F] dark:text-[#E6A817] font-serif tracking-tight mt-1 group-hover:text-[#4A1313] transition-colors duration-300">
            {product.nameEn}
          </h3>
          <h4 className="text-sm font-bold text-[#2A1A1A] dark:text-[#FFF4D6] font-tamil mt-0.5">
            {product.nameTa}
          </h4>

          {/* Descriptions */}
          <p className="text-sm text-[#614D4D] dark:text-[#FFF4D6]/70 mt-3 leading-relaxed font-sans">
            {product.descEn}
          </p>
          <p className="text-xs text-[#8B5A2B] dark:text-[#E6A817]/80 mt-2 font-tamil leading-relaxed italic border-t border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 pt-2">
            {product.descTa}
          </p>
        </div>

        {/* Call to Action Button ("Mass" Design) */}
        <div className="mt-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full py-3.5 sm:py-4 rounded-[24px] bg-gradient-to-r from-[#8A2525] via-[#6B1F1F] to-[#4A1313] hover:from-[#F4D478] hover:via-[#E6A817] hover:to-[#B8860B] text-[#FFF4D6] hover:text-[#2A1A1A] font-black text-[13px] uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_8px_20px_-6px_rgba(107,31,31,0.6)] hover:shadow-[0_0_30px_rgba(230,168,23,0.5)] flex items-center justify-center gap-2.5 group/btn overflow-hidden border border-white/10 hover:border-white/50 hover:-translate-y-1"
          >
            {/* Animated Light Sweep Overlay */}
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] group-hover/btn:left-[200%] transition-all duration-700 ease-out" />
            
            <ShoppingCart size={18} className="group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-transform duration-300 relative z-10" />
            <span className="relative z-10">Add to Cart</span>
          </a>
        </div>
      </div>

    </motion.div>
  );
};

export const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const categories: Category[] = [
    { id: 'all', nameEn: 'All', nameTa: 'அனைத்தும்' },
    { id: 'sweets', nameEn: 'Sweets', nameTa: 'இனிப்புகள்' },
    { id: 'mittai', nameEn: 'Mittai & Urundai', nameTa: 'கடலை மிட்டாய்' },
    { id: 'savory', nameEn: 'Savory', nameTa: 'காரவகைகள்' },
    { id: 'fusion', nameEn: 'Fusion & Choc', nameTa: 'சாக்லேட்' },
  ];

  const productsList: Product[] = [
    {
      id: "karuppatti-mixture",
      categoryId: "savory",
      nameEn: "Karuppatti Mixture",
      nameTa: "கருப்பட்டி மிக்ஸர்",
      descEn: "A golden crispy mix of savory gram noodles, roasted cashew nuts, spices, and premium palm jaggery glaze.",
      descTa: "உயர்தர முந்திரி பருப்புகள் மற்றும் காரசாரமான மிக்ஸருடன் கூடிய சுவையான கருப்பட்டி மிக்ஸர்.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="160" rx="60" ry="12" fill="#000" fillOpacity="0.05" />
          {/* Golden Bowl */}
          <path d="M 40,120 C 40,170 160,170 160,120 Z" fill="#E6A817" stroke="#8B5A2B" strokeWidth="3" />
          {/* Bowl Rim */}
          <ellipse cx="100" cy="120" rx="60" ry="15" fill="#FFF4D6" stroke="#8B5A2B" strokeWidth="3" />
          {/* Mixture Pile */}
          <path d="M 55,120 C 55,75 145,75 145,120 Z" fill="#8B5A2B" />
          {/* Crisps details (yellow curls, cashew dots, raisins) */}
          <path d="M 70,110 Q 80,95 90,105 M 95,95 Q 105,108 115,90 M 110,115 Q 125,100 135,110" stroke="#F4B400" strokeWidth="4" strokeLinecap="round" />
          {/* Cashews in white/cream */}
          <ellipse cx="85" cy="115" rx="8" ry="4" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" transform="rotate(-20 85 115)" />
          <ellipse cx="115" cy="110" rx="8" ry="4" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" transform="rotate(30 115 110)" />
          <ellipse cx="100" cy="100" rx="8" ry="4" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" transform="rotate(-5 100 100)" />
          {/* Raisin Dots */}
          <circle cx="95" cy="115" r="4.5" fill="#4A1313" />
          <circle cx="120" cy="118" r="4.5" fill="#4A1313" />
          <circle cx="80" cy="105" r="4.5" fill="#4A1313" />
        </svg>
      ),
    },
    {
      id: "karuppatti-sevu",
      categoryId: "savory",
      nameEn: "Karuppatti Sevu",
      nameTa: "கருப்பட்டி சேவு",
      descEn: "Traditional long, pepper-infused chickpea crisp sticks enveloped in a sweet, rich organic jaggery syrup coating.",
      descTa: "மிளகு காரத்தன்மையுடன் கூடிய பாரம்பரிய காரச்சேவு, இனிப்பான இயற்கை கருப்பட்டியால் பிசையப்பட்டது.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="165" rx="55" ry="10" fill="#000" fillOpacity="0.05" />
          {/* Plate */}
          <ellipse cx="100" cy="155" rx="65" ry="15" fill="#FFF4D6" stroke="#8B5A2B" strokeWidth="2.5" />
          <ellipse cx="100" cy="155" rx="55" ry="11" fill="#FFFFFF" />
          {/* Crispy Sevu sticks piled diagonally */}
          <rect x="50" y="115" width="95" height="12" rx="4" fill="#8B5A2B" stroke="#6B1F1F" strokeWidth="1.5" transform="rotate(-15 100 120)" />
          <rect x="55" y="130" width="95" height="12" rx="4" fill="#8B5A2B" stroke="#6B1F1F" strokeWidth="1.5" transform="rotate(5 100 135)" />
          <rect x="45" y="100" width="95" height="12" rx="4" fill="#E6A817" stroke="#8B5A2B" strokeWidth="1.5" transform="rotate(10 100 105)" />
          <rect x="60" y="110" width="95" height="12" rx="4" fill="#F4B400" stroke="#8B5A2B" strokeWidth="1.5" transform="rotate(-8 100 115)" />
          {/* Sugar sprinkles dots */}
          <circle cx="85" cy="108" r="2.5" fill="#FFF" />
          <circle cx="115" cy="112" r="2.5" fill="#FFF" />
          <circle cx="100" cy="132" r="2.5" fill="#FFF" />
          <circle cx="75" cy="128" r="2.5" fill="#FFF" />
        </svg>
      ),
    },
    {
      id: "karuppatti-murukku",
      categoryId: "savory",
      nameEn: "Karuppatti Murukku",
      nameTa: "கருப்பட்டி முறுக்கு",
      descEn: "Exquisite, spiral-shaped rice-flour crackers, fried to perfection and glazed with caramelized palm sugar syrup.",
      descTa: "மொறுமொறுப்பான அரிசி மாவு முறுக்கு, பாரம்பரிய பாகு கருப்பட்டி இனிப்புடன் ஜொலிப்பது.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="165" rx="60" ry="10" fill="#000" fillOpacity="0.05" />
          {/* Plate */}
          <ellipse cx="100" cy="155" rx="70" ry="16" fill="#FFF4D6" stroke="#8B5A2B" strokeWidth="2.5" />
          <ellipse cx="100" cy="155" rx="60" ry="12" fill="#FFFFFF" />
          {/* Large Murukku Spiral (Glazed Brown-Gold) */}
          <g transform="translate(100, 115)">
            <circle cx="0" cy="0" r="40" fill="none" stroke="#8B5A2B" strokeWidth="7" strokeDasharray="18 10" />
            <circle cx="0" cy="0" r="30" fill="none" stroke="#E6A817" strokeWidth="6" strokeDasharray="14 8" />
            <circle cx="0" cy="0" r="20" fill="none" stroke="#F4B400" strokeWidth="5" strokeDasharray="10 6" />
            <circle cx="0" cy="0" r="10" fill="none" stroke="#8B5A2B" strokeWidth="4" />
            {/* Glaze highlights */}
            <path d="M -25,-25 Q -10,-35 15,-30" fill="none" stroke="#FFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
            <path d="M -15,15 Q 10,25 25,10" fill="none" stroke="#FFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
            {/* Sesame dots */}
            <circle cx="-15" cy="-10" r="2.5" fill="#2A1A1A" />
            <circle cx="15" cy="-20" r="2.5" fill="#2A1A1A" />
            <circle cx="-5" cy="20" r="2.5" fill="#2A1A1A" />
            <circle cx="20" cy="15" r="2.5" fill="#2A1A1A" />
          </g>
        </svg>
      ),
    },
    {
      id: "karuppatti-kadalai-mittai",
      categoryId: "mittai",
      nameEn: "Karuppatti Kadalai Mittai",
      nameTa: "கருப்பட்டி கடலை மிட்டாய்",
      descEn: "Premium roasted Madurai peanuts bound in thick, sticky, highly aromatic palm jaggery syrup, cut in neat squares.",
      descTa: "வறுத்த உயர்தர மணிலா கடலைகள், மணமிக்க கருப்பட்டி பாகுடன் சேர்க்கப்பட்ட பாரம்பரிய கடலை மிட்டாய்.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="165" rx="55" ry="10" fill="#000" fillOpacity="0.05" />
          {/* Plate */}
          <ellipse cx="100" cy="155" rx="65" ry="15" fill="#FFF4D6" stroke="#8B5A2B" strokeWidth="2.5" />
          {/* Kadalai Mittai Blocks piled up */}
          <g transform="translate(60, 95)">
            <rect x="0" y="0" width="38" height="38" rx="6" fill="#8B5A2B" stroke="#6B1F1F" strokeWidth="2" />
            <circle cx="10" cy="12" r="4" fill="#FFF4D6" />
            <circle cx="28" cy="15" r="4" fill="#FFF4D6" />
            <circle cx="18" cy="28" r="4" fill="#FFF4D6" />
          </g>
          <g transform="translate(102, 98) rotate(15)">
            <rect x="0" y="0" width="38" height="38" rx="6" fill="#8B5A2B" stroke="#6B1F1F" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="#FFF4D6" />
            <circle cx="26" cy="16" r="4" fill="#FFF4D6" />
            <circle cx="16" cy="26" r="4" fill="#FFF4D6" />
          </g>
          <g transform="translate(80, 115) rotate(-10)">
            <rect x="0" y="0" width="40" height="40" rx="6" fill="#E6A817" stroke="#8B5A2B" strokeWidth="2" />
            <circle cx="12" cy="14" r="4.5" fill="#FFF" />
            <circle cx="28" cy="12" r="4.5" fill="#FFF" />
            <circle cx="20" cy="28" r="4.5" fill="#FFF" />
            <circle cx="10" cy="26" r="3.5" fill="#8B5A2B" opacity="0.6" />
          </g>
        </svg>
      ),
    },
    {
      id: "karuppatti-cookies",
      categoryId: "fusion",
      nameEn: "Karuppatti Cookies",
      nameTa: "கருப்பட்டி குக்கீஸ்",
      descEn: "Premium oven-baked butter biscuits infused with rich organic palm jaggery, whole wheat flour, and cardamoms.",
      descTa: "இயற்கை கருப்பட்டி, கோதுமை மாவு மற்றும் ஏலக்காய் மணமிக்க மொறுமொறுப்பான வெண்ணெய் பிஸ்கட்.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="165" rx="55" ry="10" fill="#000" fillOpacity="0.05" />
          {/* Plate */}
          <ellipse cx="100" cy="155" rx="65" ry="15" fill="#FFF4D6" stroke="#8B5A2B" strokeWidth="2.5" />
          {/* Two Cookies overlapped */}
          <g transform="translate(75, 115)">
            <circle cx="0" cy="0" r="28" fill="#8B5A2B" stroke="#6B1F1F" strokeWidth="2" />
            {/* Scalloped edge outline */}
            <circle cx="0" cy="0" r="24" fill="none" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="-10" cy="-10" r="3.5" fill="#F4B400" />
            <circle cx="10" cy="-8" r="3.5" fill="#F4B400" />
            <circle cx="8" cy="10" r="3.5" fill="#F4B400" />
            <circle cx="-8" cy="10" r="3.5" fill="#F4B400" />
            <circle cx="0" cy="0" r="4.5" fill="#4A1313" />
          </g>
          <g transform="translate(120, 125) rotate(15)">
            <circle cx="0" cy="0" r="28" fill="#E6A817" stroke="#8B5A2B" strokeWidth="2" />
            <circle cx="0" cy="0" r="24" fill="none" stroke="#FFF" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="-8" cy="-8" r="3.5" fill="#8B5A2B" />
            <circle cx="8" cy="-8" r="3.5" fill="#8B5A2B" />
            <circle cx="8" cy="8" r="3.5" fill="#8B5A2B" />
            <circle cx="-8" cy="8" r="3.5" fill="#8B5A2B" />
            <circle cx="0" cy="0" r="4.5" fill="#F4B400" />
          </g>
        </svg>
      ),
    },
    {
      id: "traditional-snacks",
      categoryId: "savory",
      nameEn: "Traditional Snacks",
      nameTa: "பாரம்பரிய காரவகைகள்",
      descEn: "A handpicked heritage box of miscellaneous South Indian specialties: Oma Podi, Seedai, and Ribbon Pakoda.",
      descTa: "ஓமப்பொடி, சீடை, ரிப்பன் பகோடா போன்ற பல்வேறு பாரம்பரிய காரவகைகளின் ஆரோக்கியமான தொகுப்பு.",
      svgGraphic: (
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          {/* Shadow */}
          <ellipse cx="100" cy="165" rx="60" ry="11" fill="#000" fillOpacity="0.05" />
          {/* Clay Platter (Sattichatti) */}
          <ellipse cx="100" cy="155" rx="68" ry="16" fill="#8B5A2B" stroke="#4A1313" strokeWidth="3" />
          <ellipse cx="100" cy="153" rx="60" ry="12" fill="#E6A817" />
          {/* Various snacks inside */}
          {/* Ribbon Pakoda strips (Flat yellow bands) */}
          <path d="M 60,145 Q 80,120 100,145" fill="none" stroke="#F4B400" strokeWidth="6" strokeLinecap="round" />
          <path d="M 80,148 Q 100,125 120,145" fill="none" stroke="#F4B400" strokeWidth="6" strokeLinecap="round" />
          <path d="M 100,149 Q 120,130 140,144" fill="none" stroke="#F4B400" strokeWidth="6" strokeLinecap="round" />
          {/* Seedai balls (Small white circular balls) */}
          <circle cx="70" cy="138" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
          <circle cx="82" cy="140" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
          <circle cx="95" cy="135" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
          <circle cx="120" cy="138" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
          <circle cx="132" cy="136" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
          <circle cx="108" cy="132" r="5" fill="#FFF" stroke="#8B5A2B" strokeWidth="1" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="products"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3"
          >
            <ShoppingCart size={16} />
            <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Our Delicacies</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight"
          >
            Our Traditional Products
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#614D4D] dark:text-[#FFF4D6]/80"
          >
            இயற்கை முறையில் தயாரிக்கப்படும் உயர்தர கருப்பட்டி பலகாரங்களை ஆராய்ந்து இன்புறுங்கள்.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-[11px] sm:text-[13px] font-black tracking-[0.1em] uppercase transition-all duration-300 overflow-hidden ${
                activeCategory === cat.id
                  ? 'text-[#FFF4D6] shadow-[0_8px_20px_-6px_rgba(107,31,31,0.5)] dark:shadow-[0_8px_20px_-6px_rgba(230,168,23,0.3)]'
                  : 'text-[#6B1F1F] dark:text-[#E6A817] bg-white/60 dark:bg-[#2A1A1A]/40 backdrop-blur-md border border-[#6B1F1F]/10 dark:border-[#E6A817]/20 hover:bg-white dark:hover:bg-[#2A1A1A] hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-[#8A2525] via-[#6B1F1F] to-[#4A1313] dark:from-[#E6A817] dark:to-[#B8860B] z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ borderRadius: 9999 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat.nameEn}</span>
                <span className="text-[10px] opacity-90 font-tamil hidden lg:inline">{cat.nameTa}</span>
              </span>
            </button>
          ))}
        </motion.div>

        {/* Product Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          <AnimatePresence mode="popLayout">
            {productsList
              .filter((p) => activeCategory === 'all' || p.categoryId === activeCategory)
              .map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
            ))}
            
            {/* Empty State Fallback */}
            {productsList.filter((p) => activeCategory === 'all' || p.categoryId === activeCategory).length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center flex flex-col items-center justify-center"
              >
                <div className="w-20 h-20 bg-white/50 dark:bg-[#2A1A1A]/50 rounded-full flex items-center justify-center mb-4">
                  <Sparkles size={32} className="text-[#E6A817] opacity-50" />
                </div>
                <h3 className="text-xl font-bold text-[#6B1F1F] dark:text-[#E6A817] font-serif">More delicacies coming soon!</h3>
                <p className="text-[#614D4D] dark:text-[#FFF4D6]/70 mt-2 font-sans">We are currently crafting products for this category.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
