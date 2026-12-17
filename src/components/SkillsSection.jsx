import React from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  ShieldCheck, 
  GitBranch, 
  FileSpreadsheet 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function SkillsSection() {
  const { specializedSkills } = portfolioData;
  const { isDark } = useTheme();

  const iconMap = {
    Code2: Code2,
    Server: Server,
    Database: Database,
    ShieldCheck: ShieldCheck,
    GitBranch: GitBranch,
    FileSpreadsheet: FileSpreadsheet,
  };

  return (
    <section
      id="skills"
      className={`py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading with compact bottom margin */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight">
            I SPECIALIZE IN A RANGE OF <span className="inline-block">💪</span> SKILLS
          </h2>
          <p
            className={`text-xs sm:text-sm mt-1.5 max-w-xl mx-auto font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Full-stack engineering verified with end-to-end software quality assurance.
          </p>
        </div>

        {/* 6-Card Grid (3x2) with sleek, compact padding */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5 sm:gap-5">
          {specializedSkills.map((skill) => {
            const Icon = iconMap[skill.icon] || Code2;
            const isHighlighted = skill.isHighlighted;

            return (
              <div
                key={skill.id}
                className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-[#d4ff00] text-black shadow-[0_0_25px_rgba(212,255,0,0.35)] border-2 border-black scale-[1.01]'
                    : isDark
                      ? 'bg-[#0a0a0a] border border-[#1f1f1f] text-white shadow-lg hover:border-[#d4ff00]/40 hover:-translate-y-1'
                      : 'bg-white border border-slate-200 text-black shadow-md hover:border-black hover:-translate-y-1'
                }`}
              >
                <div>
                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${
                      isHighlighted
                        ? 'bg-black text-[#d4ff00]'
                        : isDark
                          ? 'bg-[#141414] border border-[#262626] text-white'
                          : 'bg-slate-100 border border-slate-200 text-black'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-black tracking-tight mb-1.5">
                    {skill.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-xs leading-relaxed ${
                      isHighlighted
                        ? 'text-black/85 font-medium'
                        : isDark
                          ? 'text-slate-400'
                          : 'text-slate-600'
                    }`}
                  >
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Card Footer */}
                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-[10px] font-mono ${
                    isHighlighted
                      ? 'border-black/20 text-black font-extrabold'
                      : isDark
                        ? 'border-[#1a1a1a] text-slate-500'
                        : 'border-slate-100 text-slate-500'
                  }`}
                >
                  <span>Verified Skill</span>
                  <span className={isHighlighted ? 'text-black font-bold' : 'text-[#d4ff00]'}>
                    ● Production Ready
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
