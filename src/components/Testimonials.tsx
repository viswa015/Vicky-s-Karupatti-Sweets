import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

// Real South Indian Avatars
import karthikeyanImg from '../assets/karthikeyan.png';
import meenakshiImg from '../assets/meenakshi.png';
import vijayImg from '../assets/vijay.png';

interface Review {
  id: number;
  nameEn: string;
  nameTa: string;
  roleEn: string;
  roleTa: string;
  rating: number;
  textEn: string;
  textTa: string;
  avatar: string;
}

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<any>(null);


  const reviewsList: Review[] = [
    {
      id: 1,
      nameEn: "Karthikeyan Pandian",
      nameTa: "கார்த்திகேயன் பாண்டியன்",
      roleEn: "Madurai Resident",
      roleTa: "மதுரை வாசகர்",
      rating: 5,
      textEn: "Traditional taste exactly like homemade snacks. The crispiness of the Murukku and the exact glaze of the pure Karuppatti (palm jaggery) took me back to my childhood days in my grandmother's village.",
      textTa: "பாரம்பரிய சுவை அப்படியே வீட்டில் செய்வதை போலவே உள்ளது. முறுக்கின் மொறுமொறுப்பும் தூய்மையான கருப்பட்டி பாகின் இனிப்பும் என்னை கிராமத்து நாட்களுக்கு கொண்டு சென்றது.",
      avatar: karthikeyanImg,
    },
    {
      id: 2,
      nameEn: "Meenakshi Sundaram",
      nameTa: "மீனாட்சி சுந்தரம்",
      roleEn: "Verified Sweet Lover",
      roleTa: "பலகார பிரியர்",
      rating: 5,
      textEn: "Without a doubt, these are the absolute best Karuppatti snacks in Madurai. The Kadalai Mittai has perfect caramelization and doesn't stick to your teeth. Highly recommended for health-conscious sweet eaters!",
      textTa: "சந்தேகமே இல்லை, மதுரையில் சிறந்த கருப்பட்டி பலகாரங்கள் இதுவே. கடலை மிட்டாய் பக்குவமாக தயாரிக்கப்பட்டுள்ளது, பற்களில் ஒட்டவே இல்லை. ஆரோக்கிய பலகாரம் விரும்புவோருக்கு ஏற்றது!",
      avatar: meenakshiImg,
    },
    {
      id: 3,
      nameEn: "Vijay Raghavan",
      nameTa: "விஜய் ராகவன்",
      roleEn: "NRI Customer (USA)",
      roleTa: "அமெரிக்கா வாழ் வாடிக்கையாளர்",
      rating: 5,
      textEn: "Excellent quality and packaging. I ordered the gift assortments for Deepavali, and the packing kept the snacks extremely fresh. The Karuppatti Cookies are a masterpiece - perfect blend of butter and palm sugar.",
      textTa: "உயர்தர தரம் மற்றும் நேர்த்தியான பேக்கேஜிங். தீபாவளிக்காக ஆர்டர் செய்திருந்தேன், பலகாரங்கள் மிகவும் புதியதாக இருந்தன. கருப்பட்டி பிஸ்கட் ஒரு மாஸ்டர்பீஸ் - வெண்ணெய் மற்றும் கருப்பட்டியின் அருமையான கலவை.",
      avatar: vijayImg,
    },
  ];

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviewsList.length);
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
    resetTimer();
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviewsList.length);
    resetTimer();
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    resetTimer();
  };

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1A0D0D] transition-colors duration-500 overflow-hidden bg-kolam"
    >
      {/* Decorative quotes SVG watermark */}
      <div className="absolute left-10 top-1/4 w-32 h-32 opacity-[0.03] dark:opacity-[0.06] text-[#6B1F1F] pointer-events-none">
        <Quote size={128} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3">
            <MessageSquare size={16} />
            <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight">
            Loved By Families
          </h2>
          <p className="mt-4 text-base text-[#614D4D] dark:text-[#FFF4D6]/80 font-tamil">
            தலைமுறைகளாக தொடரும் எங்கள் வாடிக்கையாளர்களின் தூய அன்பு கதைகள்.
          </p>
        </div>

        {/* Carousel Slide Area with framer motion animations */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          
          {/* Arrow Buttons (Desktop) */}
          <button
            onClick={handlePrev}
            className="absolute left-[-20px] md:left-[-60px] p-3 rounded-full bg-[#FFF4D6] hover:bg-[#6B1F1F] dark:bg-[#4A1313] dark:hover:bg-[#E6A817] text-[#6B1F1F] hover:text-white dark:text-[#E6A817] dark:hover:text-[#2A1A1A] transition-all shadow-md active:scale-90 z-20 cursor-pointer border border-[#6B1F1F]/5 dark:border-[#E6A817]/10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-[-20px] md:right-[-60px] p-3 rounded-full bg-[#FFF4D6] hover:bg-[#6B1F1F] dark:bg-[#4A1313] dark:hover:bg-[#E6A817] text-[#6B1F1F] hover:text-white dark:text-[#E6A817] dark:hover:text-[#2A1A1A] transition-all shadow-md active:scale-90 z-20 cursor-pointer border border-[#6B1F1F]/5 dark:border-[#E6A817]/10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>

          {/* Testimonial Active Box */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.5 }}
                className="bg-[#FFF4D6]/40 dark:bg-[#2A1A1A]/40 p-8 md:p-12 rounded-premium border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box text-center flex flex-col items-center justify-center relative"
              >
                
                {/* User Avatar with Glowing Gold Border */}
                <div className="relative mb-5">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#E6A817] shadow-xl relative group">
                    <img 
                      src={reviewsList[activeIndex].avatar} 
                      alt={reviewsList[activeIndex].nameEn}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  {/* Subtle decorative gold star badge */}
                  <div className="absolute -bottom-1 -right-1 p-1 bg-[#6B1F1F] dark:bg-[#E6A817] text-white dark:text-[#2A1A1A] rounded-full shadow">
                    <Star size={10} className="fill-current text-[#E6A817] dark:text-[#6B1F1F]" />
                  </div>
                </div>

                {/* Stars Rating Row */}
                <div className="flex justify-center gap-1.5 mb-5">
                  {[...Array(reviewsList[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-current text-[#F4B400] dark:text-[#E6A817]" />
                  ))}
                </div>

                {/* Multilingual Review Content */}
                <p className="text-base sm:text-lg md:text-xl font-medium font-sans text-[#4A1313] dark:text-[#FFF4D6] leading-relaxed italic">
                  "{reviewsList[activeIndex].textEn}"
                </p>
                <p className="text-sm sm:text-base font-medium font-tamil text-[#8B5A2B] dark:text-[#E6A817] mt-4 leading-relaxed italic border-t border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 pt-4 w-full">
                  "{reviewsList[activeIndex].textTa}"
                </p>

                {/* Author Info */}
                <div className="mt-8">
                  <h4 className="text-base font-extrabold text-[#6B1F1F] dark:text-[#E6A817] font-serif leading-tight">
                    {reviewsList[activeIndex].nameEn}
                  </h4>
                  <h5 className="text-xs font-bold text-[#2A1A1A] dark:text-[#FFF4D6]/60 font-tamil uppercase tracking-widest mt-0.5">
                    {reviewsList[activeIndex].nameTa} • {reviewsList[activeIndex].roleEn} ({reviewsList[activeIndex].roleTa})
                  </h5>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Carousel Navigation Dot Indicators */}
        <div className="flex justify-center gap-3.5 mt-8">
          {reviewsList.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3.5 h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index 
                  ? 'bg-[#6B1F1F] dark:bg-[#E6A817] w-8' 
                  : 'bg-[#6B1F1F]/20 dark:bg-[#FFF4D6]/20'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
