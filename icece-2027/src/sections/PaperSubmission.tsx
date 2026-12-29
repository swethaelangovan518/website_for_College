import React from 'react';
import {
  FileText,
  CheckCircle2,
  ClipboardCheck,
  BookOpen,
  Send,
  AlertCircle,
} from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const PaperSubmission: React.FC = () => {
  const guidelines = [
    'Submitted manuscripts must represent original, unpublished research not currently under review elsewhere.',
    'Papers must align with one of the ten ICECE 2027 technical research tracks.',
    'All submissions should strictly adhere to academic integrity and plagiarism screening norms.',
    'At least one author of each accepted paper must complete registration and present the work.',
  ];

  const reviewSteps = [
    { step: '01', title: 'Initial Screening', text: 'Scope alignment, formatting verification, and similarity check.' },
    { step: '02', title: 'Peer Review', text: 'Technical evaluation by independent domain reviewers on originality and rigor.' },
    { step: '03', title: 'Decision Notice', text: 'Authors receive Accept, Minor Revision, or Reject notification.' },
    { step: '04', title: 'Camera-Ready', text: 'Final revised manuscript upload prior to registration deadline.' },
  ];

  return (
    <section
      id="submission"
      className="relative bg-white py-20 sm:py-28 border-t border-slate-100 scroll-mt-[70px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Call For Papers"
          title="Paper"
          highlight="Submission"
          subtitle="Researchers, faculty members, scholars, and industry innovators are invited to submit original full-length manuscripts for peer-reviewed presentation at ICECE 2027."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Guidelines & Paper Format */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="p-6 sm:p-8 bg-[#F8FAFC] border border-slate-200 border-l-4 border-l-[#090446]">
                <div className="flex items-center gap-2.5 mb-4">
                  <ClipboardCheck className="w-5 h-5 text-[#FD6B31]" />
                  <h3 className="font-display font-bold text-xl text-[#071E3D]">
                    Submission Guidelines
                  </h3>
                </div>
                <ul className="space-y-3">
                  {guidelines.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#090446] shrink-0 mt-1" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Review Process */}
            <Reveal delay={0.1}>
              <div className="p-6 sm:p-8 bg-white border border-slate-200 shadow-[0_12px_28px_-16px_rgba(9,4,70,0.18)]">
                <h3 className="font-display font-bold text-lg text-[#071E3D] mb-5">
                  Peer-Review Process
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {reviewSteps.map((s) => (
                    <div key={s.step} className="p-4 bg-[#E6F8F9]/60 border-t-2 border-[#090446]">
                      <span className="font-display text-xl font-bold text-[#FD6B31]">
                        {s.step}
                      </span>
                      <h4 className="mt-1 font-display font-bold text-sm text-[#071E3D]">
                        {s.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Paper Format, Publication Notice & Submission CTA */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="left">
              <div className="p-6 sm:p-8 bg-[#090446] text-white border-t-[3px] border-[#FFA600] shadow-editorial">
                <div className="flex items-center gap-2.5 text-[#FFA600] mb-4">
                  <FileText className="w-5 h-5" />
                  <h3 className="font-display font-bold text-lg text-white">
                    Manuscript Format
                  </h3>
                </div>
                <dl className="space-y-3 text-xs sm:text-sm divide-y divide-white/10">
                  <div className="flex justify-between gap-4 pt-1">
                    <dt className="text-[#E6F8F9]/70">Template Style</dt>
                    <dd className="font-semibold text-white text-right">Standard Two-Column (TBD)</dd>
                  </div>
                  <div className="flex justify-between gap-4 pt-3">
                    <dt className="text-[#E6F8F9]/70">File Format</dt>
                    <dd className="font-semibold text-white">PDF (.pdf)</dd>
                  </div>
                  <div className="flex justify-between gap-4 pt-3">
                    <dt className="text-[#E6F8F9]/70">Language</dt>
                    <dd className="font-semibold text-white">English</dd>
                  </div>
                  <div className="flex justify-between gap-4 pt-3">
                    <dt className="text-[#E6F8F9]/70">Recommended Length</dt>
                    <dd className="font-semibold text-white">4 – 6 Pages (Confirming)</dd>
                  </div>
                </dl>

                <a
                  href={CONFERENCE_CONFIG.conference.submissionUrl}
                  className="mt-7 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446] font-secondary text-xs font-bold uppercase tracking-[0.14em] transition-colors shadow-coral-glow"
                >
                  <Send className="w-4 h-4" />
                  Submit Paper / Inquiry
                </a>
                <p className="mt-2.5 text-center text-[11px] text-[#E6F8F9]/65">
                  Submission portal link will be activated upon Call for Papers opening.
                </p>
              </div>
            </Reveal>

            {/* Honest Publication Note — NO unconfirmed IEEE/Scopus claims */}
            <Reveal delay={0.14}>
              <div className="p-5 bg-[#FFF8F2] border border-[#FD6B31]/30 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#FD6B31] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-[#071E3D]">
                    Publication Information
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    All accepted and presented papers will be included in the official ICECE 2027
                    conference proceedings. External publisher and indexing partner confirmations
                    will be formally announced once approved by the organizing committee.
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FD6B31]">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Indexing details pending official confirmation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
