import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import { Calendar, Award, History, Flag } from "lucide-react";

// Helper function to concatenate class names safely
const cn = (...inputs: (string | undefined | null | false)[]) => {
  return inputs.filter(Boolean).join(" ");
};

// Inline premium Card components to avoid unresolved imports
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-premium border transition-all duration-300 relative group overflow-hidden",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardContent = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-5 md:p-8", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export interface TimelineEvent {
  id?: string;
  year: string;
  title: string;
  titleEn?: string;
  titleTa?: string;
  subtitle?: string;
  description: string;
  descEn?: string;
  descTa?: string;
  icon?: React.ReactNode;
  color?: string;
}

export interface ScrollTimelineProps {
  events?: TimelineEvent[];
  title?: string;
  subtitle?: string;
  animationOrder?: "sequential" | "staggered" | "simultaneous";
  cardAlignment?: "alternating" | "left" | "right";
  lineColor?: string;
  activeColor?: string;
  progressIndicator?: boolean;
  cardVariant?: "default" | "elevated" | "outlined" | "filled";
  cardEffect?: "none" | "glow" | "shadow" | "bounce";
  parallaxIntensity?: number;
  progressLineWidth?: number;
  progressLineCap?: "round" | "square";
  dateFormat?: "text" | "badge";
  className?: string;
  revealAnimation?: "fade" | "slide" | "scale" | "flip" | "none";
  connectorStyle?: "dots" | "line" | "dashed";
  perspective?: boolean;
  darkMode?: boolean;
  smoothScroll?: boolean;
}

const VICKY_SWEETS_EVENTS: TimelineEvent[] = [
  {
    year: "1960",
    title: "Business Started",
    titleEn: "Business Started",
    titleTa: "பாரம்பரியத்தின் தொடக்கம்",
    description: "Vicky Sweets was founded in Madurai by Sri. Vicky, starting out with a tiny traditional copper pan, focusing strictly on pure home-boiled jaggery sweets.",
    descEn: "Vicky Sweets was founded in Madurai by Sri. Vicky, starting out with a tiny traditional copper pan, focusing strictly on pure home-boiled jaggery sweets.",
    descTa: "திரு. விக்கி அவர்களால் மதுரையில் ஒரு சிறிய செப்பு சட்டியில் தொடங்கப்பட்டு, பாரம்பரிய கருப்பட்டி இனிப்புகள் விற்பனை ஆரம்பம்.",
    icon: <Calendar size={18} />,
  },
  {
    year: "1985",
    title: "Second Generation",
    titleEn: "Second Generation",
    titleTa: "இரண்டாம் தலைமுறை பயணம்",
    description: "Management and secret culinary recipes passed to the second generation, preserving the strict quality standards while introducing famous snacks to new local shops.",
    descEn: "Management and secret culinary recipes passed to the second generation, preserving the strict quality standards while introducing famous snacks to new local shops.",
    descTa: "குடும்ப இரகசிய செய்முறைகள் இரண்டாம் தலைமுறைக்கு மாற்றப்பட்டு, தரம் மாறாமல் மதுரையின் முக்கிய கடைகளுக்கு விநியோகம் விரிவாக்கம்.",
    icon: <History size={18} />,
  },
  {
    year: "2005",
    title: "Modern Packing & Expansion",
    titleEn: "Modern Packing & Expansion",
    titleTa: "நவீன விரிவாக்கம் மற்றும் தயாரிப்பு",
    description: "Vicky Sweets expanded into a larger dedicated packaging unit. Initiated retail packaging, shipping authentic Karuppatti specialties across entire southern districts of Tamil Nadu.",
    descEn: "Vicky Sweets expanded into a larger dedicated packaging unit. Initiated retail packaging, shipping authentic Karuppatti specialties across entire southern districts of Tamil Nadu.",
    descTa: "அதிநவீன உற்பத்தி மற்றும் பேக்கிங் யூனிட்கள் நிறுவப்பட்டு, தமிழகத்தின் அனைத்து தென் மாவட்டங்களுக்கும் பலகாரங்கள் அனுப்பப்பட்டது.",
    icon: <Award size={18} />,
  },
  {
    year: "2025",
    title: "Modern Traditional Brand",
    titleEn: "Modern Traditional Brand",
    titleTa: "நவீன பாரம்பரிய முத்திரை",
    description: "VST Sweets rebranded as a luxury, health-conscious heritage label. Today, we ship all over India, utilizing pristine eco-friendly packages that preserve traditional freshness.",
    descEn: "VST Sweets rebranded as a luxury, health-conscious heritage label. Today, we ship all over India, utilizing pristine eco-friendly packages that preserve traditional freshness.",
    descTa: "விக்கி ஸ்வீட்ஸ் ஒரு சொகுசு ஆரோக்கிய பாரம்பரிய முத்திரையாக மறுசீரமைக்கப்பட்டு, உலகம் முழுவதும் இயற்கை பேக்கேஜிங்கில் விநியோகிக்கப்படுகிறது.",
    icon: <Flag size={18} />,
  },
];

