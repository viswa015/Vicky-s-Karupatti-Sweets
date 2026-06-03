import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = '100%' }) => {
  return (
    <div 
      className={`relative select-none flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-full max-h-full block drop-shadow-md transition-transform duration-300 hover:scale-105"
      >
        {/* Scalloped Outer Badge (16 points star/flower) */}
        <path
          d="M 200,20 
             C 230,22 250,38 275,45 
             C 300,52 320,48 340,65 
             C 360,82 352,105 365,125 
             C 378,145 395,160 395,185 
             C 395,210 378,225 365,245 
             C 352,265 360,288 340,305 
             C 320,322 300,318 275,325 
             C 250,332 230,348 200,350 
             C 170,348 150,332 125,325 
             C 100,318 80,322 60,305 
             C 40,288 48,265 35,245 
             C 22,225 5,210 5,185 
             C 5,160 22,145 35,125 
             C 48,105 40,82 60,65 
             C 80,48 100,52 125,45 
             C 150,38 170,22 200,20 Z"
          fill="#FFF4D6"
          stroke="#6B1F1F"
          strokeWidth="6"
          className="dark:fill-[#2A1A1A] dark:stroke-[#E6A817] transition-colors duration-300"
        />

        {/* Inner Scalloped Border (Dotted & Dash Lines) */}
        <path
          d="M 200,35 
             C 225,37 240,51 262,57 
             C 284,63 300,60 316,74 
             C 332,88 326,107 337,124 
             C 348,141 365,153 365,175 
             C 365,197 348,209 337,226 
             C 326,243 332,262 316,276 
             C 300,290 284,287 262,293 
             C 240,299 225,313 200,315 
             C 175,313 160,299 138,293 
             C 116,287 100,290 84,276 
             C 68,262 74,243 63,226 
             C 52,209 35,197 35,175 
             C 35,153 52,141 63,124 
             C 74,107 68,88 84,74 
             C 100,60 116,63 138,57 
             C 160,51 175,37 200,35 Z"
          fill="none"
          stroke="#6B1F1F"
          strokeWidth="3"
          strokeDasharray="6,4"
          className="dark:stroke-[#E6A817] transition-colors duration-300"
        />

        <path
          d="M 200,45 
             C 220,47 232,58 250,63 
             C 268,68 281,66 294,77 
             C 307,88 302,103 311,117 
             C 320,131 335,141 335,160 
             C 335,179 320,189 311,203 
             C 302,217 307,232 294,243 
             C 281,254 268,252 250,257 
             C 232,262 220,273 200,275 
             C 180,273 168,262 150,257 
             C 132,252 119,254 106,243 
             C 93,232 98,217 89,203 
             C 80,189 65,179 65,160 
             C 65,141 80,131 89,117 
             C 98,103 93,88 106,77 
             C 119,66 132,68 150,63 
             C 168,58 180,47 200,45 Z"
          fill="none"
          stroke="#6B1F1F"
          strokeWidth="2"
          className="dark:stroke-[#E6A817] transition-colors duration-300"
        />

        {/* Mickey Mouse Outline Symbol on Top */}
        <g transform="translate(200, 110)">
          {/* Head */}
          <circle cx="0" cy="5" r="30" fill="none" stroke="#6B1F1F" strokeWidth="2.5" className="dark:stroke-[#FFF4D6]" />
          {/* Left Ear */}
          <circle cx="-25" cy="-22" r="18" fill="none" stroke="#6B1F1F" strokeWidth="2.5" className="dark:stroke-[#FFF4D6]" />
          {/* Right Ear */}
          <circle cx="25" cy="-22" r="18" fill="none" stroke="#6B1F1F" strokeWidth="2.5" className="dark:stroke-[#FFF4D6]" />
          {/* Face details (eyes, nose, smiling mouth) */}
          <path d="M -12,-5 Q -10,-15 -2,-12 Q -5, -2 -12,-5" fill="none" stroke="#6B1F1F" strokeWidth="1.5" className="dark:stroke-[#FFF4D6]" />
          <path d="M 12,-5 Q 10,-15 2,-12 Q 5, -2 12,-5" fill="none" stroke="#6B1F1F" strokeWidth="1.5" className="dark:stroke-[#FFF4D6]" />
          <ellipse cx="0" cy="3" rx="5" ry="3" fill="#6B1F1F" className="dark:fill-[#FFF4D6]" />
          <path d="M -15,10 C -10,25 10,25 15,10" fill="none" stroke="#6B1F1F" strokeWidth="2.5" className="dark:stroke-[#FFF4D6]" />
          <path d="M -18,10 Q -15,5 -12,10" fill="none" stroke="#6B1F1F" strokeWidth="1.5" className="dark:stroke-[#FFF4D6]" />
          <path d="M 18,10 Q 15,5 12,10" fill="none" stroke="#6B1F1F" strokeWidth="1.5" className="dark:stroke-[#FFF4D6]" />
        </g>

        {/* Cursive "Since 1960" */}
        <g transform="translate(145, 150) rotate(-8)">
          <text
            x="0"
            y="0"
            fontFamily="'Playfair Display', cursive"
            fontSize="18"
            fontWeight="bold"
            fill="#2D9C8E"
            className="dark:fill-[#4FD1C5]"
          >
            Since 1960
          </text>
        </g>

        {/* "VICKY" Bold Heritage Font */}
        <g transform="translate(200, 205)">
          {/* Red text with 3D offset */}
          <text
            x="0"
            y="0"
            fontFamily="'Playfair Display', serif"
            fontSize="72"
            fontWeight="900"
            textAnchor="middle"
            fill="#4A1313"
            letterSpacing="2"
            className="dark:fill-[#1A0505]"
          >
            VICKY
          </text>
          <text
            x="-2"
            y="-2"
            fontFamily="'Playfair Display', serif"
            fontSize="72"
            fontWeight="900"
            textAnchor="middle"
            fill="#6B1F1F"
            letterSpacing="2"
            stroke="#FFF"
            strokeWidth="3.5"
            paintOrder="stroke"
            className="dark:fill-[#E6A817] dark:stroke-[#111]"
          >
            VICKY
          </text>
        </g>

        {/* Elegant "Sweets" cursive script in yellow-gold */}
        <g transform="translate(200, 245)">
          <text
            x="0"
            y="0"
            fontFamily="'Playfair Display', cursive"
            fontStyle="italic"
            fontSize="32"
            fontWeight="bold"
            textAnchor="middle"
            fill="#8B5A2B"
            className="dark:fill-[#B37C4B]"
          >
            Sweets
          </text>
          <text
            x="-1"
            y="-1"
            fontFamily="'Playfair Display', cursive"
            fontStyle="italic"
            fontSize="32"
            fontWeight="bold"
            textAnchor="middle"
            fill="#F4B400"
            stroke="#4A1313"
            strokeWidth="1.5"
            paintOrder="stroke"
            className="dark:fill-[#F4B400] dark:stroke-[#FFF4D6]"
          >
            Sweets
          </text>
        </g>

        {/* Ribbon Banner for "VST" at the bottom */}
        <g transform="translate(0, 220)">
          {/* Shadow Behind Ribbon Ends */}
          <path
            d="M 55,75 L 75,95 L 75,55 Z"
            fill="#300A0A"
          />
          <path
            d="M 345,75 L 325,95 L 325,55 Z"
            fill="#300A0A"
          />

          {/* Ribbon Ends */}
          <path
            d="M 55,75 L 35,55 L 75,55 Z"
            fill="#4A1313"
            stroke="#6B1F1F"
            strokeWidth="1.5"
          />
          <path
            d="M 345,75 L 365,55 L 325,55 Z"
            fill="#4A1313"
            stroke="#6B1F1F"
            strokeWidth="1.5"
          />

          {/* Main Curved Banner Body */}
          <path
            d="M 70,55 
               Q 200,90 330,55 
               L 330,95 
               Q 200,130 70,95 Z"
            fill="#6B1F1F"
            stroke="#E6A817"
            strokeWidth="3.5"
            className="dark:fill-[#4A1313] dark:stroke-[#E6A817]"
          />

          {/* Inner Banner Line */}
          <path
            d="M 78,61 
               Q 200,96 322,61"
            fill="none"
            stroke="#FFF4D6"
            strokeWidth="1"
            strokeDasharray="4,3"
            className="dark:stroke-[#E6A817]"
          />

          {/* "VST" centered on the ribbon */}
          <text
            x="200"
            y="94"
            fontFamily="'Playfair Display', serif"
            fontSize="32"
            fontWeight="bold"
            textAnchor="middle"
            fill="#F4B400"
            letterSpacing="4"
            className="dark:fill-[#E6A817] animate-pulse"
          >
            VST
          </text>
        </g>
      </svg>
    </div>
  );
};
