import React from 'react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const RegistrationSection: React.FC = () => {
  const { registrationCategories, conference } = CONFERENCE_CONFIG;
  const isPlaceholderUrl = conference.registrationUrl.includes('REPLACE-WITH-');

  return (
    /* Fixed abstract parallax texture band directly echoing ADHI reference .r-fom section */
    <section
      id="registration"
      className="relative contact-parallax-band py-20 sm:py-28 border-t border-b border-[#071E3D]/10 scroll-mt-[70px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Delegate Enrollment"
          title="Conference"
          highlight="Registration"
          subtitle="Registration categories are outlined below. Official fee schedules and payment instructions will be announced prior to portal opening."
        />

        {/* 4 Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {registrationCategories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.08}>
              <div
                className={`h-full flex flex-col justify-between p-6 transition-all duration-300 border ${
                  cat.featured
                    ? 'bg-[#090446] text-white border-[#FFA600] shadow-editorial lg:-translate-y-2'
                    : 'bg-white/92 backdrop-blur-sm text-[#071E3D] border-[#071E3D]/12 hover:border-[#FD6B31]/60 shadow-[0_12px_28px_-16px_rgba(9,4,70,0.2)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[10px] font-secondary font-bold uppercase tracking-[0.2em] ${
                        cat.featured ? 'text-[#FFA600]' : 'text-[#FD6B31]'
                      }`}
                    >
                      Category 0{idx + 1}
                    </span>
                    {cat.featured && (
                      <span className="px-2 py-0.5 bg-[#FD6B31] text-white text-[10px] font-bold uppercase tracking-wider">
                        Popular
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display font-bold text-xl ${
                      cat.featured ? 'text-white' : 'text-[#071E3D]'
                    }`}
                  >
                    {cat.category}
                  </h3>
                  <p
                    className={`mt-1 text-xs ${
                      cat.featured ? 'text-[#E6F8F9]/75' : 'text-slate-500'
                    }`}
                  >
                    {cat.audience}
                  </p>

                  {/* Placeholder Fee Box */}
                  <div
                    className={`my-5 py-3.5 px-4 border ${
                      cat.featured
                        ? 'bg-white/5 border-white/15'
                        : 'bg-[#E6F8F9]/70 border-[#071E3D]/10'
                    }`}
                  >
                    <p
                      className={`font-display text-2xl font-bold ${
                        cat.featured ? 'text-[#FFA600]' : 'text-[#090446]'
                      }`}
                    >
                      {cat.indianFee}
                    </p>
                    <p
                      className={`text-[11px] font-secondary font-medium mt-0.5 ${
                        cat.featured ? 'text-[#E6F8F9]/70' : 'text-slate-600'
                      }`}
                    >
                      International: {cat.internationalFee}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs">
                    {cat.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            cat.featured ? 'text-[#FFA600]' : 'text-[#FD6B31]'
                          }`}
                        />
                        <span className={cat.featured ? 'text-[#E6F8F9]/90' : 'text-slate-700'}>
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={isPlaceholderUrl ? '#contact' : conference.registrationUrl}
                  target={isPlaceholderUrl ? undefined : '_blank'}
                  rel={isPlaceholderUrl ? undefined : 'noreferrer'}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 font-secondary text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    cat.featured
                      ? 'bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446]'
                      : 'bg-[#090446] hover:bg-[#FD6B31] text-white'
                  }`}
                >
                  {isPlaceholderUrl ? 'Inquire to Register' : 'Register Now'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bold ADHI-style Registration Link Banner */}
        <Reveal delay={0.18} className="mt-12">
          <div className="bg-white/95 border border-[#071E3D]/12 shadow-editorial p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="font-secondary text-xs font-extrabold uppercase tracking-[0.2em] text-[#FD6B31]">
                For Registration, Sponsorship &amp; Exhibition
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B046F] tracking-tight">
                Official Registration Portal
              </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-2xl flex items-start gap-2">
                <Info className="w-4 h-4 text-[#090446] shrink-0 mt-0.5" />
                <span>
                  Official registration fees and the live enrollment form link will be updated
                  once announced by the organizing committee.
                </span>
              </p>
            </div>
            <a
              href={isPlaceholderUrl ? `mailto:${CONFERENCE_CONFIG.institution.email}?subject=ICECE%202027%20Registration%20Inquiry` : conference.registrationUrl}
              target={isPlaceholderUrl ? undefined : '_blank'}
              rel={isPlaceholderUrl ? undefined : 'noreferrer'}
              className="shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0B046F] hover:bg-[#FD6B31] text-white font-secondary text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors shadow-editorial"
            >
              {isPlaceholderUrl ? 'Email Registration Desk' : 'Open Registration Form'}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
