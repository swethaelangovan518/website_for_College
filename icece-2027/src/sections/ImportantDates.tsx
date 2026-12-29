import React from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const ImportantDates: React.FC = () => {
  const { importantDates } = CONFERENCE_CONFIG;

  return (
    <section
      id="dates"
      className="relative bg-[#F4F9FB] blueprint-grid py-20 sm:py-28 border-t border-slate-200/70 scroll-mt-[70px]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Conference Schedule"
          title="Important"
          highlight="Dates"
          subtitle="All milestone deadlines below are editable placeholders and will be updated as soon as the official ICECE 2027 schedule is finalized."
        />

        {/* Editorial Vertical/Grid Timeline */}
        <div className="relative">
          {/* Center vertical axis on desktop */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FFA600] via-[#090446]/30 to-[#FD6B31]" />

          <div className="space-y-6 md:space-y-0">
            {importantDates.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 items-center ${
                    idx > 0 ? 'md:mt-6' : ''
                  }`}
                >
                  {/* Node marker */}
                  <div
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 items-center justify-center rounded-full border-2 ${
                      item.highlight
                        ? 'bg-[#FD6B31] border-white shadow-[0_0_0_5px_rgba(253,107,49,0.22)]'
                        : 'bg-[#090446] border-[#FFA600]'
                    }`}
                  />

                  <Reveal
                    direction={isLeft ? 'right' : 'left'}
                    delay={idx * 0.06}
                    className={isLeft ? 'md:col-start-1 md:pr-6' : 'md:col-start-2 md:pl-6'}
                  >
                    <div
                      className={`p-6 transition-all duration-300 border ${
                        item.highlight
                          ? 'bg-[#090446] text-white border-[#FFA600]/50 shadow-editorial'
                          : 'bg-white text-[#071E3D] border-slate-200/90 hover:border-[#FD6B31]/50 shadow-[0_8px_22px_-14px_rgba(9,4,70,0.2)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <CalendarDays
                            className={`w-4 h-4 shrink-0 ${
                              item.highlight ? 'text-[#FFA600]' : 'text-[#FD6B31]'
                            }`}
                          />
                          <span
                            className={`font-secondary text-[11px] font-bold uppercase tracking-[0.16em] ${
                              item.highlight ? 'text-[#FFA600]' : 'text-[#090446]'
                            }`}
                          >
                            Milestone 0{idx + 1}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-display font-bold ${
                            item.highlight
                              ? 'bg-[#FD6B31] text-white'
                              : 'bg-[#E6F8F9] text-[#071E3D]'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>

                      <h3
                        className={`mt-3 font-display font-bold text-lg ${
                          item.highlight ? 'text-white' : 'text-[#071E3D]'
                        }`}
                      >
                        {item.label}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs sm:text-[13px] leading-relaxed ${
                          item.highlight ? 'text-[#E6F8F9]/80' : 'text-slate-600'
                        }`}
                      >
                        {item.note}
                      </p>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
