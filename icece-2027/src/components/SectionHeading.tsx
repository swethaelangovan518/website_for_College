import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark' | 'ice';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col max-w-3xl mb-12 sm:mb-14 ${alignClass}`}>
      <div className="inline-flex items-center gap-3 px-5 sm:px-7 py-2.5 border border-[#FFA600]/60 bg-[#071E3D]/70 backdrop-blur-md mb-4">
        <span className="h-[2px] w-7 bg-[#FD6B31]" />
        <span
          className={`text-sm sm:text-base md:text-lg font-secondary font-bold uppercase tracking-[0.16em]`}
        >
          {eyebrow}
        </span>
        {align === 'center' && <span className="h-[2px] w-7 bg-[#FD6B31]" />}
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] ${
          isDark ? 'text-white' : 'text-[#071E3D]'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={isDark ? 'text-[#FFA600]' : 'text-[#FD6B31]'}>
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed font-sans max-w-2xl ${
            isDark ? 'text-[#E6F8F9]/80' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
