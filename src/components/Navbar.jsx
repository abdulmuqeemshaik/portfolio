import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Milestones", href: "#accomplishments" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? 'bg-[#000000]/95 backdrop-blur-md border-b border-[#1a1a1a] py-3.5 shadow-2xl shadow-black/80'
            : 'bg-[#ffffff]/95 backdrop-blur-md border-b border-slate-200 py-3.5 shadow-lg shadow-black/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-2xl bg-[#d4ff00] text-black font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(212,255,0,0.4)] group-hover:scale-105 transition-transform">
              M
            </div>
            <span className={`font-black text-base tracking-tight ${isDark ? 'text-white' : 'text-black'}`}>
              MUQEEM<span className="text-[#d4ff00]">.</span>DEV
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-xs font-bold tracking-wide uppercase transition-colors ${
                  isDark
                    ? 'text-slate-300 hover:text-[#d4ff00]'
                    : 'text-slate-700 hover:text-black'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Let's Talk Button */}
          <div className="hidden sm:flex items-center gap-3 pr-8 sm:pr-12">
            <a
              href="#contact"
              className="btn-neon px-5 py-2.5 text-xs font-bold flex items-center gap-1.5 active:scale-95"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden pr-8">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-2xl border transition-colors ${
                isDark
                  ? 'bg-[#0f0f0f] border-[#262626] text-white hover:text-[#d4ff00]'
                  : 'bg-white border-slate-200 text-black'
              }`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden mt-3 p-4 rounded-3xl border shadow-2xl flex flex-col gap-2 ${
              isDark
                ? 'bg-[#0a0a0a] border-[#222222]'
                : 'bg-white border-slate-200'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-2xl text-sm font-bold transition-all ${
                  isDark
                    ? 'text-slate-200 hover:text-[#d4ff00] hover:bg-[#141414]'
                    : 'text-slate-800 hover:text-black hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-dashed border-slate-700/40">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-neon w-full py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
