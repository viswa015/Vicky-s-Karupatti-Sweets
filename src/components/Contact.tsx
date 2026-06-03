import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Send, CheckCircle2, Copy } from 'lucide-react';
import thankuImg from '../assets/thanku.jpg';

// Sweet images for patchwork background
import cholamPoriImg from '../assets/cholam_pori_urundai.png';
import whiteCholamPoriImg from '../assets/white_cholam_pori_urundai.png';
import vembarKaruppattiImg from '../assets/vembar_karuppatti.png';
import peanutButterChocImg from '../assets/peanut_butter_chocolate.png';
import kambiPoriImg from '../assets/kambi_pori_urundai.png';
import popcornImg from '../assets/popcorn.png';
import kamarkatImg from '../assets/kamarkat.png';
import kadalaiMittaiImg from '../assets/kadalai_mittai.png';
import coconutLadduImg from '../assets/coconut_laddu.png';
import specialMixtureImg from '../assets/special_mixture.png';
import artisanChocolateImg from '../assets/artisan_chocolate.png';
import elluPuttuImg from '../assets/ellu_puttu.png';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: '', phone: '' });
  const [copied, setCopied] = useState(false);

  const whatsappNumber = '919952323008';
  const addressText = "Door No.5, Pankajam Colony 1st Street, Kamarajar Salai, Madurai - 625009, Tamil Nadu, India";

  // Staggered 3D Flip-up Spring Animation Configuration (Highly Premium/Masa Style!)
  const titleText = "Contact Vicky Sweets";
  const titleCharacters = Array.from(titleText);

  const typewriterContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.05, 
        delayChildren: 0.25 
      },
    },
  };

  const typewriterChild = {
    hidden: { 
      opacity: 0, 
      y: 35,
      rotateX: -90,
      scale: 0.4
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 10,
        stiffness: 180,
      },
    },
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', phone: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name / பெயர் தேவை';
      isValid = false;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number / தொலைபேசி எண் தேவை';
      isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number / செல்லுபடியாகும் எண் தேவை';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const directWhatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Vicky Sweets! I'd like to place an order or make an enquiry about your traditional jaggery snacks."
  )}`;

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      {/* Beautiful patchwork grid background of Karuppatti sweets */}
      <div className="absolute inset-0 z-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 h-full w-full opacity-[0.15] dark:opacity-[0.06] overflow-hidden pointer-events-none">
        <img src={cholamPoriImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={whiteCholamPoriImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={vembarKaruppattiImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={peanutButterChocImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={kambiPoriImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={popcornImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={kamarkatImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={kadalaiMittaiImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={coconutLadduImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={specialMixtureImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={artisanChocolateImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
        <img src={elluPuttuImg} alt="Karuppatti Sweets" className="w-full h-full object-cover grayscale-[30%] dark:grayscale-[60%]" />
      </div>

      {/* Soft gradient overlay for text readability and artistic blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/95 dark:from-[#150D0D]/95 dark:via-[#150D0D]/90 dark:to-[#150D0D]/95 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#FFFFFF_80%)] dark:bg-[radial-gradient(circle_at_center,transparent_20%,#150D0D_85%)] z-0 pointer-events-none" />
      <style>{`
        @keyframes textShine {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .vfx-contact-shine {
          background: linear-gradient(
            to right, 
            #6B1F1F 15%, 
            #E6A817 35%, 
            #FFF4D6 50%, 
            #E6A817 65%, 
            #6B1F1F 85%
          );
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: textShine 6s linear infinite;
        }
        .dark .vfx-contact-shine {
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

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Animated Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          {/* Get in Touch Badge - bounces in with a scale spring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 180, damping: 14 }}
            className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-[#FFF4D6] dark:bg-[#4A1313] text-[#6B1F1F] dark:text-[#E6A817] border border-[#6B1F1F]/10 dark:border-[#E6A817]/25 shadow-sm mb-4 cursor-pointer hover:scale-105 transition-transform duration-300"
          >
            <MessageSquare size={14} className="animate-pulse text-[#E6A817]" />
            <span className="text-[10px] uppercase font-black tracking-[0.2em] font-sans">Get in Touch</span>
          </motion.div>
          
          {/* Contact Vicky Sweets Title - Staggered 3D Flip-up Spring & Gold Shimmer */}
          <motion.h2
            variants={typewriterContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-black font-serif tracking-tight vfx-contact-shine leading-tight pb-1 flex flex-wrap justify-center items-center select-none"
          >
            {titleCharacters.map((char, index) => (
              <motion.span
                key={index}
                variants={typewriterChild}
                style={{ transformOrigin: "bottom center" }}
                className={char === " " ? "w-2.5 sm:w-3.5" : ""}
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>

          {/* Tamil Subtitle - rises smoothly with a slight delay */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-4 text-sm sm:text-base text-[#6B1F1F] font-extrabold font-tamil leading-relaxed tracking-wide bg-[#FFF4D6]/80 border border-[#E6A817]/30 backdrop-blur-md px-6 py-2.5 rounded-full inline-block shadow-lg hover:scale-105 transition-transform duration-300 select-none cursor-default"
          >
            உங்களுக்கு தேவையான தின்பண்டங்களை நேரடியாக ஆர்டர் செய்ய எங்களை தொடர்பு கொள்ளவும்.
          </motion.p>
        </div>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: Premium Validation Form Panel with Dynamic Glowing Outer Ring */}
          <div className="lg:col-span-7 relative group">
            
            {/* Dynamic glowing background ring that pulses and scales */}
            <motion.div
              animate={{
                scale: [1, 1.015, 1],
                opacity: [0.35, 0.65, 0.35],
                boxShadow: [
                  "0 0 20px rgba(107, 31, 31, 0.15)",
                  "0 0 35px rgba(230, 168, 23, 0.45)",
                  "0 0 20px rgba(107, 31, 31, 0.15)"
                ]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -inset-1 rounded-premium z-0 pointer-events-none bg-gradient-to-r from-[#6B1F1F]/20 via-[#E6A817]/35 to-[#6B1F1F]/20 blur-[8px] dark:from-[#E6A817]/10 dark:via-[#F4B400]/25 dark:to-[#E6A817]/10 transition-all duration-500"
            />

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative z-10 w-full h-full bg-white dark:bg-[#1E0F0F] p-8 md:p-10 rounded-premium border border-[#6B1F1F]/10 dark:border-white/10 group-hover:border-[#E6A817]/40 dark:group-hover:border-[#E6A817]/50 transition-all duration-500 shadow-[0_8px_32px_0_rgba(107,31,31,0.08)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-extrabold text-black dark:text-white font-serif leading-tight">
                    Send an Enquiry
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/30 animate-pulse font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active Support / உடனடி பதில்
                  </span>
                </div>
                <p className="text-sm text-[#8B5A2B] dark:text-[#FFF4D6]/60 mt-1.5 font-semibold tracking-wide font-tamil">
                  விவரங்களை கீழே பூர்த்தி செய்து அனுப்பவும்.
                </p>

                {/* Elegant Gold Divider */}
                <div className="mt-4 mb-6 flex items-center gap-2">
                  <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#E6A817]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E6A817]" />
                  <div className="h-[1px] w-full bg-gradient-to-r from-[#E6A817]/40 to-transparent" />
                </div>

                {/* Success Notification Alert Banner */}
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 rounded-[12px] border border-emerald-200 dark:border-emerald-900/50 flex items-center gap-3 text-sm font-semibold"
                  >
                    <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <span>Enquiry submitted successfully! We will call you soon.</span>
                      <br />
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-tamil font-normal">
                        தகவல் வெற்றிகரமாக அனுப்பப்பட்டது! விரைவில் உங்களை தொடர்புகொள்வோம்.
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Interactive Form */}
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  
                  {/* Name */}
                  <div className="relative">
                    <label htmlFor="name" className="text-xs font-bold text-black dark:text-white uppercase tracking-wider block mb-2 font-sans">
                      Name / பெயர் *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className={`w-full px-4 py-3.5 rounded-[16px] border ${
                        errors.name ? 'border-red-500 bg-red-50/10' : 'border-[#6B1F1F]/20 dark:border-[#E6A817]/20'
                      } focus:outline-none focus:ring-2 focus:ring-[#E6A817] dark:focus:ring-[#E6A817] bg-white dark:bg-transparent text-[#2A1A1A] dark:text-[#FFF4D6] transition-all placeholder-[#8B5A2B]/40`}
                    />
                    {errors.name && <p className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label htmlFor="phone" className="text-xs font-bold text-black dark:text-white uppercase tracking-wider block mb-2 font-sans">
                      Phone / தொலைபேசி எண் *
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter 10-digit number"
                      className={`w-full px-4 py-3.5 rounded-[16px] border ${
                        errors.phone ? 'border-red-500 bg-red-50/10' : 'border-[#6B1F1F]/20 dark:border-[#E6A817]/20'
                      } focus:outline-none focus:ring-2 focus:ring-[#E6A817] dark:focus:ring-[#E6A817] bg-white dark:bg-transparent text-[#2A1A1A] dark:text-[#FFF4D6] transition-all placeholder-[#8B5A2B]/40`}
                    />
                    {errors.phone && <p className="text-xs font-bold text-red-500 mt-1 font-sans">{errors.phone}</p>}
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <label htmlFor="message" className="text-xs font-bold text-black dark:text-white uppercase tracking-wider block mb-2 font-sans">
                      Message / செய்தி
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Type details of your order requirement here..."
                      className="w-full px-4 py-3.5 rounded-[16px] border border-[#6B1F1F]/20 dark:border-[#E6A817]/20 focus:outline-none focus:ring-2 focus:ring-[#E6A817] dark:focus:ring-[#E6A817] bg-white dark:bg-transparent text-[#2A1A1A] dark:text-[#FFF4D6] transition-all resize-none placeholder-[#8B5A2B]/40"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-[20px] bg-[#6B1F1F] hover:bg-[#4A1313] dark:bg-[#E6A817] dark:hover:bg-[#F4B400] text-white dark:text-[#2A1A1A] font-bold text-sm tracking-wider uppercase shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer gold-shine-effect"
                  >
                    <Send size={16} />
                    <span>{isSubmitting ? 'Sending...' : 'Submit Enquiry'}</span>
                  </button>

                  {/* Thank You Graphic Image */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="mt-6 flex justify-center w-full"
                  >
                    <div className="relative rounded-[16px] overflow-hidden border border-white/15 shadow-2xl w-full">
                      <img
                        src={thankuImg}
                        alt="Thank You for Enquiring"
                        className="w-full h-32 sm:h-40 object-cover object-center block"
                      />
                    </div>
                  </motion.div>

                </form>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Direct Info & Map Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            {/* Contact Details Card */}
            <div className="bg-white/40 dark:bg-[#1E0F0F]/45 backdrop-blur-3xl p-8 rounded-premium border border-white/30 dark:border-white/15 shadow-[0_8px_32px_0_rgba(107,31,31,0.06)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.35)] flex-1">
              <h3 className="text-2xl font-extrabold text-[#E6A817] dark:text-[#E6A817] font-serif leading-tight">
                Vicky Sweets VST
              </h3>
              <p className="text-xs uppercase font-extrabold text-[#8B5A2B] dark:text-[#FFF4D6]/70 mt-0.5 tracking-widest font-sans">
                Authentic Jaggery Sweets Shop
              </p>

              <div className="mt-8 space-y-6">
                {/* Address Row */}
                <div className="flex items-start gap-4 p-4.5 rounded-[18px] bg-white/20 dark:bg-black/15 border border-white/20 dark:border-white/5 hover:border-[#E6A817]/40 dark:hover:border-[#E6A817]/30 hover:bg-white/35 dark:hover:bg-black/25 hover:-translate-y-1 transition-all duration-300 shadow-sm backdrop-blur-md">
                  <div className="p-3.5 rounded-full bg-red-50 dark:bg-[#4A1313] text-red-500 dark:text-red-400 shrink-0 border border-red-200 dark:border-red-500/20 relative flex items-center justify-center shadow-[0_4px_15px_rgba(239,68,68,0.2)] dark:shadow-none">
                    {/* Framer Motion Red Radar Pulse with 1.5s Pause Gap */}
                    <motion.span 
                      animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                      transition={{
                        duration: 1.2,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 1.5,
                      }}
                      className="absolute inset-0 rounded-full bg-red-400/20 dark:bg-red-500/30" 
                    />
                    
                    {/* Bouncing Map Pin Icon with 1.8s Pause Gap */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 0.8,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 1.8,
                      }}
                      className="relative z-10 text-red-500 dark:text-red-400 flex items-center justify-center"
                    >
                      <MapPin size={18} />
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold text-gray-500 dark:text-[#FFF4D6]/50 uppercase tracking-widest">Address</span>
                    <p className="text-sm font-semibold text-[#2A1A1A] dark:text-[#FFF4D6] leading-relaxed mt-1 font-sans">
                      Door No.5, <br />
                      Pankajam Colony 1st Street, <br />
                      Kamarajar Salai, Madurai - 625009, <br />
                      Tamil Nadu, India
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        onClick={handleCopyAddress}
                        className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E6A817] dark:text-[#E6A817] hover:underline cursor-pointer"
                      >
                        <Copy size={12} />
                        <span>{copied ? 'Copied!' : 'Copy Address'}</span>
                      </button>
                      <a
                        href="https://www.google.com/maps/place/vicky+sweets(%E0%AE%B5%E0%AE%BF%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%B8%E0%AF%8D+%E0%AE%95%E0%AE%B0%E0%AF%81%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%BF+%E0%AE%B8%E0%AF%8D%E0%AE%A8%E0%AE%BE%E0%AE%95%E0%AF%8D%E0%AE%B8%E0%AF%8D%E2%84%A2)/@9.91528,78.143143,19z/data=!4m12!1m5!3m4!2zOcKwNTQnNTMuNyJOIDc4wrAwOCczNS4xIkU!8m2!3d9.9149034!4d78.1430851!3m5!1s0x3b00c5635d7b8a41:0xdf862bcede8b5aa0!8m2!3d9.9148169!4d78.1431847!16s%2Fg%2F11rnc10x43?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E6A817] dark:text-[#E6A817] hover:underline cursor-pointer border-l border-gray-300 dark:border-gray-700 pl-4"
                      >
                        <MapPin size={12} />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone Call Row */}
                <div className="flex items-start gap-4 p-4.5 rounded-[18px] bg-white/20 dark:bg-black/15 border border-white/20 dark:border-white/5 hover:border-[#E6A817]/40 dark:hover:border-[#E6A817]/30 hover:bg-white/35 dark:hover:bg-black/25 hover:-translate-y-1 transition-all duration-300 shadow-sm backdrop-blur-md">
                  <div className="p-3.5 rounded-full bg-amber-50 dark:bg-[#4A1313] text-amber-500 dark:text-[#E6A817] shrink-0 border border-amber-200 dark:border-[#E6A817]/20 relative flex items-center justify-center shadow-[0_4px_15px_rgba(230,168,23,0.2)] dark:shadow-none">
                    {/* Ringing Golden Pulse */}
                    <motion.span 
                      animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                      transition={{
                        duration: 1.2,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 2.0,
                      }}
                      className="absolute inset-0 rounded-full bg-amber-400/20 dark:bg-[#E6A817]/30" 
                    />
                    
                    {/* Ringing Phone Icon */}
                    <motion.div
                      animate={{ rotate: [0, -18, 18, -18, 18, 0] }}
                      transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 2.0,
                      }}
                      className="relative z-10 text-amber-500 dark:text-[#E6A817] flex items-center justify-center"
                    >
                      <Phone size={18} />
                    </motion.div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 dark:text-[#FFF4D6]/50 uppercase tracking-widest">Phone / Call</span>
                    <span className="block text-base sm:text-lg font-semibold text-[#6B1F1F] leading-relaxed mt-1 font-sans">
                      +91 99523 23008
                    </span>
                  </div>
                </div>

                {/* WhatsApp Enquiry Row */}
                <div className="flex items-start gap-4 p-4.5 rounded-[18px] bg-white/20 dark:bg-black/15 border border-white/20 dark:border-white/5 hover:border-[#E6A817]/40 dark:hover:border-[#E6A817]/30 hover:bg-white/35 dark:hover:bg-black/25 hover:-translate-y-1 transition-all duration-300 shadow-sm backdrop-blur-md">
                  <div className="p-3.5 rounded-full bg-emerald-50 dark:bg-[#4A1313] text-emerald-500 dark:text-emerald-400 shrink-0 border border-emerald-200 dark:border-emerald-500/20 relative flex items-center justify-center shadow-[0_4px_15px_rgba(16,185,129,0.25)] dark:shadow-none">
                    {/* Glowing Green Pulse */}
                    <motion.span 
                      animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                      transition={{
                        duration: 1.2,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 2.2,
                      }}
                      className="absolute inset-0 rounded-full bg-emerald-400/20 dark:bg-emerald-500/30" 
                    />
                    
                    {/* Floating Green Message Icon */}
                    <motion.div
                      animate={{ y: [0, -4, 0], scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 0.8,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 2.2,
                      }}
                      className="relative z-10 text-emerald-500 dark:text-emerald-400 flex items-center justify-center"
                    >
                      <MessageSquare size={18} />
                    </motion.div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Chat on WhatsApp</span>
                    <p className="text-sm text-black dark:text-[#FFF4D6]/50 mt-1">Get immediate custom quotes and place instant bulk sweet orders.</p>
                    <a
                      href={directWhatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <span>WhatsApp Us</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Permanently Elevated, Golden Glowing Google Map Container (MASSIVE Premium UI Style) */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 1.015 }}
              whileInView={{ opacity: 1, y: -8, scale: 1.015 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring", 
                stiffness: 90, 
                damping: 15,
              }}
              className="h-64 rounded-premium overflow-hidden border-2 border-[#E6A817]/70 shadow-[0_20px_40px_rgba(230,168,23,0.18)] dark:shadow-[0_20px_40px_rgba(230,168,23,0.12)] relative cursor-pointer"
            >
              {/* Permanent elegant gold inner border ring */}
              <div className="absolute inset-0 border border-[#E6A817]/40 rounded-premium pointer-events-none z-20" />
              
              <iframe
                title="Vicky Sweets Madurai Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1555513813735!2d78.14060977590829!3d9.91481689018671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5635d7b8a41%3A0xdf862bcede8b5aa0!2svicky%20sweets(%E0%AE%B5%E0%AE%BF%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%B8%E0%AF%8D%20%E0%AE%95%E0%AE%B0%E0%AF%81%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%BF%20%E0%AE%B8%E0%AF%8D%E0%AE%A8%E0%AE%BE%E0%AE%95%E0%AF%8D%E0%AE%B8%E0%AF%8D%E2%84%A2)!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full z-10"
              />
              
              {/* Permanent Solid Gold Location Badge */}
              <div className="absolute bottom-2.5 left-2.5 bg-[#E6A817] text-black px-3.5 py-1.5 rounded-[8px] text-[10px] font-extrabold uppercase tracking-widest pointer-events-none z-20 shadow-md">
                📍 Vicky Sweets, Madurai
              </div>
            </motion.div>

          </motion.div>

        </div>

      </div>

      {/* Decorative Rotating Kolams at Section Corners */}
      <div className="absolute -bottom-16 -left-16 text-[#E6A817]/10 dark:text-[#E6A817]/5 pointer-events-none hidden xl:block select-none z-0">
        <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-spin-extremely-slow">
          <circle cx="50" cy="50" r="45" strokeDasharray="5 5" />
          <path d="M50 5 C65 30, 65 30, 50 50 C35 30, 35 30, 50 5 Z" />
          <path d="M50 95 C65 70, 65 70, 50 50 C35 70, 35 70, 50 95 Z" />
          <path d="M5 50 C30 65, 30 65, 50 50 C30 35, 30 35, 5 50 Z" />
          <path d="M95 50 C70 65, 70 65, 50 50 C70 35, 70 35, 95 50 Z" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      </div>

      <div className="absolute -top-16 -right-16 text-[#E6A817]/10 dark:text-[#E6A817]/5 pointer-events-none hidden xl:block select-none z-0">
        <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-spin-extremely-slow">
          <circle cx="50" cy="50" r="45" strokeDasharray="5 5" />
          <path d="M50 5 C65 30, 65 30, 50 50 C35 30, 35 30, 50 5 Z" />
          <path d="M50 95 C65 70, 65 70, 50 50 C35 70, 35 70, 50 95 Z" />
          <path d="M5 50 C30 65, 30 65, 50 50 C30 35, 30 35, 5 50 Z" />
          <path d="M95 50 C70 65, 70 65, 50 50 C70 35, 70 35, 95 50 Z" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      </div>

    </section>
  );
};
