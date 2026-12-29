import React from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../sections/HeroSection';
import { AboutInstitution } from '../sections/AboutInstitution';
import { AboutConference } from '../sections/AboutConference';
import { ConferenceThemes } from '../sections/ConferenceThemes';
import { ChiefGuest } from '../sections/ChiefGuest';
import { KeynoteSpeakers } from '../sections/KeynoteSpeakers';
import { OrganizingCommittee } from '../sections/OrganizingCommittee';
import { ImportantDates } from '../sections/ImportantDates';
import { PaperSubmission } from '../sections/PaperSubmission';
import { RegistrationSection } from '../sections/RegistrationSection';
import { ContactSection } from '../sections/ContactSection';
import { Footer } from '../sections/Footer';
import { BackToTop } from '../components/BackToTop';
import { ScrollProgress } from '../components/ScrollProgress';

interface HomePageProps {
  ready: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ ready }) => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection ready={ready} />
        <AboutInstitution />
        <AboutConference />
        <ConferenceThemes />
        <ChiefGuest />
        <KeynoteSpeakers />
        <OrganizingCommittee />
        <ImportantDates />
        <PaperSubmission />
        <RegistrationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};
