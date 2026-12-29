import React from 'react';
import { Crown, Users, BookOpenCheck, Shield } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const OrganizingCommittee: React.FC = () => {
  const leadership = CONFERENCE_CONFIG.committee.filter((c) => c.group === 'leadership');
  const organizing = CONFERENCE_CONFIG.committee.filter((c) => c.group === 'organizing');
  const committees = CONFERENCE_CONFIG.committee.filter((c) => c.group === 'committees');

  return (
    <section
      id="committee"
      className="relative bg-white py-20 sm:py-28 border-t border-slate-100 scroll-mt-[70px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Governance & Academic Leadership"
          title="Organizing"
          highlight="Committee"
          subtitle="Dedicated patrons, institutional leadership, convenors, and technical reviewers guiding ICECE 2027. All names below are editable placeholders pending official confirmation."
        />

        {/* Tier 1: Patrons & Chairs */}
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-5 pb-2.5 border-b border-slate-200">
            <Crown className="w-4 h-4 text-[#FD6B31]" />
            <h3 className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-[#071E3D]">
              Patrons &amp; Conference Chairs
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadership.map((item, idx) => (
              <Reveal key={item.role} delay={idx * 0.06}>
                <div className="h-full p-6 bg-[#090446] text-white border-t-[3px] border-[#FFA600] shadow-[0_12px_28px_-14px_rgba(9,4,70,0.45)] flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[10px] font-secondary font-bold uppercase tracking-[0.2em] text-[#FFA600] mb-3">
                      {item.role}
                    </span>
                    {item.members.map((m, mi) => (
                      <div key={mi}>
                        <h4 className="font-display font-bold text-base text-white">
                          {m.name}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-[#E6F8F9]/85">
                          {m.designation}
                        </p>
                        <p className="mt-1 text-[11px] text-[#E6F8F9]/60">
                          {m.affiliation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Tier 2: Convenor & Organizing Secretary */}
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-5 pb-2.5 border-b border-slate-200">
            <Users className="w-4 h-4 text-[#FD6B31]" />
            <h3 className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-[#071E3D]">
              Convenor &amp; Organizing Secretariat
            </h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {organizing.map((item, idx) => (
              <Reveal key={item.role} delay={idx * 0.08}>
                <div className="h-full p-6 bg-[#F4F9FB] border border-[#071E3D]/12 border-l-4 border-l-[#FD6B31]">
                  <span className="inline-block text-[10px] font-secondary font-bold uppercase tracking-[0.2em] text-[#FD6B31] mb-4">
                    {item.role}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {item.members.map((m, mi) => (
                      <div key={mi} className="bg-white p-4 border border-slate-200/80">
                        <h4 className="font-display font-bold text-sm sm:text-[15px] text-[#071E3D]">
                          {m.name}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-slate-700">
                          {m.designation}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{m.affiliation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Tier 3: Technical & Advisory Committees */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {committees.map((item, idx) => {
            const Icon = item.role.includes('Technical') ? BookOpenCheck : Shield;
            return (
              <Reveal key={item.role} delay={idx * 0.08}>
                <div className="h-full p-6 sm:p-7 bg-white border border-slate-200 shadow-[0_10px_28px_-16px_rgba(7,30,61,0.18)]">
                  <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
                    <div className="w-8 h-8 flex items-center justify-center bg-[#E6F8F9] text-[#071E3D]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071E3D]">
                      {item.role}
                    </h3>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {item.members.map((m, mi) => (
                      <li key={mi} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <div>
                          <p className="font-display font-semibold text-sm text-[#071E3D]">
                            {m.name}
                          </p>
                          <p className="text-xs text-slate-600">{m.designation}</p>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 sm:text-right">
                          {m.affiliation}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
