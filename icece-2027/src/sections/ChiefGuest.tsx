import React from 'react';
import { Award, ExternalLink, Info, MapPin } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { PlaceholderPortrait } from '../components/PlaceholderPortrait';

export const ChiefGuest: React.FC = () => {
  const { chiefGuest } = CONFERENCE_CONFIG;

  return (
    /* Signature ADHI reference ice-cyan band (#E6F8F9) */
    <section
      id="speakers"
      className="relative bg-[#E6F8F9] pt-20 sm:pt-28 pb-12 sm:pb-16 scroll-mt-[70px]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Distinguished Dignitary"
          title="Chief"
          highlight="Guest"
          theme="ice"
          subtitle="ICECE 2027 will be inaugurated by an eminent leader from academia or the global electronics and communication engineering community."
        />

        <Reveal>
          <div className="group bg-white/85 backdrop-blur-sm border border-[#071E3D]/12 shadow-editorial p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Portrait Column */}
              <div className="md:col-span-5 flex justify-center">
                <PlaceholderPortrait
                  name={chiefGuest.name}
                  photoUrl={chiefGuest.photoUrl}
                  variant="chief"
                  isPlaceholder={chiefGuest.isPlaceholder}
                />
              </div>

              {/* Bio Column */}
              <div className="md:col-span-7 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#090446] text-[#FFA600] font-secondary text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                  <Award className="w-3.5 h-3.5" />
                  Inaugural Chief Guest
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#071E3D] tracking-tight">
                  {chiefGuest.name}
                </h3>

                <p className="mt-2 font-secondary text-sm sm:text-base font-semibold text-[#FD6B31]">
                  {chiefGuest.designation}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {chiefGuest.organization}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#090446]" />
                  {chiefGuest.location}
                </p>

                <div className="my-5 h-[1px] bg-gradient-to-r from-[#FD6B31]/60 via-[#071E3D]/15 to-transparent" />

                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 text-justify md:text-left">
                  {chiefGuest.bio}
                </p>

                {chiefGuest.profileUrl ? (
                  <a
                    href={chiefGuest.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-secondary font-bold uppercase tracking-[0.14em] text-[#090446] hover:text-[#FD6B31] transition-colors"
                  >
                    View Academic Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 bg-[#E6F8F9] border border-[#071E3D]/15 text-[11px] font-medium text-[#071E3D]">
                    <Info className="w-3.5 h-3.5 text-[#FD6B31] shrink-0" />
                    <span>Official profile pending confirmation — editable placeholder.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
