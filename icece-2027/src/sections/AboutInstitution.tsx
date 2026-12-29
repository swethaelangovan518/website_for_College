import React from 'react';
import { Award, Building2, FlaskConical, GraduationCap } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { Reveal } from '../components/Reveal';
import { CampusArtwork } from '../components/EditorialArtwork';
import { AnimatedCounter } from '../components/AnimatedCounter';

export const AboutInstitution: React.FC = () => {
  const { institution, stats } = CONFERENCE_CONFIG;

  const pillars = [
    {
      icon: GraduationCap,
      title: 'Academic Heritage',
      text: 'Founded in 1997 by the Pallavan Educational Trust (est. 1985), approved by AICTE and affiliated to Anna University, Chennai.',
    },
    {
      icon: Building2,
      title: 'Campus Infrastructure',
      text: 'Multi-block academic campus at Thimmasamudram, Kanchipuram with modern lecture halls, central library, workshops, and computing centers.',
    },
    {
      icon: FlaskConical,
      title: 'ECE Research Environment',
      text: 'Dedicated hands-on laboratories supporting VLSI, DSP, microwave, optical communication, embedded systems, and IoT experimentation.',
    },
    {
      icon: Award,
      title: 'Department Vision',
      text: 'Developing technically competent, research-driven, and ethically responsible engineers ready for global electronics challenges.',
    },
  ];

  return (
    <section id="about-institution" className="relative bg-white py-20 sm:py-28 scroll-mt-[70px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split layout echoing ADHI reference #about */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Frame */}
          <Reveal direction="right" className="lg:col-span-6">
            <CampusArtwork />
          </Reveal>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-[#FD6B31]" />
                <span className="text-[11px] sm:text-xs font-secondary font-semibold uppercase tracking-[0.22em] text-[#FD6B31]">
                  About The Institution
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#210352] tracking-tight leading-[1.14]">
                {institution.name}
              </h2>
              <p className="mt-2 font-secondary text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] text-[#071E3D]/75">
                {institution.affiliation} • {institution.approval}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 text-sm sm:text-[15.5px] leading-[1.8] text-slate-700 text-justify">
                Established in <strong>{institution.established}</strong> by the{' '}
                <strong>{institution.trust}</strong>, Pallavan College of Engineering in
                Thimmasamudram, Kanchipuram stands committed to expanding high-quality technical
                education and engineering excellence across Tamil Nadu. Through structured
                undergraduate and postgraduate programs, the institution nurtures analytical
                rigor, practical competence, and lifelong learning.
              </p>
              <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.8] text-slate-700 text-justify">
                The <strong>{institution.department}</strong> serves as the host department for
                ICECE 2027. Backed by core laboratories in communication systems, VLSI, signal
                processing, optical &amp; microwave engineering, and embedded design, the
                department bridges classroom fundamentals with emerging industrial and research
                advancements.
              </p>
            </Reveal>

            {/* Key Laboratories tags */}
            <Reveal delay={0.18} className="mt-6">
              <p className="text-[11px] font-secondary font-bold uppercase tracking-[0.18em] text-[#071E3D] mb-3">
                Core Department Laboratories
              </p>
              <div className="flex flex-wrap gap-2">
                {institution.labs.map((lab) => (
                  <span
                    key={lab}
                    className="px-3 py-1.5 text-xs font-medium bg-[#E6F8F9] text-[#071E3D] border border-[#071E3D]/10"
                  >
                    {lab}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Institutional Pillars Strip */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full p-6 border-t-2 border-[#090446] hover:border-[#FD6B31] bg-[#F8FAFC] hover:bg-white hover:shadow-editorial transition-all duration-300">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#090446] text-[#FFA600] mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#071E3D] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Animated Institutional Stats Bar */}
        <Reveal delay={0.15} className="mt-14 bg-[#090446] text-white px-6 sm:px-10 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-45" />
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FFA600] via-[#FD6B31] to-[#22C7D6]" />
          {stats.map((s) => (
            <div key={s.label} className="relative z-10 text-center">
              <div className="font-display text-3xl sm:text-4xl font-bold text-[#FFA600] tracking-tight">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-1.5 font-secondary text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#E6F8F9]/85">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};
