import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Terminal, 
  Database, 
  ShieldCheck, 
  Wrench, 
  Sparkles,
  CheckCircle2,
  FileSpreadsheet,
  Cpu
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { portfolioData } from '../data/portfolioData';

export default function SkillsMatrix() {
  const { skills } = portfolioData;

  const skillGroups = [
    {
      title: "Backend & Python Engineering",
      icon: Terminal,
      color: "text-emerald-400",
      borderColor: "rgba(52, 211, 153, 0.3)",
      spotlight: "rgba(52, 211, 153, 0.12)",
      description: "Server-side logic, web frameworks, and RESTful architectures.",
      items: skills.backend,
    },
    {
      title: "Frontend & UI Development",
      icon: Code2,
      color: "text-sky-400",
      borderColor: "rgba(56, 189, 248, 0.3)",
      spotlight: "rgba(56, 189, 248, 0.12)",
      description: "Interactive client applications, responsive design, and modern CSS.",
      items: skills.frontend,
    },
    {
      title: "Quality Assurance & SDLC",
      icon: ShieldCheck,
      color: "text-purple-400",
      borderColor: "rgba(168, 85, 247, 0.3)",
      spotlight: "rgba(168, 85, 247, 0.12)",
      description: "Rigorous test scenario planning, bug tracking, and validation cycles.",
      items: skills.qaAndTesting,
    },
    {
      title: "Database Management & SQL",
      icon: Database,
      color: "text-amber-400",
      borderColor: "rgba(251, 191, 36, 0.3)",
      spotlight: "rgba(251, 191, 36, 0.12)",
      description: "Relational data modeling, complex queries, and normalization.",
      items: skills.database,
    },
    {
      title: "Tools, Version Control & Workflow",
      icon: Wrench,
      color: "text-indigo-400",
      borderColor: "rgba(129, 140, 248, 0.3)",
      spotlight: "rgba(129, 140, 248, 0.12)",
      description: "Code collaboration, documentation, and office productivity tools.",
      items: skills.toolsAndWorkflow,
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="glow-orb-secondary -bottom-10 left-10 -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>Technical Competencies</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">Skills Matrix</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          A balanced skill set across full-stack engineering and software quality assurance.
        </p>
      </div>

      {/* Skills Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => {
          const Icon = group.icon;
          return (
            <SpotlightCard
              key={group.title}
              spotlightColor={group.spotlight}
              borderColor={group.borderColor}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`p-2 rounded-xl bg-slate-950/80 border border-slate-800 ${group.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {group.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mb-5">
                  {group.description}
                </p>

                {/* Skill List items */}
                <div className="space-y-2">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-950/50 border border-slate-800/60 hover:border-slate-700/80 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-xs font-medium text-slate-200">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Domain Focus</span>
                <span className="text-slate-300">Ready for Production</span>
              </div>
            </SpotlightCard>
          );
        })}

        {/* QA Workflow Highlight Card */}
        <SpotlightCard
          spotlightColor="rgba(244, 63, 94, 0.15)"
          borderColor="rgba(244, 63, 94, 0.3)"
          className="p-6 flex flex-col justify-between md:col-span-2 lg:col-span-1"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-rose-400">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">
                QA & SDLC Methodology
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              My testing philosophy guarantees zero defect leakages into production.
            </p>

            <div className="space-y-2">
              {[
                { phase: "Requirements Review", desc: "FRS/SRS analysis & Traceability" },
                { phase: "Test Scenario Planning", desc: "Equivalence & Boundary values" },
                { phase: "Defect Logging", desc: "Reproduction steps, severity & logs" },
                { phase: "Sign-Off Reporting", desc: "Test execution summary & metrics" }
              ].map((step, index) => (
                <div key={index} className="p-2 rounded-xl bg-slate-950/50 border border-slate-800/60 flex items-center justify-between">
                  <span className="text-xs font-medium text-rose-300 font-mono">
                    0{index + 1}. {step.phase}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {step.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 font-mono text-center">
            Standard: STLC Best Practices
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