export const ScrollTimeline = ({
  events = VICKY_SWEETS_EVENTS,
  title = "Heritage Timeline",
  subtitle = "மூன்று தலைமுறைகளாக உழைப்பால் உருவான தூய்மை மற்றும் நம்பகத்தன்மையின் வரலாறு.",
  animationOrder = "sequential",
  cardAlignment = "alternating",
  lineColor = "bg-[#6B1F1F]/15 dark:bg-[#E6A817]/15",
  activeColor: _activeColor = "bg-[#6B1F1F] dark:bg-[#E6A817]",
  progressIndicator = true,
  cardVariant = "elevated",
  cardEffect = "shadow",
  parallaxIntensity = 0.15,
  progressLineWidth = 3,
  progressLineCap = "round",
  dateFormat = "badge",
  revealAnimation = "slide",
  className = "",
  connectorStyle = "line",
  perspective = true,
  darkMode: _darkMode = true,
  smoothScroll: _smoothScroll = true,
}: ScrollTimelineProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 80%", "end 20%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const getCardVariants = (index: number) => {
    const baseDelay =
      animationOrder === "simultaneous"
        ? 0
        : animationOrder === "staggered"
        ? index * 0.15
        : index * 0.25;

    const animationType = revealAnimation || "slide";

    const initialStates = {
      fade: { opacity: 0, y: 30 },
      slide: {
        x:
          cardAlignment === "left"
            ? -80
            : cardAlignment === "right"
            ? 80
            : index % 2 === 0
            ? -80
            : 80,
        opacity: 0,
      },
      scale: { scale: 0.85, opacity: 0 },
      flip: { rotateY: 90, opacity: 0 },
      none: { opacity: 1 },
    };

    return {
      initial: initialStates[animationType] || initialStates.fade,
      whileInView: {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotateY: 0,
        transition: {
          duration: 0.75,
          delay: baseDelay,
          ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
        },
      },
      viewport: { once: true, margin: "-80px" },
    } as any;
  };

  const getConnectorClasses = () => {
    const baseClasses = cn(
      "absolute left-4 lg:left-1/2 transform -translate-x-1/2 rounded-full",
      lineColor
    );
    const widthStyle = progressLineWidth === 3 ? "w-[3px]" : `w-[${progressLineWidth}px]`;
    switch (connectorStyle) {
      case "dots":
        return cn(baseClasses, "w-1 rounded-full");
      case "dashed":
        return cn(
          baseClasses,
          widthStyle,
          `[mask-image:linear-gradient(to_bottom,black_33%,transparent_33%,transparent_66%,black_66%)] [mask-size:1px_12px]`
        );
      case "line":
      default:
        return cn(baseClasses, widthStyle);
    }
  };

  const getCardClasses = (index: number) => {
    const baseClasses = "relative z-30 transition-all duration-300";
    const variantClasses = {
      default: "bg-white dark:bg-[#1F1212] border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box",
      elevated: "bg-white dark:bg-[#1F1212] border border-[#6B1F1F]/10 dark:border-[#E6A817]/10 shadow-premium-box hover:border-[#E6A817] hover:shadow-2xl",
      outlined: "bg-white/50 dark:bg-[#1F1212]/50 backdrop-blur border-2 border-[#6B1F1F]/20 dark:border-[#E6A817]/20",
      filled: "bg-[#FFF4D6]/30 dark:bg-[#4A1313]/30 border border-[#6B1F1F]/20 dark:border-[#E6A817]/20",
    };
    const effectClasses = {
      none: "",
      glow: "hover:shadow-[0_0_20px_rgba(230,168,23,0.3)] hover:border-[#E6A817]",
      shadow: "hover:shadow-2xl hover:-translate-y-1.5",
      bounce: "hover:scale-[1.015] hover:shadow-2xl active:scale-[0.98]",
    };
    const alignmentClassesDesktop =
      cardAlignment === "alternating"
        ? index % 2 === 0
          ? "lg:mr-[calc(50%+28px)]"
          : "lg:ml-[calc(50%+28px)]"
        : cardAlignment === "left"
        ? "lg:mr-auto lg:ml-0"
        : "lg:ml-auto lg:mr-0";

    const perspectiveClass = perspective
      ? "[transform-style:preserve-3d] [perspective:1000px] hover:[transform:rotateX(2deg)_rotateY(2deg)]"
      : "";

    return cn(
      baseClasses,
      variantClasses[cardVariant],
      effectClasses[cardEffect],
      alignmentClassesDesktop,
      perspectiveClass,
      "w-full lg:w-[calc(45%)]"
    );
  };

  return (
    <section
      id="heritage"
      ref={scrollRef}
      className={cn(
        "relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#1A0D0D] transition-colors duration-500 overflow-hidden bg-kolam",
        className
      )}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 text-[#6B1F1F] dark:text-[#E6A817] mb-3"
          >
            <History size={16} />
            <span className="text-xs uppercase font-extrabold tracking-widest font-sans">Our Milestones</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-serif text-[#4A1313] dark:text-[#FFF4D6] tracking-tight"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#614D4D] dark:text-[#FFF4D6]/80 font-tamil"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Static Track Line */}
          <div
            className={getConnectorClasses()}
            style={{
              top: 0,
              bottom: 0,
              zIndex: 10,
            }}
          />

          {/* Animated Scroll Progress Line */}
          {progressIndicator && (
            <>
              <motion.div
                className="absolute top-0 z-10 left-4 lg:left-1/2 -translate-x-1/2"
                style={{
                  height: progressHeight,
                  width: progressLineWidth,
                  borderRadius:
                    progressLineCap === "round" ? "9999px" : "0px",
                  background: `linear-gradient(to bottom, #6B1F1F, #E6A817, #6B1F1F)`,
                  boxShadow: `
                    0 0 15px rgba(230,168,23,0.5),
                    0 0 25px rgba(107,31,31,0.3)
                  `,
                }}
              />
              {/* Traveling Shimmer Comet */}
              <motion.div
                className="absolute z-20 left-4 lg:left-1/2 -translate-x-1/2"
                style={{
                  top: progressHeight,
                  translateY: "-50%",
                }}
              >
                <motion.div
                  className="w-5 h-5 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(230,168,23,0.85) 0%, rgba(107,31,31,0.5) 40%, rgba(230,168,23,0) 70%)",
                    boxShadow: `
                      0 0 15px 4px rgba(230, 168, 23, 0.6),
                      0 0 25px 8px rgba(107, 31, 31, 0.4),
                      0 0 40px 15px rgba(230, 168, 23, 0.2)
                    `,
                  }}
                  animate={{
                    scale: [1, 1.25, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </>
          )}

          {/* Timeline Items */}
          <div className="relative z-20">
            {events.map((event, index) => {
              const itemRef = useRef<HTMLDivElement>(null);
              const isInView = useInView(itemRef, {
                once: false,
                margin: "-25% 0px -35% 0px",
              });

              useEffect(() => {
                if (isInView) {
                  setActiveIndex(index);
                }
              }, [isInView, index]);

              const yOffset = useTransform(
                smoothProgress,
                [0, 1],
                [parallaxIntensity * 80, -parallaxIntensity * 80]
              );

              const isEven = index % 2 === 0;

              return (
                <div
                  key={event.id || index}
                  ref={itemRef}
                  className={cn(
                    "relative flex items-center mb-16 py-4 flex-col lg:flex-row",
                    cardAlignment === "alternating"
                      ? isEven
                        ? "lg:justify-start"
                        : "lg:flex-row-reverse lg:justify-start"
                      : cardAlignment === "left"
                      ? "lg:justify-start"
                      : "lg:flex-row-reverse lg:justify-start"
                  )}
                >
                  {/* Central Connector Node */}
                  <div
                    className={cn(
                      "absolute top-8 lg:top-1/2 transform -translate-y-1/2 z-30",
                      "left-4 lg:left-1/2 -translate-x-1/2 flex items-center justify-center group"
                    )}
                  >
                    {/* Interactive Year Tooltip Bubble */}
                    <div className="absolute bottom-full mb-4 hidden group-hover:flex transition-all duration-300 pointer-events-none z-50 justify-center">
                      <div className="bg-[#6B1F1F] dark:bg-[#E6A817] text-[#FFF4D6] dark:text-[#2A1A1A] px-3 py-1.5 rounded-full text-xs font-black font-serif shadow-premium-box flex items-center justify-center whitespace-nowrap border border-[#E6A817]/25 animate-[bounce_1.5s_infinite]">
                        {event.year}
                        {/* Tooltip caret */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-[#6B1F1F] dark:border-t-[#E6A817]" />
                      </div>
                    </div>

                    {/* Background starburst / orbit effect when active */}
                    {index <= activeIndex && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        {/* Outer Orbiting Dash Ring */}
                        <motion.div
                          animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
                          transition={{ 
                            rotate: { repeat: Infinity, duration: 10, ease: "linear" }, 
                            scale: { repeat: Infinity, duration: 4, ease: "easeInOut" } 
                          }}
                          className="absolute w-16 h-16 rounded-xl border border-dashed border-[#E6A817]/40 dark:border-[#E6A817]/30"
                        />
                        {/* Inner Orbiting Halo */}
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                          className="absolute w-20 h-20 rounded-full border border-[#6B1F1F]/20 dark:border-[#FFF4D6]/10"
                        />
                        {/* Radar Pulse Rings */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0.5 }}
                          animate={{ scale: 2.2, opacity: 0 }}
                          transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
                          className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#E6A817]/25 to-[#6B1F1F]/5 dark:from-[#E6A817]/20 dark:to-transparent"
                        />
                      </div>
                    )}

                    {/* Core Jewel Node: Beautiful Rotated Diamond */}
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
                      whileInView={{ scale: 1, opacity: 1, rotate: 45 }}
                      viewport={{ once: true, margin: "-100px" }}
                      whileHover={{ scale: 1.25, rotate: 225 }} // Luxury interactive spin
                      transition={{ type: "spring", stiffness: 220, damping: 15 }}
                      className={cn(
                        "relative w-12 h-12 flex items-center justify-center cursor-pointer transition-all duration-500",
                        index <= activeIndex
                          ? "bg-gradient-to-br from-[#6B1F1F] to-[#4A1313] dark:from-[#E6A817] dark:to-[#B57C00] shadow-[0_0_20px_rgba(230,168,23,0.45)] border border-[#E6A817]/35 rounded-[10px]"
                          : "bg-white dark:bg-[#2A1A1A] border-2 border-gray-300 dark:border-gray-700 shadow-md rounded-[6px]"
                      )}
                    >
                      {/* Counter-rotate content so the icon stays perfectly upright! */}
                      <motion.div 
                        animate={index <= activeIndex ? { rotate: -45 } : { rotate: 45 }}
                        className={cn(
                          "transition-colors duration-500 flex items-center justify-center",
                          index <= activeIndex
                            ? "text-[#FFF4D6] dark:text-[#1F1212]"
                            : "text-gray-400 dark:text-gray-500"
                        )}
                      >
                        {event.icon || <Calendar size={18} />}
                      </motion.div>

                      {/* Twinkle Star active indicator */}
                      {index <= activeIndex && (
                        <motion.div
                          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                          className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#E6A817] dark:bg-white shadow-[0_0_10px_#E6A817] border border-white dark:border-[#2A1A1A]"
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Premium Event Card */}
                  <motion.div
                    className={cn(
                      getCardClasses(index),
                      "pl-12 lg:pl-0 mt-8 lg:mt-0"
                    )}
                    variants={getCardVariants(index)}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: true, margin: "-100px" }}
                    style={parallaxIntensity > 0 ? { y: yOffset } : undefined}
                  >
                    <Card>
                      <CardContent>
                        {/* Year badge / indicator */}
                        {dateFormat === "badge" ? (
                          <div className="flex items-center mb-4">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF4D6] dark:bg-[#4A1313] text-[#6B1F1F] dark:text-[#E6A817] font-extrabold text-sm md:text-base font-serif shadow-sm border border-[#6B1F1F]/5 dark:border-[#E6A817]/15 group-hover:scale-105 transition-transform duration-300">
                              {event.year}
                            </span>
                          </div>
                        ) : (
                          <p className="text-lg font-bold text-[#6B1F1F] dark:text-[#E6A817] mb-2 font-serif">
                            {event.year}
                          </p>
                        )}

                        {/* Event Title (English) */}
                        <h3 className="text-xl md:text-2xl font-black text-[#6B1F1F] dark:text-[#E6A817] font-serif tracking-tight leading-tight transition-colors duration-300 group-hover:text-[#4A1313] dark:group-hover:text-[#F4B400]">
                          {event.titleEn || event.title}
                        </h3>

                        {/* Event Subtitle / Tamil Title */}
                        {(event.titleTa || event.subtitle) && (
                          <h4 className="text-sm font-bold text-[#2A1A1A] dark:text-[#FFF4D6] font-tamil mt-1 tracking-wide">
                            {event.titleTa || event.subtitle}
                          </h4>
                        )}

                        {/* Event Description (English) */}
                        <p className="text-sm text-[#614D4D] dark:text-[#FFF4D6]/70 mt-4 leading-relaxed font-sans border-t border-[#6B1F1F]/5 dark:border-[#FFF4D6]/5 pt-3">
                          {event.descEn || event.description}
                        </p>

                        {/* Event Description (Tamil) */}
                        {event.descTa && (
                          <p className="text-xs text-[#8B5A2B] dark:text-[#E6A817]/80 mt-2 font-tamil leading-relaxed italic">
                            {event.descTa}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Timeline = ScrollTimeline;

