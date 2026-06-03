import React from 'react';
import { MapPin, Phone, Calendar } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="w-full bg-[#4A1313] text-[#FFF4D6] py-2 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center text-xs md:text-sm font-medium border-b border-[#6B1F1F] transition-all duration-300">
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        <a 
          href="https://www.google.com/maps/place/vicky+sweets(%E0%AE%B5%E0%AE%BF%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%B8%E0%AF%8D+%E0%AE%95%E0%AE%B0%E0%AF%81%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%BF+%E0%AE%B8%E0%AF%8D%E0%AE%A8%E0%AE%BE%E0%AE%95%E0%AF%8D%E0%AE%B8%E0%AF%8D%E2%84%A2)/@9.91528,78.143143,19z/data=!4m12!1m5!3m4!2zOcKwNTQnNTMuNyJOIDc4wrAwOCczNS4xIkU!8m2!3d9.9149034!4d78.1430851!3m5!1s0x3b00c5635d7b8a41:0xdf862bcede8b5aa0!8m2!3d9.9148169!4d78.1431847!16s%2Fg%2F11rnc10x43?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-[#E6A817] transition-colors duration-200"
        >
          <MapPin size={14} className="text-[#E6A817]" />
          <span>Madurai, Tamil Nadu</span>
        </a>
        <a 
          href="tel:+919952323008" 
          className="flex items-center gap-1.5 hover:text-[#E6A817] transition-colors duration-200"
        >
          <Phone size={14} className="text-[#E6A817]" />
          <span>99523 23008</span>
        </a>
      </div>
      <div className="flex items-center gap-1.5 mt-1 sm:mt-0 text-[#E6A817]">
        <Calendar size={14} />
        <span className="font-semibold text-white">Since 1960</span>
      </div>
    </div>
  );
};
