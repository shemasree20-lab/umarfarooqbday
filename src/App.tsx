import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { GlobalBackground3D } from './components/3d/GlobalBackground3D';
import { InteractiveCursor3D } from './components/3d/InteractiveCursor3D';
import { HeroOpening } from './components/HeroOpening';
import { IdentitySection } from './components/IdentitySection';
import { FamilySection } from './components/FamilySection';
import { JourneySection } from './components/JourneySection';
import { PersonalitySection } from './components/PersonalitySection';
import { MemoriesGallery } from './components/MemoriesGallery';

import { PookieSpecialSection } from './components/PookieSpecialSection';
import { BangaloreSection } from './components/BangaloreSection';
import { MotherTributeSection } from './components/MotherTributeSection';
import { QuietPresenceSection } from './components/QuietPresenceSection';
import { BirthdayFinaleSection } from './components/BirthdayFinaleSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Track active section as user scrolls
  useEffect(() => {
    const sectionIds = [
      'hero',
      'identity',
      'family',
      'journey',
      'personality',
      'gallery',
      'moments',
      'pookie',
      'bangalore',
      'tribute',
      'birthday',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenStory = () => {
    handleNavigate('identity');
  };

  return (
    <div className="relative min-h-screen bg-[#250710] text-[#F4EEE5] selection:bg-[#D7B77B]/30 selection:text-[#FFFDF9]">
      {/* Global Real 3D Interactive Background with Satin Bows & Hearts */}
      <GlobalBackground3D />

      {/* Interactive 3D Cursor Trail with Golden Dust & Pookie Symbols */}
      <InteractiveCursor3D />

      {/* Floating Glass Navigation */}
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Experience Stream */}
      <main className="relative z-10">
        {/* Fullscreen 3D Opening */}
        <HeroOpening onOpenStory={handleOpenStory} />

        {/* Identity Section */}
        <IdentitySection />

        {/* Family Constellation */}
        <FamilySection />

        {/* Journey Portals */}
        <JourneySection />

        {/* Character & Personality */}
        <PersonalitySection />

        {/* Real Visual Chronicles Gallery */}
        <MemoriesGallery />




        {/* Dedicated Pookie Boy Section with 3D Canvas & Pookie Background */}
        <div id="pookie">
          <PookieSpecialSection />
        </div>

        {/* Bangalore Chapter */}
        <BangaloreSection />

        {/* Mother's Memorial Tribute */}
        <MotherTributeSection />

        {/* Anonymous Quiet Presence */}
        <QuietPresenceSection />

        {/* The Birthday Gift Finale */}
        <BirthdayFinaleSection />
      </main>

      {/* Luxury Footer */}
      <Footer />
    </div>
  );
};

export default App;
