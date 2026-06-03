import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';


export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 4000);
  };


  return (
    <footer className="relative text-[#FFF4D6] pt-16 pb-8 border-t-4 border-[#E6A817] overflow-hidden transition-colors duration-500 bg-[#300A0A]">
      
      {/* Cinematic Animated Shifting Gradient Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2A1A1A] via-[#4A1313] to-[#150D0D] animate-gradient-slow z-0" />

      {/* Floating Animated Cinematic Light Beams / Nectar Glows */}
      <div className="absolute inset-0 z-0 opacity-[0.16] pointer-events-none mix-blend-color-dodge overflow-hidden">
        {/* Golden Nectar Glow Spot 1 */}
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[#E6A817] blur-[120px] -top-64 -left-48 animate-pulse-slow" />
        {/* Golden Nectar Glow Spot 2 */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[#6B1F1F] blur-[140px] -bottom-64 -right-48 animate-pulse-slower" />
      </div>

      {/* Cinematic Dynamic Swaying Amber Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(22)].map((_, i) => {
          // Pre-calculated arrays to secure 100% stable SSR/hydration sync
          const sizes = [5, 3, 7, 3, 6, 4, 7, 3, 5, 7, 4, 6, 4, 3, 6, 4, 5, 4, 6, 3, 5, 4];
          const lefts = [
            "5%", "15%", "25%", "35%", "45%", "55%", "65%", "75%", "85%", "95%",
            "10%", "20%", "30%", "40%", "50%", "60%", "70%", "80%", "90%", "12%", "52%", "72%"
          ];
          const delays = [
            "0s", "2.1s", "0.9s", "3.6s", "1.4s", "4.8s", "0.4s", "3.1s", "2.5s", "5.2s",
            "1.2s", "4.1s", "0.2s", "2.9s", "1.7s", "5.6s", "0.8s", "3.9s", "2.3s", "4.5s", "1.9s", "3.3s"
          ];
          const durations = [
            "9s", "13s", "10s", "15s", "8s", "14s", "11s", "10s", "12s", "9s",
            "11s", "13s", "9s", "14s", "8s", "15s", "10s", "12s", "11s", "13s", "10s", "12s"
          ];
          const colors = [
            "#E6A817", "#F4B400", "#E6A817", "#FFF4D6", "#F4B400", "#E6A817", "#FFF4D6", "#E6A817", "#F4B400", "#FFF4D6",
            "#F4B400", "#E6A817", "#FFF4D6", "#E6A817", "#F4B400", "#FFF4D6", "#E6A817", "#F4B400", "#FFF4D6", "#F4B400", "#E6A817", "#FFF4D6"
          ];

          return (
            <div
              key={i}
              className="absolute bottom-0 rounded-full animate-particle-dynamic"
              style={{
                width: `${sizes[i]}px`,
                height: `${sizes[i]}px`,
                left: lefts[i],
                backgroundColor: colors[i],
                opacity: 0.35,
                animationDelay: delays[i],
                animationDuration: durations[i],
              }}
            />
          );
        })}
      </div>

      {/* Traditional Tamil Kolam Pattern Watermark with Continuous Soft Rotation Parallax */}
      <div className="absolute right-[-10%] bottom-[-10%] w-[380px] h-[380px] opacity-[0.06] pointer-events-none text-[#FFF4D6] bg-kolam bg-cover bg-center animate-spin-extremely-slow z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#6B1F1F]">
          
          {/* Col 1: Brand Info (Logo & Story) */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link
              to="/"
              className="flex items-center gap-3.5 group mb-6"
            >
              <Logo size={75} className="w-[75px] h-[75px] bg-[#FFF4D6] rounded-full p-0.5" />
              <div className="flex flex-col text-left">
                <span className="font-serif font-black text-xl tracking-wider text-[#E6A817]">
                  விக்கி'S
                </span>
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#FFF4D6]/70">
                  கருப்பட்டி ஸ்நாக்ஸ்
                </span>
              </div>
            </Link>

            
            <p className="text-sm leading-relaxed text-[#FFF4D6]/80 font-sans max-w-sm">
              Since 1960, Vicky Sweets has preserved the authentic taste of traditional Tamil snacks using pure organic palm jaggery and three generations of family-owned recipes. Cleanliness and wellness guaranteed.
            </p>

          </div>


          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#E6A817] mb-6 font-serif">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-semibold">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Products Catalog', path: '/products' },
                { name: 'Gallery Stories', path: '/gallery' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-[#E6A817] hover:underline transition-colors block py-0.5"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact details */}
          <div className="lg:col-span-3 text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#E6A817] mb-6 font-serif">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li className="flex items-start justify-center md:justify-start gap-3.5">
                <MapPin size={16} className="text-[#E6A817] shrink-0 mt-0.5" />
                <span>
                  Door No.5, Pankajam Colony, <br />
                  1st Street, Kamarajar Salai, <br />
                  Madurai – 625009, Tamil Nadu, India.
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3.5">
                <Phone size={16} className="text-[#E6A817] shrink-0" />
                <a href="tel:+919952323008" className="hover:underline hover:text-[#E6A817]">
                  +91 99523 23008
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3.5">
                <Mail size={16} className="text-[#E6A817] shrink-0" />
                <a href="mailto:info@vickysweets.com" className="hover:underline hover:text-[#E6A817]">
                  info@vickysweets.com
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#E6A817] mb-6 font-serif">
              Newsletter
            </h4>
            <p className="text-xs text-[#FFF4D6]/70 leading-relaxed font-sans mb-4">
              Subscribe to receive updates about seasonal jaggery sweet assortments, festival discounts, and heritage recipes.
            </p>
            
            {isSubscribed ? (
              <div className="p-3.5 bg-[#6B1F1F]/40 rounded-[12px] border border-emerald-500/20 text-xs text-emerald-400 font-semibold flex items-center gap-2">
                <CheckCircle2 size={14} />
                <span>Successfully Subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="w-full flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="flex-1 px-4 py-3 rounded-l-[16px] text-xs font-semibold focus:outline-none bg-[#6B1F1F] border border-[#6B1F1F] focus:border-[#E6A817] text-[#FFF4D6]"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-3 rounded-r-[16px] bg-[#E6A817] hover:bg-[#F4B400] text-[#2A1A1A] transition-all cursor-pointer flex items-center justify-center"
                  aria-label="Subscribe button"
                >
                  <Send size={14} />
                </button>
              </form>
            )}

            {/* Social Icons placed under Email Subscription Box */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/vickysweets.vicky?igsh=OXd4N3F5cDBybXZ0"
                target="_blank"
                rel="noopener noreferrer"
                className="relative p-3 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(238,42,123,0.55)] flex items-center justify-center text-white cursor-pointer group"
                aria-label="Instagram link"
              >
                {/* Outer pulsing/blinking halo rings */}
                <span className="absolute inset-[-4px] rounded-full border border-[#ee2a7b]/50 animate-ping opacity-75 pointer-events-none" />
                <span className="absolute inset-[-8px] rounded-full border border-[#6228d7]/35 animate-pulse opacity-60 pointer-events-none" />
                
                <svg className="w-5 h-5 fill-current relative z-10 transition-transform group-hover:rotate-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-[#FFF4D6]/60 tracking-wider">
          <div>
            <span>© 2026 Vicky Sweets. All Rights Reserved.</span>
          </div>
          
          {/* Designed by Hexavision Technologies with premium hover effects */}
          <div className="text-center">
            <span className="text-[#FFF4D6]/50 mr-1 font-normal">Designed by</span>
            <a
              href="https://hexavisiontech.com/lander?oref=https%3A%2F%2Fwww.google.com%2F"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block font-black text-[#E6A817] hover:text-[#FFF4D6] transition-all duration-300 group tracking-widest"
            >
              Hexavision Technologies
              {/* Sliding gold underline */}
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#E6A817] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              {/* Subtle background glow */}
              <span className="absolute inset-0 -z-10 bg-[#E6A817]/10 blur-sm rounded scale-0 group-hover:scale-125 transition-transform duration-300" />
            </a>
          </div>

          <div className="text-center md:text-right text-[#E6A817]">
            <span>Since 1960 – Traditional Taste, Premium Quality</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
