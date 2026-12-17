import React from 'react';
import { Calendar, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceTimeline() {
  const { milestones } = portfolioData;

  return (
    <section id="journey" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Experience & Education</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Learning Journey & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">Milestones</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          From academic foundations to intensive full-stack and testing specialization.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-8">
          {milestones.map((item, index) => (
            <div key={index} className="relative group">
              {/* Glowing Timeline Marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-sky-400 group-hover:border-emerald-400 group-hover:scale-125 transition-all duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400 mx-auto mt-[3px]" />
              </div>

              {/* Card Container */}
              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-xs sm:text-sm text-sky-400 font-medium">
                      {item.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-slate-950 border border-slate-800 text-slate-400 w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-950/70 border border-slate-800 text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
