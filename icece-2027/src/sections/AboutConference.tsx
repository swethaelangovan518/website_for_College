import React from 'react';
import { Compass, Globe2, Lightbulb, Target, Users } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { Reveal } from '../components/Reveal';
import { ConferenceArtwork } from '../components/EditorialArtwork';

export const AboutConference: React.FC = () => {
  const highlights = [
    {
      icon: Target,
      title: 'Conference Objectives',
      desc: 'Provide a rigorous international forum to present original research, foster interdisciplinary dialogue, and translate theoretical discoveries into deployable engineering systems.',
    },
    {
      icon: Lightbulb,
      title: 'Research Significance',
      desc: 'Accelerate breakthroughs across intelligent silicon, sustainable IoT, 6G wireless links, biomedical sensing, and secure communication infrastructures.',
    },
    {
      icon: Compass,
      title: 'Conference Scope',
      desc: 'Spans 10 curated technical tracks uniting electronics hardware, signal processing, RF/microwave systems, AI/ML algorithms, and cybersecurity.',
    },
    {
      icon: Users,
      title: 'Intended Participants',
      desc: 'Faculty members, Ph.D. research scholars, UG/PG engineering students, R&D engineers, and technology leaders worldwide.',
    },
  ];

  const outcomes = [
    'Cross-border academic and industrial research collaborations',
    'Peer-reviewed technical paper presentations & constructive feedback',
    'Exposure to keynote perspectives on next-generation ECE roadmaps',
    'Bridging student & scholar innovation with real-world deployment',
  ];

  return (
    <section
      id="about-conference"
      className="relative bg-[#F4F9FB] blueprint-grid py-20 sm:py-28 border-t border-slate-200/70 scroll-mt-[70px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-[#FD6B31]" />
                <span className="text-[11px] sm:text-xs font-secondary font-semibold uppercase tracking-[0.22em] text-[#FD6B31]">
                  About The Conference
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#071E3D] tracking-tight leading-[1.12]">
                Advancing Next-Generation <span className="text-[#FD6B31]">ECE Innovations</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 text-sm sm:text-[15.5px] leading-[1.8] text-slate-700 text-justify">
                The <strong>{CONFERENCE_CONFIG.conference.fullTitle} ({CONFERENCE_CONFIG.conference.acronym})</strong>{' '}
                is a flagship international technical forum hosted by the{' '}
                {CONFERENCE_CONFIG.institution.department} at Pallavan College of Engineering,
                Kanchipuram. Designed to unite researchers, academicians, doctoral scholars, and
                industry practitioners, ICECE 2027 catalyzes meaningful exchange across theory,
                methodology, simulation, and real-world engineering practice.
              </p>
            </Reveal>

            {/* 4 Core Dimensions Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.08 + idx * 0.06}>
                    <div className="bg-white p-5 border-l-[3px] border-[#090446] hover:border-[#FD6B31] shadow-[0_8px_24px_-14px_rgba(9,4,70,0.2)] transition-all duration-300 h-full">
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon className="w-4 h-4 text-[#FD6B31]" />
                        <h3 className="font-display font-bold text-sm sm:text-[15px] text-[#071E3D]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Artwork & Expected Outcomes */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
            <Reveal direction="left">
              <ConferenceArtwork />
            </Reveal>

            <Reveal delay={0.18}>
              <div className="bg-[#090446] text-white p-6 border-l-4 border-[#FFA600] shadow-editorial">
                <div className="flex items-center gap-2 text-[#FFA600] mb-3">
                  <Globe2 className="w-4 h-4" />
                  <h3 className="font-secondary text-xs font-bold uppercase tracking-[0.2em]">
                    Expected Outcomes
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-[13.5px] text-[#E6F8F9]/90">
                  {outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 shrink-0 bg-[#FD6B31]" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
