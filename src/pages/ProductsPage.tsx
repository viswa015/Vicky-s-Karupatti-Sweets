import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MessageCircle, Sparkles, Play } from 'lucide-react';

// Product Hero Background Asset
import productHeroImg from '../assets/productimage.png';

// About Video Asset
import aboutVideo from '../assets/aboutvideo.mp4';

// Story Background Asset
import probgImg from '../assets/probg.jpg';

// Realistic Product Photo Assets (AI-Generated food photography)
import cholamPoriImg from '../assets/cholam_pori_urundai.png';
import whiteCholamPoriImg from '../assets/white_cholam_pori_urundai.png';
import kambiPoriImg from '../assets/kambi_pori_urundai.png';
import vembarKaruppattiImg from '../assets/vembar_karuppatti.png';
import peanutButterChocImg from '../assets/peanut_butter_chocolate.png';
import kadalaiMittaiImg from '../assets/kadalai_mittai.png';
import gheeHalwaImg from '../assets/ghee_halwa.png';
import popcornImg from '../assets/popcorn.png';
import coconutLadduImg from '../assets/coconut_laddu.png';
import specialMixtureImg from '../assets/special_mixture.png';
import artisanChocolateImg from '../assets/artisan_chocolate.png';
import elluPuttuImg from '../assets/ellu_puttu.png';
import kamarkatImg from '../assets/kamarkat.png';
import karupaatiBadamMittaiImg from '../assets/karupaatibadammittai.png';
import neiMysoreParkImg from '../assets/nei_mysore_park.png';
import karupattiMunthiriMittaiImg from '../assets/karupattimunthirimittai.jpg';
import datesAlwaImg from '../assets/dates_alwa.png';



interface ProductItem {
  id: string;
  nameEn: string;
  nameTa: string;
  category: 'sweets' | 'brittle_balls' | 'savory' | 'fusion_choc';
  descEn: string;
  descTa: string;
  priceEstimate: string;
  imageSrc: string;
}

