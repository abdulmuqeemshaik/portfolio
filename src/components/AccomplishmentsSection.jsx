import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function AccomplishmentsSection() {
  const { accomplishments } = portfolioData;
  const { isDark } = useTheme();

  return (
    <section
      id="accomplishments"
      className={`py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-7">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
            I TAKE <span className="inline-block">🏆</span> PRIDE IN MY ACCOMPLISHMENTS
          </h2>
          <p
            className={`text-xs sm:text-sm mt-1.5 max-w-lg mx-auto font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Engineering milestones demonstrating technical rigor, full-stack architecture, and quality assurance.
          </p>
        </div>

        {/* 3 Accomplishment Rows with ✦ Star Icons */}
        <div className="space-y-3.5">
          {accomplishments.map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 p-5 sm:p-6 rounded-2xl border transition-all duration-300 group ${
                isDark
                  ? 'bg-[#0a0a0a] border-[#1f1f1f] shadow-md hover:border-[#d4ff00]/40'
                  : 'bg-white border-slate-200 shadow-sm hover:border-black'
              }`}
            >
              {/* Glowing ✦ Star / Cross Icon */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-lg font-black transition-transform group-hover:scale-105 ${
                  isDark
                    ? 'bg-[#000000] border border-[#2b2b2b] text-[#d4ff00] shadow-[0_0_10px_rgba(212,255,0,0.25)]'
                    : 'bg-black text-[#d4ff00] shadow-sm'
                }`}
              >
                ✦
              </div>

              <div>
                <h3 className={`text-base sm:text-lg font-black mb-1 transition-colors ${
                  isDark ? 'text-white group-hover:text-[#d4ff00]' : 'text-black'
                }`}>
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-medium ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
