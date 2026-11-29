import React, { useState, useEffect } from 'react';
import { soundscape } from '../utils/audio';
import { FiVolume2, FiVolumeX, FiMenu, FiX } from 'react-icons/fi';

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'identity', label: 'IDENTITY' },
    { id: 'family', label: 'FAMILY' },
    { id: 'journey', label: 'JOURNEY' },
    { id: 'personality', label: 'CHARACTER' },
    { id: 'gallery', label: 'CHRONICLES' },
    { id: 'moments', label: 'MOMENTS ✨' },
    { id: 'pookie', label: 'POOKIE 🎀' },
    { id: 'bangalore', label: 'BANGALORE' },
    { id: 'tribute', label: 'MEMORIES' },
    { id: 'birthday', label: 'BIRTHDAY' },
  ];

  const handleAudioToggle = () => {
    const status = soundscape.toggle();
    setIsPlaying(status);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="glass-panel rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between border border-[#D7B77B]/35 shadow-glass-sm backdrop-blur-xl bg-[#250710]/80">
          {/* Logo / Monogram */}
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center space-x-2 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full border border-[#D7B77B]/60 flex items-center justify-center bg-[#430C1D]/60 group-hover:border-[#E9D6AE] transition-colors">
              <span className="font-cinzel text-xs text-[#E9D6AE] font-semibold">UF</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-cinzel text-xs tracking-[0.25em] text-[#FFFDF9] font-medium block">
                UMAR FAROOQ
              </span>
              <span className="text-[9px] tracking-[0.2em] text-[#D7B77B] block uppercase">
                A Story Written in Time
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-2 py-1.5 rounded-full text-[10px] xl:text-[10.5px] font-cinzel tracking-[0.14em] transition-all duration-300 relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#250710] font-bold bg-gradient-to-r from-[#D7B77B] to-[#E9D6AE] shadow-sm'
                      : 'text-[#F4EEE5]/80 hover:text-[#FFFDF9] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Ambient Music + Mobile Menu */}
          <div className="flex items-center space-x-3">
            {/* Ambient Soundscape Toggle */}
            <button
              onClick={handleAudioToggle}
              title={isPlaying ? 'Pause Ambient Soundscape' : 'Play Cinematic Piano & Celestial Sound'}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/60 hover:bg-[#5A102A]/80 text-[#E9D6AE] transition-all duration-300 text-xs font-cinzel tracking-wider group focus:outline-none"
            >
              {isPlaying ? (
                <>
                  <FiVolume2 className="w-3.5 h-3.5 text-[#E9D6AE] animate-pulse" />
                  <span className="hidden sm:inline text-[10px]">SOUND ON</span>
                </>
              ) : (
                <>
                  <FiVolumeX className="w-3.5 h-3.5 text-[#D7B77B]/70" />
                  <span className="hidden sm:inline text-[10px] text-[#F4EEE5]/60 group-hover:text-[#F4EEE5]">
                    PLAY SOUND
                  </span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#E9D6AE] hover:text-[#FFFDF9] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 mt-2">
          <div className="glass-panel rounded-2xl p-4 border border-[#D7B77B]/30 bg-[#250710]/95 flex flex-col space-y-2 backdrop-blur-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl font-cinzel text-xs tracking-[0.2em] transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#D7B77B] text-[#250710] font-bold'
                    : 'text-[#F4EEE5] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