export const ProductsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'sweets' | 'brittle_balls' | 'savory' | 'fusion_choc'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPromoPaused, setIsPromoPaused] = useState(false);

  const productsList: ProductItem[] = [
    {
      id: `karuppatti-cholam-pori-urundai`,
      nameEn: `Karuppatti Cholam Pori Urundai`,
      nameTa: `கருப்பட்டி சோளப் பொரி உருண்டை`,
      category: `brittle_balls`,
      priceEstimate: `Traditional Millet Sweet`,
      imageSrc: cholamPoriImg,
      descEn: `Crispy, sweet popped sorghum millet balls bonded with dark caramelized palm jaggery.`,
      descTa: `சுவையான மற்றும் சத்துமிக்க சோளப் பொரி, இயற்கை கருப்பட்டி பாகுடன் உருண்டையாகப் பிசையப்பட்டது.`
    },
    {
      id: `karuppatti-popcorn`,
      nameEn: `Karuppatti Popcorn`,
      nameTa: `கருப்பட்டி பாப்கார்ன்`,
      category: `fusion_choc`,
      priceEstimate: `Modern Treat`,
      imageSrc: popcornImg,
      descEn: `Fresh hot popcorn coated in a rich, buttery, organic palm jaggery caramel glaze.`,
      descTa: `மொறுமொறுப்பான பாப்கார்ன், சுவையான வெண்ணெய் மற்றும் இயற்கை கருப்பட்டி கேரமலில் பிசையப்பட்டது.`
    },
    {
      id: `karuppatti-vellai-cholam-pori-urundai`,
      nameEn: `Karuppatti White Cholam Pori Urundai`,
      nameTa: `கருப்பட்டி வெள்ளைச் சோளப் பொரி உருண்டை`,
      category: `brittle_balls`,
      priceEstimate: `Organic Selection`,
      imageSrc: whiteCholamPoriImg,
      descEn: `Traditional white popped sorghum millet glazed with premium golden palm jaggery.`,
      descTa: `தூய வெள்ளைச் சோளப் பொரி மற்றும் இயற்கை கருப்பட்டியின் இனிமையான பாரம்பரிய கலவை.`
    },
    {
      id: `vembar-karuppatti`,
      nameEn: `Vembar Karuppatti`,
      nameTa: `வெம்பார் கருப்பட்டி`,
      category: `sweets`,
      priceEstimate: `Raw Palmyra Block`,
      imageSrc: vembarKaruppattiImg,
      descEn: `Traditional organic palm jaggery blocks sourced directly from palmyra trees in Vembar.`,
      descTa: `தூத்துக்குடி வெம்பார் பனைமரங்களில் இருந்து நேரடியாக இறக்கப்பட்டு தயாரிக்கப்படும் தூய கருப்பட்டி.`
    },

    {
      id: `karuppatti-kambi-pori-urundai`,
      nameEn: `Karuppatti Kambi Pori Urundai`,
      nameTa: `கருப்பட்டி கம்பி பொரி உருண்டை`,
      category: `brittle_balls`,
      priceEstimate: `High Crunch`,
      imageSrc: kambiPoriImg,
      descEn: `Extra crunchy puffed rice balls sweetened with premium, highly caramelized string-stage palm syrup.`,
      descTa: `கம்பி பதம் கொண்ட கருப்பட்டி பாகால் சுற்றப்பட்ட அதி மொறுமொறுப்பான பாரம்பரிய பொரி உருண்டை.`
    },
    {
      id: `karuppatti-kamarkat`,
      nameEn: `Karuppatti Kamarkat`,
      nameTa: `கருப்பட்டி காமர்கட்`,
      category: `sweets`,
      priceEstimate: `Childhood Heritage`,
      imageSrc: kamarkatImg,
      descEn: `The legendary hard-chew candy balls made of shredded coconut and dark palm jaggery syrup.`,
      descTa: `தேங்காய்த் துருவல் மற்றும் கருப்பட்டி பாகுடன் கூடிய கடினமான பாரம்பரிய காமர்கட் மிட்டாய்.`
    },
    {
      id: `karuppatti-kadalai-mittai`,
      nameEn: `Karuppatti Kadalai Mittai`,
      nameTa: `கருப்பட்டி கடலை மிட்டாய்`,
      category: `brittle_balls`,
      priceEstimate: `Madurai Classic`,
      imageSrc: kadalaiMittaiImg,
      descEn: `Crunchy roasted Madurai peanuts bound in thick, sticky, premium palm jaggery syrup.`,
      descTa: `மணமிக்க வறுத்த நிலக்கடலைகள், அடர்த்தியான பாரம்பரிய கருப்பட்டி பாகுடன் சேர்க்கப்பட்ட மிட்டாய்.`
    },
    {
      id: `karuppatti-coconut-laddu`,
      nameEn: `Karuppatti Coconut Laddu`,
      nameTa: `கருப்பட்டி தேங்காய் லட்டு`,
      category: `sweets`,
      priceEstimate: `Festive Special`,
      imageSrc: coconutLadduImg,
      descEn: `Soft, melt-in-the-mouth laddus made of fresh grated coconut, cardamom, and organic palm sugar.`,
      descTa: `தேங்காய்த் துருவல், ஏலக்காய் மற்றும் பனை வெல்லம் கொண்டு தயாரிக்கப்பட்ட மென்மையான லட்டு.`
    },
    {
      id: `special-mixture`,
      nameEn: `Special Mixture`,
      nameTa: `சிறப்பு மிக்ஸர்`,
      category: `savory`,
      priceEstimate: `Rich Savory`,
      imageSrc: specialMixtureImg,
      descEn: `A traditional crispy mix of chickpea flour noodles, roasted peanuts, cashews, spices, and curry leaves.`,
      descTa: `வறுத்த கடலை, முந்திரி, ஓமப்பொடி மற்றும் நறுமண மசாலாக்களுடன் கூடிய மொறுமொறுப்பான சிறப்பு மிக்ஸர்.`
    },
    {
      id: `karuppatti-chocolate`,
      nameEn: `Karuppatti Chocolate`,
      nameTa: `கருப்பட்டி சாக்லேட்`,
      category: `fusion_choc`,
      priceEstimate: `Pure Artisan`,
      imageSrc: artisanChocolateImg,
      descEn: `Exquisite hand-crafted dark chocolate bar sweetened solely with pure organic palm jaggery.`,
      descTa: `சுத்தமான இயற்கை பனை வெல்லத்தினால் தயாரிக்கப்பட்ட உயர்தர நறுமணக் கசப்புச் சாக்லேட்.`
    },
    {
      id: `karuppatti-ellu-puttu`,
      nameEn: `Karuppatti Ellu Puttu`,
      nameTa: `கருப்பட்டி எள்ளுப் புட்டு`,
      category: `sweets`,
      priceEstimate: `Wellness Heritage`,
      imageSrc: elluPuttuImg,
      descEn: `A highly nutritious steamed sweet powder made of organic black sesame seeds and pure palm sugar.`,
      descTa: `கருப்பு எள், அரிசி மாவு மற்றும் வாசனைமிக்க கருப்பட்டி கலந்த சத்துமிக்க எள்ளுப் புட்டு.`
    },
    {
      id: `karuppatti-munthiri-mittai`,
      nameEn: `Karuppatti Munthiri Mittai`,
      nameTa: `கருப்பட்டி முந்திரி மிட்டாய்`,
      category: `brittle_balls`,
      priceEstimate: `Royal Brittle`,
      imageSrc: karupattiMunthiriMittaiImg,
      descEn: `Luxury crunchy brittle squares packed with split roasted cashew nuts and Vembar palm sugar.`,
      descTa: `அதிக அளவு வறுத்த முந்திரி பருப்புகள் மற்றும் பனை வெல்லம் கலந்த ஆடம்பர முந்திரி மிட்டாய்.`
    },
    {
      id: `karuppatti-badam-mittai`,
      nameEn: `Karuppatti Badam Mittai`,
      nameTa: `கருப்பட்டி பாதாம் மிட்டாய்`,
      category: `brittle_balls`,
      priceEstimate: `Premium Almond`,
      imageSrc: karupaatiBadamMittaiImg,
      descEn: `Premium whole blanched almonds embedded in a golden-brown sweet organic palm jaggery matrix.`,
      descTa: `உயர்தர பாதாம் பருப்புகள் மற்றும் தூய பனை வெல்லத்தால் தயாரிக்கப்பட்ட சத்துமிக்க பாதாம் மிட்டாய்.`
    },
    {
      id: `karuppatti-kadalai-mittai-royal`,
      nameEn: `Royal Karuppatti Kadalai Mittai`,
      nameTa: `ராயல் கருப்பட்டி கடலை மிட்டாய்`,
      category: `brittle_balls`,
      priceEstimate: `Signature Sweet`,
      imageSrc: kadalaiMittaiImg,
      descEn: `Double-roasted handpicked premium peanuts fused with first-press dark organic Vembar palm sugar.`,
      descTa: `சிறப்பாகத் தேர்ந்தெடுக்கப்பட்ட நிலக்கடலைகள் மற்றும் முதல் தரம் வாய்ந்த வெம்பார் கருப்பட்டி கலந்த ராயல் மிட்டாய்.`
    },
    {
      id: `karuppatti-co-co-mittai`,
      nameEn: `Karuppatti Co Co Mittai`,
      nameTa: `கருப்பட்டி கோகோ மிட்டாய்`,
      category: `brittle_balls`,
      priceEstimate: `Chocolate Coconut`,
      imageSrc: peanutButterChocImg,
      descEn: `A unique fusion of grated dry coconut, dark cocoa powder, and caramelized palm jaggery.`,
      descTa: `உலர் தேங்காய்த் துருவல், தூய கோகோ தூள் மற்றும் இயற்கை பனை வெல்லம் கலந்த நவீன மிட்டாய்.`
    },
    {
      id: `dates-halwa`,
      nameEn: `Dates Halwa`,
      nameTa: `பேரிச்சம்பழ அல்வா`,
      category: `sweets`,
      priceEstimate: `Premium Dates Sweet`,
      imageSrc: datesAlwaImg,
      descEn: `Rich, sticky, melt-in-the-mouth dessert made of pure mashed Arab dates, palm jaggery, and ghee.`,
      descTa: `அரேபிய பேரிச்சம்பழம், பனை வெல்லம் மற்றும் சுத்தமான நெய் கொண்டு திரட்டப்பட்ட சுவையான அல்வா.`
    },
    {
      id: `ghee-wheat-halwa`,
      nameEn: `Ghee Wheat Halwa`,
      nameTa: `நெய் கோதுமை அல்வா`,
      category: `sweets`,
      priceEstimate: `Slow-Cooked Gold`,
      imageSrc: gheeHalwaImg,
      descEn: `A traditional South Indian masterpiece of wheat milk cooked slowly in iron kadai with organic jaggery and cow ghee.`,
      descTa: `கோதுமைப் பால், பனை வெல்லம் மற்றும் சுத்தமான நெய்யில் மெதுவாகக் கிளறப்பட்ட பாரம்பரிய அல்வா.`
    },
    {
      id: `nei-mysore-pak`,
      nameEn: `Nei Mysore Pak`,
      nameTa: `நெய் மைசூர் பாக்`,
      category: `sweets`,
      priceEstimate: `Melt-in-mouth Gold`,
      imageSrc: neiMysoreParkImg,
      descEn: `Rich, porous, traditional sweet made of roasted chickpea flour, pure cow ghee, and natural palm sugar.`,
      descTa: `வறுத்த கடலை மாவு, அதிக நெய் மற்றும் பனை வெல்லத்தால் தயாரிக்கப்பட்டு வாயில் கரையும் மைசூர் பாக்.`
    }
  ];

  const handleWhatsappEnquiry = (product: ProductItem) => {
    const text = `Hi Vicky Sweets, I'm interested in ordering your delicious "${product.nameEn} (${product.nameTa})"! Please share pricing and delivery options.`;
    const url = `https://wa.me/919952323008?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const filteredProducts = productsList.filter((product) => {
    const matchesTab = activeTab === 'all' || product.category === activeTab;
    const matchesSearch =
      product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameTa.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 min-h-screen">
      
      {/* Page Header with Animated Background Image */}
      <div className="relative py-28 px-4 text-center border-b border-[#E6A817]/20 overflow-hidden bg-black flex items-center justify-center min-h-[300px]">

        {/* Continuous slow zoom background */}
        <motion.div
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.12, opacity: 0.85 }}
          transition={{
            scale: { duration: 8, ease: 'linear', repeat: Infinity, repeatType: 'mirror' },
            opacity: { duration: 1.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${productHeroImg})` }}
        />

        {/* Glassmorphic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-[#4A1313]/45 to-black/80 z-10 backdrop-blur-[1px]" />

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
              Pristine Taste Showcase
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

            {/* "Traditional" — swoops from bottom-left */}
            <motion.span
              initial={{ opacity: 0, x: -80, y: 40, rotate: -18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.46 }}
              className="inline-block text-[#FFF4D6]"
            >
              Traditional
            </motion.span>

            <span className="inline-block w-4" />

            {/* "Products" — swoops from bottom-right */}
            <motion.span
              initial={{ opacity: 0, x: 80, y: 40, rotate: 18 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 100, delay: 0.62 }}
              className="inline-block text-[#FFF4D6]"
            >
              Products
            </motion.span>
          </h1>

          {/* Tamil subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
            className="text-sm md:text-base font-bold text-[#E6A817] font-tamil mt-4 drop-shadow-md tracking-wide"
          >
            இயற்கை கருப்பட்டி பலகாரங்களை ஆராய்ந்து ஆர்டர் செய்யுங்கள்.
          </motion.p>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          CINEMATIC AUTO-PLAY VIDEO SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFF4D6] dark:bg-[#150D0D] transition-colors duration-500 overflow-hidden">

        {/* Beautiful Watercolor Background Image (probg.jpg) */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500"
          style={{ backgroundImage: `url(${probgImg})` }}
        />

        {/* Soft elegant glassmorphic/blur overlay to blend flowers and texture */}
        <div className="absolute inset-0 bg-white/40 dark:bg-[#150D0D]/85 z-0 backdrop-blur-[1px]" />

        {/* Decorative ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E6A817]/10 dark:bg-[#E6A817]/5 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-[#6B1F1F]/15 dark:bg-[#6B1F1F]/5 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <Play size={14} className="text-[#6B1F1F] dark:text-[#E6A817]" />
              <span className="text-[10px] font-extrabold tracking-[0.25em] text-[#6B1F1F] dark:text-[#E6A817] uppercase">
                Watch Our Story
              </span>
              <Play size={14} className="text-[#6B1F1F] dark:text-[#E6A817] rotate-180" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-serif text-[#6B1F1F] dark:text-[#FFF4D6] tracking-tight">
              The Art Behind Our Sweets
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B1F1F]/80 dark:text-[#FFF4D6]/60 font-tamil max-w-xl mx-auto">
              எங்கள் பாரம்பரிய இனிப்புகள் எவ்வாறு தயாரிக்கப்படுகின்றன என்பதைக் காணுங்கள்
            </p>
          </motion.div>

          {/* Video Container */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[20px] sm:rounded-[28px] border border-[#E6A817]/20 shadow-[0_0_60px_rgba(230,168,23,0.12)] group"
          >
            {/* Spinning decorative glow behind the video */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 bg-gradient-to-tr from-[#E6A817]/20 via-[#6B1F1F]/20 to-[#E6A817]/30 rounded-[32px] blur-xl opacity-75 dark:opacity-50 pointer-events-none z-0"
            />

            {/* Corner Decorative Ornaments (floating and spinning) */}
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

            {/* Outer glow ring */}
            <div className="absolute -inset-[1px] rounded-[20px] sm:rounded-[28px] bg-gradient-to-br from-[#E6A817]/30 via-transparent to-[#6B1F1F]/20 pointer-events-none z-20" />

            {/* Animated glowing border overlay */}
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

            {/* Video Element */}
            <video
              ref={(el) => {
                if (el) {
                  el.setAttribute('muted', 'true');
                  el.defaultMuted = true;
                  el.muted = true;
                }
              }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPause={(e) => {
                e.currentTarget.play().catch(() => {});
              }}
              className="w-full max-h-[380px] md:max-h-[500px] object-cover rounded-[20px] sm:rounded-[28px] relative z-10 bg-black"
            >
              <source src={aboutVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Bottom gradient fade for smooth transition */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0D0808]/40 to-transparent pointer-events-none z-20" />

            {/* Subtle corner branding */}
            <div className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#E6A817]/70 uppercase">
                Vicky Sweets & Traditions
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          INFINITE AUTO-SCROLLING PRODUCT STRIP LIGHT
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden py-10 bg-gradient-to-r from-[#6B1F1F]/10 via-transparent to-[#6B1F1F]/10 border-y border-[#E6A817]/30 dark:border-[#E6A817]/20">
        
        {/* Custom Styles for Infinite Ticker */}
        <style>{`
          @keyframes infiniteTicker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .ticker-track {
            display: flex;
            width: max-content;
            animation: infiniteTicker 40s linear infinite;
          }
          .ticker-track:hover {
            animation-play-state: paused;
          }
          .gold-glow-strip {
            box-shadow: 0 0 15px rgba(230, 168, 23, 0.4);
          }
        `}</style>

        {/* Ambient Top & Bottom Glowing Golden "Light Strips" */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E6A817] to-transparent gold-glow-strip" />
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E6A817] to-transparent gold-glow-strip" />

        {/* Infinite Ticker Container */}
        <div className="relative flex overflow-hidden">
          <div className="ticker-track gap-6 px-4">
            
            {/* Double the list to create a seamless infinite loop */}
            {[...productsList, ...productsList].map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                onClick={() => handleWhatsappEnquiry(product)}
                className="flex items-center gap-4 bg-white/60 dark:bg-[#1E1111]/60 backdrop-blur-md px-5 py-3 rounded-full border border-[#E6A817]/30 dark:border-[#E6A817]/15 shadow-md hover:border-[#E6A817] dark:hover:border-[#E6A817] hover:scale-105 transition-all duration-300 cursor-pointer select-none whitespace-nowrap"
              >
                {/* Circular Product Image */}
                <div className="w-12 h-12 rounded-full overflow-hidden border-[1.5px] border-[#E6A817] flex-shrink-0 bg-black">
                  <img
                    src={product.imageSrc}
                    alt={product.nameEn}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-extrabold text-[#6B1F1F] dark:text-[#E6A817] font-serif leading-none">
                      {product.nameEn}
                    </span>
                    <span className="text-[8px] font-black bg-[#E6A817]/25 text-[#8B5A2B] dark:text-[#E6A817] px-1.5 py-0.5 rounded uppercase tracking-wider">
                      {product.category === 'fusion_choc' ? 'Fusion' : product.category === 'sweets' ? 'Sweet' : 'Snack'}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#2A1A1A] dark:text-[#FFF4D6]/80 font-tamil mt-1 leading-none">
                    {product.nameTa}
                  </span>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Filter and Search Bar Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white dark:bg-[#1F1212] p-6 rounded-premium border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: 'all', name: 'All / அனைத்தும்' },
              { id: 'sweets', name: 'Sweets / இனிப்புகள்' },
              { id: 'brittle_balls', name: 'Mittai & Urundai / கடலை மிட்டாய்' },
              { id: 'savory', name: 'Savory / காரவகைகள்' },
              { id: 'fusion_choc', name: 'Fusion & Choc / சாக்லேட்' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#6B1F1F] dark:bg-[#E6A817] text-white dark:text-[#2A1A1A] shadow-md'
                    : 'bg-[#FFF4D6]/50 hover:bg-[#FFF4D6] dark:bg-[#2A1A1A]/50 dark:hover:bg-[#2A1A1A] text-[#6B1F1F] dark:text-[#FFF4D6]/70 border border-transparent hover:border-[#6B1F1F]/10 dark:hover:border-[#E6A817]/10'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jaggery snacks..."
              className="w-full pl-10 pr-4 py-3 rounded-full border border-[#6B1F1F]/20 dark:border-[#E6A817]/20 focus:outline-none focus:ring-2 focus:ring-[#6B1F1F] dark:focus:ring-[#E6A817] bg-transparent text-sm text-[#2A1A1A] dark:text-[#FFF4D6]"
            />
            <Search className="absolute left-3.5 top-3.5 text-gray-400 dark:text-[#FFF4D6]/40" size={16} />
          </div>

        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (

              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 40, rotateX: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                whileHover={{
                  y: -12,
                  rotateX: 5,
                  rotateY: -5,
                  scale: 1.02,
                  transition: { duration: 0.35, ease: "easeOut" }
                }}
                transition={{
                  type: "spring",
                  stiffness: 95,
                  damping: 14,
                  delay: index * 0.05
                }}
                className="group bg-white dark:bg-[#1F1212] rounded-premium overflow-hidden border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box hover:border-[#E6A817] dark:hover:border-[#E6A817] hover:shadow-[0_20px_50px_rgba(230,168,23,0.18)] dark:hover:shadow-[0_20px_50px_rgba(230,168,23,0.12)] transition-all duration-500 flex flex-col justify-between"
                style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              >
                {/* Product Cover Image (Highly Realistic!) */}
                {product.imageSrc ? (
                  <div className="relative h-60 overflow-hidden border-b border-[#6B1F1F]/5 dark:border-[#E6A817]/5 gold-shine-effect bg-black">
                    <div className="absolute top-4 left-4 p-1.5 rounded-full bg-black/60 text-[#E6A817] z-10 backdrop-blur-md border border-white/10">
                      <Sparkles size={14} className="animate-spin-slow" />
                    </div>
                    <img
                      src={product.imageSrc}
                      alt={product.nameEn}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-115 group-hover:rotate-2"
                    />
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#6B1F1F] dark:bg-[#E6A817] text-[#FFF4D6] dark:text-[#2A1A1A] text-[9px] font-bold uppercase tracking-widest font-sans z-10 shadow-lg border border-white/5">
                      {product.priceEstimate}
                    </div>
                  </div>
                ) : null}

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] font-bold tracking-widest text-[#E6A817] uppercase block">
                        ★ VST Organic Selection
                      </span>
                      {!product.imageSrc && (
                        <span className="px-3 py-1 rounded-full bg-[#6B1F1F] dark:bg-[#E6A817] text-[#FFF4D6] dark:text-[#2A1A1A] text-[9px] font-bold uppercase tracking-widest font-sans shadow-sm border border-white/5">
                          {product.priceEstimate}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-extrabold text-[#6B1F1F] dark:text-[#E6A817] font-serif tracking-tight mt-1">
                      {product.nameEn}
                    </h3>
                    <h4 className="text-sm font-bold text-[#2A1A1A] dark:text-[#FFF4D6] font-tamil mt-0.5">
                      {product.nameTa}
                    </h4>
                    <p className="text-sm text-[#614D4D] dark:text-[#FFF4D6]/70 mt-3 leading-relaxed min-h-[40px]">
                      {product.descEn}
                    </p>
                    <p className="text-xs text-[#8B5A2B] dark:text-[#E6A817]/80 mt-2 font-tamil leading-relaxed italic border-t border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 pt-2">
                      {product.descTa}
                    </p>
                  </div>

                  {/* WhatsApp Enquiry Button */}
                  <div className="mt-6">
                    <button
                      onClick={() => handleWhatsappEnquiry(product)}
                      className="w-full py-3.5 rounded-[20px] bg-gradient-to-r from-[#6B1F1F] to-[#4A1313] hover:from-[#E6A817] hover:to-[#F4B400] text-white hover:text-[#2A1A1A] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group/btn border border-[#E6A817]/10 cursor-pointer"
                    >
                      <MessageCircle size={15} />
                      <span>Send Enquiry</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-[#1F1212] rounded-premium border border-dashed border-[#6B1F1F]/10 dark:border-[#E6A817]/10 p-8">
            <p className="text-base text-gray-500 dark:text-[#FFF4D6]/50 font-sans">
              No products found matching your search. Try another query!
            </p>
          </div>
        )}
      </section>

    </div>
  );
};
