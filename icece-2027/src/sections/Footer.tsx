import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Institution', href: '#about-institution' },
  { label: 'About Conference', href: '#about-conference' },
  { label: 'Conference Themes', href: '#themes' },
  { label: 'Speakers & Guests', href: '#speakers' },
  { label: 'Organizing Committee', href: '#committee' },
  { label: 'Important Dates', href: '#dates' },
  { label: 'Paper Submission', href: '#submission' },
  { label: 'Registration', href: '#registration' },
  { label: 'Contact & Map', href: '#contact' },
];

const SOCIAL_ICONS = { Globe, Mail, Phone } as const;

export const Footer: React.FC = () => {
  const { institution, conference, socials } = CONFERENCE_CONFIG;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#090446] text-white border-t-[3px] border-[#FD6B31] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center px-3 py-1 border border-[#FFA600]/65 bg-[#071E3D] text-[#FFA600] font-display font-bold text-lg tracking-wider shadow-[1px_3px_8px_rgba(240,128,128,0.45)]">
                {institution.shortName}
              </span>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                ICECE <span className="text-[#FD6B31]">2027</span>
              </span>
            </div>
            <p className="font-display text-sm sm:text-base font-medium text-[#E6F8F9] leading-snug max-w-md">
              {conference.fullTitle}
            </p>
            <p className="mt-3 text-xs text-[#E6F8F9]/70 leading-relaxed max-w-md">
              Hosted by the {institution.department}, {institution.name},{' '}
              {institution.addressLine1}, {institution.addressLine2}.
            </p>

            {/* Social / Action Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.iconName as keyof typeof SOCIAL_ICONS];
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className="w-10 h-10 flex items-center justify-center border border-white/20 bg-white/5 text-[#FFA600] hover:bg-[#FD6B31] hover:border-[#FD6B31] hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-[#FFA600] mb-4">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-[#E6F8F9]/80 hover:text-[#FFD000] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Registration & Contact Quick Card */}
          <div className="md:col-span-3">
            <h3 className="font-secondary text-xs font-bold uppercase tracking-[0.2em] text-[#FFA600] mb-4">
              For Inquiries
            </h3>
            <div className="space-y-2.5 text-xs text-[#E6F8F9]/85">
              <p>
                <span className="text-[#FFA600] font-semibold">Phone:</span>{' '}
                <a
                  href={`tel:${institution.phone.replace(/[^0-9+]/g, '')}`}
                  className="hover:text-[#FFD000] transition-colors"
                >
                  {institution.phone}
                </a>
              </p>
              <p className="break-all">
                <span className="text-[#FFA600] font-semibold">Email:</span>{' '}
                <a
                  href={`mailto:${institution.email}?subject=ICECE%202027%20Inquiry`}
                  className="hover:text-[#FFD000] transition-colors"
                >
                  {institution.email}
                </a>
              </p>
              <p className="pt-2 text-[11px] text-[#E6F8F9]/60 leading-relaxed">
                {institution.affiliation}
                <br />
                {institution.approval}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-[#E6F8F9]/70">
          <p>
            &copy; {conference.year}{' '}
            <span className="text-white font-semibold">{conference.acronym}</span> —{' '}
            {institution.name}, Kanchipuram. All rights reserved.
          </p>
          <p className="text-[#FFA600]/85 font-secondary uppercase tracking-[0.14em] text-[10px]">
            Department of Electronics &amp; Communication Engineering
          </p>
        </div>
      </div>
    </footer>
  );
};
