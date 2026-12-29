import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#090446] text-white flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-45" />
      <div className="relative z-10 max-w-lg">
        <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-[#FFA600]/50 bg-[#071E3D] text-[#FFA600]">
          <Compass className="w-8 h-8" strokeWidth={1.5} />
        </div>
        <p className="font-secondary text-xs font-bold uppercase tracking-[0.26em] text-[#FFA600]">
          {CONFERENCE_CONFIG.conference.acronym}
        </p>
        <h1 className="mt-2 font-display text-7xl font-bold text-white tracking-tight">
          4<span className="text-[#FD6B31]">0</span>4
        </h1>
        <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#E6F8F9]">
          Page Not Found
        </h2>
        <p className="mt-2 text-sm text-[#E6F8F9]/75 leading-relaxed">
          The page you are looking for does not exist or may have been moved. Return to the main
          ICECE 2027 conference portal.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446] font-secondary text-xs font-bold uppercase tracking-[0.14em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};
