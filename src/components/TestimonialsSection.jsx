import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function TestimonialsSection() {
  const { testimonials } = portfolioData;
  const { isDark } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className={`py-24 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-12">
          DON'T JUST TAKE MY <span className="inline-block">🙃</span> WORD FOR IT.
        </h2>

        {/* Quote Block with rounded-3xl and box shadow */}
        <div
          className={`relative p-8 sm:p-14 rounded-3xl border shadow-2xl max-w-3xl mx-auto mb-10 transition-all ${
            isDark
              ? 'bg-[#0a0a0a] border-[#1f1f1f]'
              : 'bg-white border-slate-200'
          }`}
        >
          <Quote className="w-12 h-12 text-[#d4ff00] fill-[#d4ff00] mx-auto mb-6 opacity-90 drop-shadow-[0_0_10px_rgba(212,255,0,0.5)]" />
          
          <p className="text-base sm:text-xl font-bold leading-relaxed italic mb-8">
            "{current.quote}"
          </p>

          <div className="flex flex-col items-center justify-center">
            <h4 className="text-sm font-black uppercase tracking-wider">
              {current.author}
            </h4>
            <span
              className={`text-xs font-mono font-semibold mt-1 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {current.role}
            </span>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
              isDark
                ? 'border-[#2b2b2b] text-white hover:bg-[#d4ff00] hover:text-black hover:border-[#d4ff00]'
                : 'border-slate-300 text-black hover:bg-black hover:text-white'
            }`}
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Avatar dots */}
          <div className="flex items-center -space-x-2">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black border-2 cursor-pointer transition-transform ${
                  idx === currentIndex
                    ? 'border-[#d4ff00] scale-110 z-10 ' + item.avatarBg
                    : 'border-white/20 opacity-60 ' + item.avatarBg
                }`}
              >
                {item.author[0]}
              </div>
            ))}
          </div>

          <button
            onClick={next}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
              isDark
                ? 'border-[#2b2b2b] text-white hover:bg-[#d4ff00] hover:text-black hover:border-[#d4ff00]'
                : 'border-slate-300 text-black hover:bg-black hover:text-white'
            }`}
            aria-label="Next Testimonial"
          >
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </section>
  );
}
