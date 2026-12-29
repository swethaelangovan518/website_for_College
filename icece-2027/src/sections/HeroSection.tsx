import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Calendar, MapPin, ArrowRight, ChevronDown, Cpu, Radio, Wifi } from 'lucide-react';
import { HeroCanvas } from '../components/HeroCanvas';
import { CONFERENCE_CONFIG } from '../data/conferenceData';

interface HeroSectionProps {
  ready: boolean;
}

const ACRONYM_LETTERS = 'ICECE'.split('');
const YEAR_LETTERS = '2027'.split('');

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  // Subtle GSAP ambient glow line choreography
  useEffect(() => {
    if (!heroRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-float-chip', {
        y: -16,
        rotation: 2.5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });

      gsap.fromTo(
        '.hero-glow-bar',
        { scaleX: 0.25, opacity: 0.35 },
        {
          scaleX: 1,
          opacity: 0.9,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'power2.inOut',
          stagger: 0.4,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-[70px] overflow-hidden bg-[#090446] text-white"
    >
      {/* Layered Deep Midnight-Navy Atmospheric Background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(25, 45, 118, 0.72) 0%, rgba(9, 4, 70, 0.96) 62%, #050226 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-50" />

      {/* Moving ambient radial light spots */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -35, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 left-[8%] w-[360px] h-[360px] rounded-full bg-[#22C7D6]/14 blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, -55, 35, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 right-[6%] w-[420px] h-[420px] rounded-full bg-[#FD6B31]/16 blur-[120px]"
      />

      {/* Sweeping volumetric light beam */}
      <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFA600]/10 to-transparent hero-light-sweep" />

      {/* Interactive 60fps Particle & Optical Signal Network Canvas */}
      <HeroCanvas />

      {/* Floating Subtle Technical Elements */}
      <div className="pointer-events-none hidden lg:flex hero-float-chip absolute top-[24%] left-[5%] w-14 h-14 items-center justify-center border border-[#22C7D6]/35 bg-[#071E3D]/60 backdrop-blur-sm text-[#22C7D6]/85 shadow-[0_0_24px_rgba(34,199,214,0.18)]">
        <Cpu className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div className="pointer-events-none hidden lg:flex hero-float-chip absolute top-[32%] right-[6%] w-14 h-14 items-center justify-center border border-[#FFA600]/40 bg-[#071E3D]/60 backdrop-blur-sm text-[#FFA600]/90 shadow-[0_0_24px_rgba(255,166,0,0.2)]">
        <Radio className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div className="pointer-events-none hidden xl:flex hero-float-chip absolute bottom-[26%] left-[8%] w-12 h-12 items-center justify-center border border-[#FD6B31]/40 bg-[#071E3D]/55 backdrop-blur-sm text-[#FD6B31]/90">
        <Wifi className="w-5 h-5" strokeWidth={1.5} />
      </div>

      {/* Main Centered Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {/* Institution Crest Line */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex flex-col items-center gap-2 mb-5"
        >
          <span className="inline-flex items-center justify-center gap-4 px-7 sm:px-9 py-3 sm:py-4 border-2 border-[#FFA600]/70 bg-[#071E3D]/80 backdrop-blur-md text-[#FFA600] font-display text-base sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.14em] shadow-[0_0_20px_rgba(255,166,0,0.18)]">
          <span className="w-2 h-2 rounded-full bg-[#FD6B31]" />
          {CONFERENCE_CONFIG.institution.name}
          <span className="w-2 h-2 rounded-full bg-[#FD6B31]" />
          </span>
          <p className="text-[11px] sm:text-xs font-secondary uppercase tracking-[0.22em] text-[#E6F8F9]/85 mt-1">
            {CONFERENCE_CONFIG.institution.department} Presents
          </p>
        </motion.div>

        {/* Animated Glowing Horizontal Accent Bar */}
        <div className="hero-glow-bar w-36 sm:w-52 h-[2px] bg-gradient-to-r from-transparent via-[#FFA600] to-transparent mb-5" />

        {/* SPECTACULAR LETTER-BY-LETTER TITLE: ICECE 2027 */}
        <h1 className="font-display font-bold leading-none tracking-[-0.03em] text-[3.5rem] sm:text-[5.25rem] md:text-[6.5rem] lg:text-[7.5rem] select-none flex flex-wrap items-center justify-center">
          <span className="sr-only">
            ICECE 2027 — International Conference on Emerging Innovations in Electronics and Communication Engineering
          </span>
          <span aria-hidden="true" className="inline-flex items-center">
            {ACRONYM_LETTERS.map((char, idx) => (
              <motion.span
                key={`a-${idx}`}
                initial={{ opacity: 0, y: 42, filter: 'blur(8px)' }}
                animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{
                  delay: 0.16 + idx * 0.075,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-white drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)] hover:text-[#FFD000] transition-colors duration-300"
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="inline-flex items-center ml-4 sm:ml-6">
            {YEAR_LETTERS.map((char, idx) => (
              <motion.span
                key={`y-${idx}`}
                initial={{ opacity: 0, y: 42, filter: 'blur(8px)' }}
                animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{
                  delay: 0.56 + idx * 0.075,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[#FD6B31] drop-shadow-[0_0_32px_rgba(253,107,49,0.5)]"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Full Conference Title */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.88, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-6 max-w-4xl font-display text-lg sm:text-2xl lg:text-[1.85rem] font-medium text-[#E6F8F9] leading-[1.32] tracking-tight"
        >
          {CONFERENCE_CONFIG.conference.fullTitle}
        </motion.p>

        {/* Bottom glowing line */}
        <div className="hero-glow-bar w-48 sm:w-72 h-[1px] bg-gradient-to-r from-transparent via-[#22C7D6] to-transparent my-7" />

        {/* Date & Venue Metadata Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-xs sm:text-sm font-secondary text-[#E6F8F9]/90 mb-9"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/15 backdrop-blur-sm">
            <Calendar className="w-4 h-4 text-[#FFD000]" />
            <span className="font-semibold text-[#FFD000]">
              {CONFERENCE_CONFIG.conference.displayDates}
            </span>
          </span>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/15 backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-[#FD6B31]" />
            <span>Thimmasamudram, Kanchipuram, Tamil Nadu, India</span>
          </span>
        </motion.div>

        {/* Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleScrollTo('#registration')}
            className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446] font-secondary font-bold text-xs sm:text-sm uppercase tracking-[0.14em] transition-colors shadow-coral-glow"
          >
            Register Now
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleScrollTo('#about-conference')}
            className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 bg-transparent hover:bg-white/10 text-white border border-[#FFA600]/65 font-secondary font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] transition-colors backdrop-blur-sm"
          >
            Explore Conference
            <ChevronDown className="w-4 h-4 text-[#FFA600] transition-transform group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Signature ADHI-Inspired Animated Amber/Gold Announcement Ticker Strip */}
      <div className="relative z-10 w-full bg-[#071E3D]/95 border-t border-b border-[#FFA600]/35 py-3 overflow-hidden backdrop-blur-sm">
        <div className="animate-icece-marquee flex items-center">
          {[...CONFERENCE_CONFIG.conference.tickerItems, ...CONFERENCE_CONFIG.conference.tickerItems].map(
            (item, i) => (
              <div
                key={i}
                className="flex items-center shrink-0 px-6 sm:px-10 font-display italic font-semibold text-sm sm:text-base tracking-wide text-[#FFD000]"
              >
                <span>{item}</span>
                <span className="ml-6 sm:ml-10 w-2 h-2 rotate-45 bg-[#FD6B31]" />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
