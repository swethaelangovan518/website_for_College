import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about-institution' },
  { label: 'Themes', href: '#themes' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Committee', href: '#committee' },
  { label: 'Dates', href: '#dates' },
  { label: 'Submission', href: '#submission' },
  { label: 'Registration', href: '#registration' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      // Update active nav link based on visible section
      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href) as HTMLElement | null;
        return {
          href: link.href,
          top: el ? el.getBoundingClientRect().top : Infinity,
        };
      });
      const current = offsets
        .filter((o) => o.top <= 160)
        .sort((a, b) => b.top - a.top)[0];
      if (current) setActiveId(current.href);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090446]/98 backdrop-blur-md shadow-nav-glow border-b border-[#FFA600]/20'
          : 'bg-[#090446]/92 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <nav
        className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4"
        aria-label="Primary Navigation"
      >
        {/* Boxed Logo Emblem (Direct homage to ADHI reference boxed .logo with rose/coral shadow) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-3 shrink-0"
        >
          <span className="inline-flex items-center justify-center px-3 py-1 border border-[#FFA600]/60 bg-[#071E3D] text-[#FFA600] font-display font-bold text-lg tracking-wider shadow-[1px_3px_8px_rgba(240,128,128,0.55)] transition-transform duration-300 group-hover:scale-105">
            {CONFERENCE_CONFIG.institution.shortName}
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-bold text-sm text-white tracking-wide group-hover:text-[#FFD000] transition-colors">
              ICECE <span className="text-[#FD6B31]">2027</span>
            </span>
            <span className="text-[10px] font-secondary uppercase tracking-[0.16em] text-[#E6F8F9]/75">
              Dept. of ECE
            </span>
          </div>
        </a>

        {/* Desktop Links — Amber uppercase navigation inspired directly by ADHI reference */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`nav-underline font-secondary text-[12px] xl:text-[13px] font-semibold uppercase tracking-[0.09em] transition-colors ${
                    isActive
                      ? 'text-[#FFD000] active'
                      : 'text-[#FFA600] hover:text-[#FFD000]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Quick CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="#registration"
            onClick={(e) => handleLinkClick(e, '#registration')}
            className="px-4 py-2 bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446] font-secondary text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 shadow-[0_6px_18px_-4px_rgba(253,107,49,0.55)]"
          >
            Register
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#FFA600]/60 text-[#FFA600] hover:bg-[#FFA600] hover:text-[#090446] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#090446] border-t border-[#FFA600]/20"
          >
            <ul className="px-6 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block py-2.5 font-secondary text-sm font-semibold uppercase tracking-[0.12em] border-b border-white/10 transition-colors ${
                      activeId === link.href ? 'text-[#FFD000]' : 'text-[#FFA600] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="#registration"
                  onClick={(e) => handleLinkClick(e, '#registration')}
                  className="block text-center py-3 bg-[#FD6B31] text-white font-secondary text-xs font-bold uppercase tracking-[0.16em]"
                >
                  Register for ICECE 2027
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
