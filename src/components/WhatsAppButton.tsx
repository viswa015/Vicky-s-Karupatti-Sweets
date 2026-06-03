import React, { useState, useEffect } from 'react';
import supportGirlImg from '../assets/south_tamil_girl.png';
import { X, Volume2, VolumeX } from 'lucide-react';
import botVoiceAudio from '../assets/botvoiceconfirm.mp3';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audio] = useState(() => new Audio(botVoiceAudio));
  const whatsappNumber = '919952323008';
  
  // Custom Tamil welcome message requested by the user
  const welcomeText = "வணக்கம்! விக்கி கருப்பட்டி ஸ்வீட்ஸ் உங்களை அன்புடன் வரவேற்கிறது!";
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(welcomeText)}`;

  const playWelcomeSpeech = (forcePlayState?: boolean) => {
    const shouldMute = forcePlayState !== undefined ? !forcePlayState : isMuted;
    if (!shouldMute) {
      audio.currentTime = 0; // Rewind to start
      audio.play().catch(err => console.log("Audio play failed:", err));
    }
  };

  const handleToggleChat = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      // Slight delay to allow the window transition to load before playing audio
      setTimeout(() => playWelcomeSpeech(), 150);
    } else {
      // Pause audio immediately if chat window is closed
      audio.pause();
      audio.currentTime = 0;
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuteState = !isMuted;
    setIsMuted(nextMuteState);
    if (nextMuteState) {
      audio.pause();
    } else {
      // If unmuting, read the welcome audio immediately by forcing the play state
      setTimeout(() => playWelcomeSpeech(true), 50);
    }
  };

  const handleWhatsappRedirect = () => {
    window.open(url, '_blank');
  };

  // Clean up audio playback on unmount
  useEffect(() => {
    return () => {
      audio.pause();
    };
  }, [audio]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Interactive Chat Window Pop-up */}
      {isOpen && (
        <div className="mb-4 w-72 sm:w-80 rounded-[22px] bg-white dark:bg-[#1E0F0F] border-2 border-[#E6A817]/40 shadow-[0_20px_50px_rgba(107,31,31,0.22)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          
          {/* Chat Window Header */}
          <div className="bg-gradient-to-r from-[#6B1F1F] to-[#4A1313] dark:from-[#2A1A1A] dark:to-[#150D0D] p-4 flex items-center justify-between border-b border-[#E6A817]/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={supportGirlImg} 
                  alt="Vicky Sweets Support representative" 
                  className="w-10 h-10 object-cover rounded-full border border-[#E6A817]/60" 
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white dark:border-[#1E0F0F]" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-black text-white uppercase tracking-wider">Meenakshi</h4>
                <span className="text-[9px] text-emerald-400 font-extrabold uppercase tracking-wider block">
                  Online Support / ஆன்லைன் உதவி
                </span>
              </div>
            </div>
            
            {/* Control buttons in header */}
            <div className="flex items-center gap-1.5">
              {/* Speaker Toggle Button */}
              <button 
                onClick={handleToggleMute}
                className="text-white/70 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                title={isMuted ? "Unmute Voice" : "Mute Voice"}
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>

              {/* Close Button */}
              <button 
                onClick={handleToggleChat}
                className="text-white/70 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Chat"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Chat Window Message Body */}
          <div className="p-4 bg-[#FFF4D6]/20 dark:bg-black/15 min-h-[110px] flex flex-col justify-end">
            <div className="flex items-start gap-2.5 max-w-[90%] self-start text-left">
              <img 
                src={supportGirlImg} 
                alt="Avatar" 
                className="w-6.5 h-6.5 object-cover rounded-full border border-[#E6A817]/40 mt-1 shrink-0" 
              />
              <div className="bg-white dark:bg-[#2A1A1A] text-[#2A1A1A] dark:text-[#FFF4D6] border border-[#6B1F1F]/10 dark:border-[#E6A817]/25 p-3.5 rounded-[18px] rounded-tl-none shadow-sm text-xs font-semibold leading-relaxed">
                <p className="font-tamil text-left">
                  வணக்கம்! விக்கி கருப்பட்டி ஸ்வீட்ஸ் உங்களை அன்புடன் வரவேற்கிறது!
                </p>
                <p className="text-[9px] text-[#8B5A2B] dark:text-[#E6A817]/80 mt-1.5 font-semibold tracking-wide">
                  Click below to order fresh jaggery snacks on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Action Trigger Button */}
          <div className="p-3.5 bg-white dark:bg-[#1E0F0F] border-t border-[#6B1F1F]/5 dark:border-white/5">
            <button
              onClick={handleWhatsappRedirect}
              className="w-full py-3 rounded-[12px] bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {/* WhatsApp Icon SVG */}
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.003-2.693-1.04-5.224-2.936-7.124-1.895-1.9-4.413-2.946-7.102-2.947-5.56 0-10.07 4.512-10.075 10.074-.001 2.03.525 3.86 1.545 5.485L1.879 22.09l6.768-1.776H8.647zM16.6 13.99c-.25-.125-1.47-.724-1.697-.807-.228-.083-.393-.125-.558.125-.165.25-.638.807-.783.974-.145.166-.29.187-.54.062-.25-.125-1.055-.389-2.01-1.242-.743-.663-1.245-1.482-1.39-1.73-.146-.25-.016-.386.11-.51.112-.112.25-.29.375-.436.125-.145.166-.25.25-.415.083-.166.042-.312-.02-.437-.063-.125-.558-1.348-.763-1.847-.2-.488-.403-.422-.558-.43h-.477c-.165 0-.435.062-.663.312-.228.25-.87.85-8.7 2.075 0 1.226.446 2.42 1.055 3.23.61.81 2.073 3.166 5.023 4.444.702.304 1.25.486 1.677.62.705.224 1.346.193 1.854.117.564-.083 1.47-.6 1.677-1.18.208-.583.208-1.08.146-1.18-.063-.1-.228-.166-.478-.29z"/>
              </svg>
              <span>Chat on WhatsApp / பேசலாம்</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Chatbot Representative Button */}
      <button
        onClick={handleToggleChat}
        className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#150D0D] border-2 border-[#E6A817] shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer z-20 hover:shadow-[0_0_22px_rgba(230,168,23,0.5)]"
        aria-label="Toggle WhatsApp Chat Window Representative"
      >
        {/* Pulsing halo ring around Meenakshi */}
        <span className="absolute inset-[-4px] rounded-full border-2 border-[#E6A817]/35 animate-ping opacity-60 pointer-events-none" />

        {/* Customer Care representative profile image */}
        <img 
          src={supportGirlImg} 
          alt="Vicky Sweets Support representative" 
          className="w-full h-full object-cover rounded-full" 
        />

        {/* Pulsing Green WhatsApp Icon Badge */}
        <span className="absolute -bottom-1 -right-1 w-6.5 h-6.5 rounded-full bg-[#25D366] text-white flex items-center justify-center border-2 border-white dark:border-[#1E0F0F] shadow-lg animate-bounce flex shrink-0">
          <svg 
            viewBox="0 0 24 24" 
            className="w-3.5 h-3.5 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.45 5.556 0 10.064-4.513 10.068-10.075.003-2.693-1.04-5.224-2.936-7.124-1.895-1.9-4.413-2.946-7.102-2.947-5.56 0-10.07 4.512-10.075 10.074-.001 2.03.525 3.86 1.545 5.485L1.879 22.09l6.768-1.776H8.647zM16.6 13.99c-.25-.125-1.47-.724-1.697-.807-.228-.083-.393-.125-.558.125-.165.25-.638.807-.783.974-.145.166-.29.187-.54.062-.25-.125-1.055-.389-2.01-1.242-.743-.663-1.245-1.482-1.39-1.73-.146-.25-.016-.386.11-.51.112-.112.25-.29.375-.436.125-.145.166-.25.25-.415.083-.166.042-.312-.02-.437-.063-.125-.558-1.348-.763-1.847-.2-.488-.403-.422-.558-.43h-.477c-.165 0-.435.062-.663.312-.228.25-.87.85-8.7 2.075 0 1.226.446 2.42 1.055 3.23.61.81 2.073 3.166 5.023 4.444.702.304 1.25.486 1.677.62.705.224 1.346.193 1.854.117.564-.083 1.47-.6 1.677-1.18.208-.583.208-1.08.146-1.18-.063-.1-.228-.166-.478-.29z"/>
          </svg>
        </span>
      </button>

    </div>
  );
};
