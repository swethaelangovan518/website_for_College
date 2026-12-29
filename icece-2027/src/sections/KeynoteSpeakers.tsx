import React from 'react';
import { ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { PlaceholderPortrait } from '../components/PlaceholderPortrait';

export const KeynoteSpeakers: React.FC = () => {
  const { keynoteSpeakers } = CONFERENCE_CONFIG;

  return (
    /* Continuing ADHI reference's signature #E6F8F9 Speaker Showcase band with alternating rhythm */
    <section className="relative bg-[#E6F8F9] pt-8 sm:pt-12 pb-20 sm:pb-28 border-t border-[#071E3D]/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Global Perspectives"
          title="Keynote"
          highlight="Speakers"
          theme="ice"
          subtitle="Distinguished academicians, research scientists, and industry leaders from around the world will be announced here upon confirmation."
        />

        {/* Alternating editorial rows mirroring ADHI reference speaker presentation */}
        <div className="space-y-8 sm:space-y-10">
          {keynoteSpeakers.map((speaker, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={speaker.id} delay={idx * 0.06} direction={reversed ? 'left' : 'right'}>
                <article className="group bg-white/80 hover:bg-white border border-[#071E3D]/10 hover:border-[#FD6B31]/40 shadow-[0_12px_30px_-16px_rgba(7,30,61,0.22)] hover:shadow-editorial transition-all duration-300 p-6 sm:p-8 lg:p-9">
                  <div
                    className={`grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-center ${
                      reversed ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Portrait */}
                    <div
                      className={`md:col-span-4 flex justify-center ${
                        reversed ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <PlaceholderPortrait
                        name={speaker.name}
                        photoUrl={speaker.photoUrl}
                        variant="speaker"
                        isPlaceholder={speaker.isPlaceholder}
                      />
                    </div>

                    {/* Details */}
                    <div
                      className={`md:col-span-8 text-center md:text-left ${
                        reversed ? 'md:order-1 md:text-right' : 'md:order-2'
                      }`}
                    >
                      <span className="inline-block px-3 py-1 bg-[#E6F8F9] border border-[#071E3D]/15 text-[#071E3D] font-secondary text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                        Keynote Address 0{idx + 1}
                      </span>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071E3D]">
                        {speaker.name}
                      </h3>
                      <p className="mt-1 font-secondary text-sm font-semibold text-[#FD6B31]">
                        {speaker.designation}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-700 font-medium">
                        {speaker.organization}
                      </p>
                      <p
                        className={`mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 ${
                          reversed ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#090446]" />
                        {speaker.location}
                      </p>

                      {/* Research Interest */}
                      <div
                        className={`mt-4 pt-4 border-t border-slate-200/80 flex flex-col gap-1.5 ${
                          reversed ? 'md:items-end' : 'md:items-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-secondary font-bold uppercase tracking-[0.16em] text-[#090446]">
                          <Sparkles className="w-3.5 h-3.5 text-[#FFA600]" />
                          Proposed Focus Area
                        </span>
                        <p className="text-sm text-slate-600 max-w-xl">
                          {speaker.researchInterest}
                        </p>
                      </div>

                      {speaker.profileUrl && (
                        <a
                          href={speaker.profileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-secondary font-bold uppercase tracking-[0.12em] text-[#090446] hover:text-[#FD6B31] transition-colors"
                        >
                          Profile Link
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
