import React from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { CONFERENCE_CONFIG } from '../data/conferenceData';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export const ContactSection: React.FC = () => {
  const { institution } = CONFERENCE_CONFIG;

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-28 scroll-mt-[70px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Reach The Organizing Desk"
          title="Contact &"
          highlight="Venue"
          subtitle="Connect with the Department of Electronics and Communication Engineering, Pallavan College of Engineering, Kanchipuram for conference, paper, and sponsorship inquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Verified Institution Contact Card */}
          <Reveal direction="right" className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-[#090446] text-white p-7 sm:p-9 border-t-4 border-[#FFA600] shadow-editorial flex flex-col justify-between">
              <div>
                <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFA600]">
                  Host Institution
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white leading-tight">
                  {institution.name}
                </h3>
                <p className="mt-1 text-xs font-secondary uppercase tracking-[0.12em] text-[#E6F8F9]/75">
                  {institution.department}
                </p>

                <div className="my-6 h-[1px] bg-white/15" />

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 shrink-0 flex items-center justify-center bg-white/10 text-[#FFA600]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA600]">
                        Campus Address
                      </p>
                      <p className="mt-1 text-[#E6F8F9]/90 leading-relaxed">
                        {institution.addressLine1}
                        <br />
                        {institution.addressLine2}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 shrink-0 flex items-center justify-center bg-white/10 text-[#FFA600]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA600]">
                        Official Telephone
                      </p>
                      <a
                        href={`tel:${institution.phone.replace(/[^0-9+]/g, '')}`}
                        className="mt-1 inline-block text-[#E6F8F9] hover:text-[#FFD000] transition-colors font-medium"
                      >
                        {institution.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 shrink-0 flex items-center justify-center bg-white/10 text-[#FFA600]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA600]">
                        Official Email
                      </p>
                      <a
                        href={`mailto:${institution.email}?subject=ICECE%202027%20Inquiry`}
                        className="mt-1 inline-block text-[#E6F8F9] hover:text-[#FFD000] transition-colors font-medium break-all"
                      >
                        {institution.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 shrink-0 flex items-center justify-center bg-white/10 text-[#FFA600]">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-secondary text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA600]">
                        College Website
                      </p>
                      <a
                        href={institution.website}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-[#E6F8F9] hover:text-[#FFD000] transition-colors font-medium"
                      >
                        www.pallavan.edu.in
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <a
                href={`mailto:${institution.email}?subject=ICECE%202027%20Conference%20Inquiry`}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#FD6B31] hover:bg-[#FFA600] text-white hover:text-[#090446] font-secondary text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send Email Inquiry
              </a>
            </div>
          </Reveal>

          {/* Google Map Embed Frame (mirroring ADHI reference .section-2 iframe styling) */}
          <Reveal direction="left" className="lg:col-span-7 flex">
            <div className="w-full p-2.5 bg-white rounded-2xl border border-slate-200 shadow-[0_8px_28px_-10px_rgba(9,4,70,0.22)] flex flex-col">
              <iframe
                src={institution.mapEmbedUrl}
                title="Pallavan College of Engineering Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full flex-1 min-h-[340px] lg:min-h-[450px] rounded-xl border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
