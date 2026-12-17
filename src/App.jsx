import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ThemeRope from './components/ThemeRope';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsVault from './components/CertificationsVault';
import AccomplishmentsSection from './components/AccomplishmentsSection';
import ContactCtaSection from './components/ContactCtaSection';
import { AnimatePresence } from 'framer-motion';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      {/* Animated Initial Stack Boot Preloader */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Hanging Cord Pull Switch at extreme top-right corner (Z-[90]) */}
      <ThemeRope />

      {/* Main Portfolio Layout responsive to theme state */}
      <PortfolioContent />
    </ThemeProvider>
  );
}

function PortfolioContent() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#d4ff00] selection:text-black ${
        isDark ? 'bg-[#000000] text-white' : 'bg-[#ffffff] text-black'
      }`}
    >
      {/* Navigation */}
      <Navbar />

      {/* Content Flow with Tightened Spacing */}
      <main>
        {/* Hero */}
        <HeroSection />

        {/* About Editorial */}
        <AboutSection />

        {/* Skills 6-Card Range (Backend Highlighted in Neon Lime) */}
        <SkillsSection />

        {/* Compact Projects Showcase */}
        <ProjectsSection />

        {/* Wall of Certifications & Verification Vault */}
        <CertificationsVault />

        {/* Accomplishments with Glowing ✦ Stars */}
        <AccomplishmentsSection />

        {/* Let's Work Together & Footer */}
        <ContactCtaSection />
      </main>
    </div>
  );
}
