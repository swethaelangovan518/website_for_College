import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrainCircuit,
  Cpu,
  Network,
  Radio,
  Bot,
  Waves,
  Antenna,
  Share2,
  Activity,
  ShieldCheck,
} from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  BrainCircuit,
  Cpu,
  Network,
  Radio,
  Bot,
  Waves,
  Antenna,
  Share2,
  Activity,
  ShieldCheck,
} as const;

export const ConferenceThemes: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.theme-tile', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: { amount: 0.55, from: 'start' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.themes-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="themes"
      ref={sectionRef}
      className="relative bg-[#090446] text-white py-20 sm:py-28 overflow-hidden scroll-mt-[70px]"
    >
      {/* Subtle architectural dark grid and ambient lighting */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-45" />
      <div className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[280px] bg-[#22C7D6]/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[280px] bg-[#FD6B31]/12 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Tracks"
          title="Conference"
          highlight="Themes"
          theme="dark"
          subtitle="ICECE 2027 invites original research contributions across ten core and emerging domains shaping modern electronics, intelligent computing, and next-generation communication."
        />

        <div className="themes-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/15">
          {CONFERENCE_CONFIG.themes.map((theme) => {
            const Icon = ICON_MAP[theme.iconName];
            return (
              <div
                key={theme.id}
                className="theme-tile group relative p-6 sm:p-7 border-r border-b border-white/15 bg-white/[0.02] hover:bg-[#071E3D] transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Hover top accent line */}
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FFA600] to-[#FD6B31] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 flex items-center justify-center border border-[#FFA600]/40 bg-[#FFA600]/10 text-[#FFA600] group-hover:bg-[#FD6B31] group-hover:border-[#FD6B31] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.65} />
                    </div>
                    <span className="font-display text-2xl font-bold text-white/15 group-hover:text-[#FFA600]/65 transition-colors">
                      {theme.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base sm:text-[1.02rem] leading-snug text-white group-hover:text-[#FFD000] transition-colors">
                    {theme.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#E6F8F9]/75">
                    {theme.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-secondary font-semibold uppercase tracking-[0.18em] text-[#22C7D6]/85 group-hover:text-[#FFA600] transition-colors">
                  <span>Track {theme.number}</span>
                  <span>Call Open Soon</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
