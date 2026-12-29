import React from 'react';
import { motion } from 'framer-motion';

/**
 * Custom architectural campus illustration honoring Pallavan College of Engineering's
 * academic blocks and colonnades (clearly replaceable when official campus photo is supplied).
 */

export const CampusArtwork: React.FC = () => {
  return (
    <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden shadow-editorial border border-slate-200/80 bg-[#090446] group">

      {/* Original Pallavan College Campus Photo */}
      <img
        src="/campus.jpg"
        alt="Pallavan College of Engineering Campus"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />

      {/* Image overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090446]/80 via-transparent to-transparent pointer-events-none" />

      {/* Campus caption */}
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">

        <div className="bg-[#090446]/90 backdrop-blur-md border border-[#FFA600]/50 px-4 py-3 text-white">

          <p className="text-[10px] font-secondary font-semibold uppercase tracking-[0.2em] text-[#FFA600]">
            Thimmasamudram • Kanchipuram
          </p>

          <p className="font-display font-bold text-sm sm:text-base leading-tight">
            Pallavan College of Engineering
          </p>

        </div>

        <span className="hidden sm:inline-block bg-white/95 text-[#090446] font-secondary text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 shadow">
          Est. 1997
        </span>

      </div>
    </div>
  );
};

/**
 * High-craft ECE & RF/VLSI research graphic for the About Conference section.
 */
export const ConferenceArtwork: React.FC = () => {
  return (
    <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden shadow-editorial border border-[#090446]/15 bg-[#090446]">
      <div className="absolute inset-0 blueprint-grid-dark opacity-60" />
      <svg
        viewBox="0 0 800 550"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Electronics and Communication Engineering VLSI and RF Illustration"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#FD6B31" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#22C7D6" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#090446" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="chipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#122B5C" />
            <stop offset="100%" stopColor="#071E3D" />
          </linearGradient>
        </defs>

        <rect width="800" height="550" fill="url(#coreGlow)" />

        {/* Orbital RF Signal Rings */}
        <g fill="none" strokeLinecap="round">
          <circle cx="400" cy="275" r="215" stroke="#22C7D6" strokeWidth="1" opacity="0.24" strokeDasharray="8 12" />
          <circle cx="400" cy="275" r="165" stroke="#FFA600" strokeWidth="1.2" opacity="0.34" strokeDasharray="24 10" />
          <circle cx="400" cy="275" r="120" stroke="#FD6B31" strokeWidth="1.5" opacity="0.4" />
        </g>

        {/* PCB Traces Radiating from Center Processor */}
        <g stroke="#22C7D6" strokeWidth="2" fill="none" opacity="0.65">
          <path d="M 300 235 H 210 L 160 185 H 90" />
          <path d="M 300 275 H 120" stroke="#FFA600" />
          <path d="M 300 315 H 210 L 160 365 H 90" />
          <path d="M 500 235 H 590 L 640 185 H 710" />
          <path d="M 500 275 H 680" stroke="#FD6B31" />
          <path d="M 500 315 H 590 L 640 365 H 710" />
          <path d="M 355 175 V 110 L 310 65" stroke="#FFA600" />
          <path d="M 400 175 V 60" />
          <path d="M 445 175 V 110 L 490 65" stroke="#FD6B31" />
          <path d="M 355 375 V 440 L 310 485" />
          <path d="M 400 375 V 490" stroke="#FFA600" />
          <path d="M 445 375 V 440 L 490 485" />
        </g>

        {/* Trace Terminal Pads */}
        {[
          [90, 185], [120, 275], [90, 365],
          [710, 185], [680, 275], [710, 365],
          [310, 65], [400, 60], [490, 65],
          [310, 485], [400, 490], [490, 485],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="7" fill="#090446" stroke={idx % 2 === 0 ? '#FFA600' : '#22C7D6'} strokeWidth="2.2" />
            <circle cx={cx} cy={cy} r="2.8" fill={idx % 3 === 0 ? '#FD6B31' : '#E6F8F9'} />
          </g>
        ))}

        {/* Central SoC / Silicon Die */}
        <rect x="300" y="175" width="200" height="200" rx="14" fill="url(#chipGrad)" stroke="#FFA600" strokeWidth="2.5" />
        <rect x="320" y="195" width="160" height="160" rx="8" fill="#090446" stroke="#22C7D6" strokeWidth="1.2" opacity="0.9" />

        {/* Die Sub-blocks */}
        <rect x="336" y="211" width="56" height="56" rx="4" fill="#FD6B31" opacity="0.22" stroke="#FD6B31" strokeWidth="1.2" />
        <rect x="408" y="211" width="56" height="56" rx="4" fill="#22C7D6" opacity="0.18" stroke="#22C7D6" strokeWidth="1.2" />
        <rect x="336" y="283" width="56" height="56" rx="4" fill="#FFA600" opacity="0.18" stroke="#FFA600" strokeWidth="1.2" />
        <rect x="408" y="283" width="56" height="56" rx="4" fill="#E6F8F9" opacity="0.12" stroke="#E6F8F9" strokeWidth="1" />

        {/* Central Text Mark */}
        <text
          x="400"
          y="270"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Space Grotesk, sans-serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="3"
        >
          ICECE
        </text>
        <text
          x="400"
          y="299"
          textAnchor="middle"
          fill="#FFA600"
          fontFamily="DM Sans, sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="4"
        >
          2027
        </text>

        {/* Corner Telemetry Label Tags */}
        <text x="58" y="42" fill="#E6F8F9" opacity="0.65" fontFamily="DM Sans, sans-serif" fontSize="12" letterSpacing="2">
          6G • THz • MIMO
        </text>
        <text x="612" y="42" fill="#FFA600" opacity="0.8" fontFamily="DM Sans, sans-serif" fontSize="12" letterSpacing="2">
          VLSI &amp; AI
        </text>
        <text x="58" y="520" fill="#22C7D6" opacity="0.75" fontFamily="DM Sans, sans-serif" fontSize="12" letterSpacing="2">
          IOT • EMBEDDED
        </text>
        <text x="578" y="520" fill="#FD6B31" opacity="0.8" fontFamily="DM Sans, sans-serif" fontSize="12" letterSpacing="2">
          BIOMED • CYBER
        </text>
      </svg>

      {/* Subtle animated scanning beam */}
      <motion.div
        animate={{ y: ['-100%', '220%'] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#22C7D6]/14 to-transparent"
      />
    </div>
  );
};
