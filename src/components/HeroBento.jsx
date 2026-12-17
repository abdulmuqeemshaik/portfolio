import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  Code2, 
  Database, 
  ShieldCheck, 
  Layers, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles,
  ExternalLink,
  Flame
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { portfolioData } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export default function HeroBento() {
  const [copied, setCopied] = useState(false);
  const { personal, currentFocus } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const techBadges = [
    { name: "Python", color: "from-blue-500/20 to-yellow-500/20 border-blue-500/30 text-blue-300" },
    { name: "Django", color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-300" },
    { name: "React.js", color: "from-cyan-500/20 to-sky-500/20 border-cyan-500/30 text-cyan-300" },
    { name: "SQL", color: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-300" },
    { name: "Manual Testing", color: "from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-300" },
    { name: "SDLC / STLC", color: "from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-300" },
    { name: "JavaScript", color: "from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-300" },
    { name: "HTML & CSS", color: "from-orange-500/20 to-red-500/20 border-orange-500/30 text-orange-300" },
    { name: "Git / GitHub", color: "from-slate-500/20 to-gray-500/20 border-slate-500/30 text-slate-300" },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient lighting */}
      <div className="glow-orb-primary top-10 left-10 -z-10" />
      <div className="glow-orb-secondary top-40 right-10 -z-10" />

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-min">
        
        {/* CARD 1: Large Profile & Statement (Col span 1 to 2 in MD, Col span 1 to 3 in LG) */}
        <SpotlightCard
          className="md:col-span-2 lg:col-span-3 p-7 sm:p-9 flex flex-col justify-between min-h-[380px]"
          spotlightColor="rgba(56, 189, 248, 0.18)"
        >
          <div>
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personal.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-emerald-300">
                {personal.name}
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-slate-300 mb-4 flex items-center gap-2">
              <span className="text-sky-400">⚡</span>
              {personal.role}
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
              {personal.shortBio}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-gradient-to-r from-sky-400 to-indigo-300 hover:from-sky-300 hover:to-indigo-200 transition-all shadow-md shadow-sky-500/20 active:scale-95"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-200 bg-slate-800/70 hover:bg-slate-800 border border-slate-700/80 transition-all active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href="#skills"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
            >
              <span>View Skills Matrix</span>
              <span className="text-slate-500">→</span>
            </a>
          </div>
        </SpotlightCard>

        {/* CARD 2: Tech Orbit / Key Stacks (Col span 1) */}
        <SpotlightCard
          className="p-6 flex flex-col justify-between"
          spotlightColor="rgba(129, 140, 248, 0.2)"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-indigo-400" />
                Core Stack
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Verified Skills</span>
            </div>
            
            <p className="text-xs text-slate-400 mb-4">
              End-to-end expertise spanning Frontend, Backend, Databases, and QA cycles.
            </p>

            {/* Stack Tags Cluster */}
            <div className="flex flex-wrap gap-2">
              {techBadges.map((badge, idx) => (
                <motion.span
                  key={badge.name}
                  whileHover={{ scale: 1.05 }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border bg-gradient-to-r ${badge.color} cursor-default transition-all`}
                >
                  {badge.name}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Specialization:</span>
            <span className="text-slate-300 font-semibold">Python + React + QA</span>
          </div>
        </SpotlightCard>

        {/* CARD 3: Current Focus & Learning (Col span 1 or 2) */}
        <SpotlightCard
          className="md:col-span-1 lg:col-span-2 p-6 flex flex-col justify-between"
          spotlightColor="rgba(52, 211, 153, 0.18)"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Flame className="w-4 h-4 animate-bounce" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                {currentFocus.status}
              </span>
            </div>

            <h3 className="text-base font-bold text-white mb-2">
              {currentFocus.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {currentFocus.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2 text-xs text-sky-400 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentFocus.tag}</span>
          </div>
        </SpotlightCard>

        {/* CARD 4: Impact Numbers / Fast Facts (Col span 1) */}
        <SpotlightCard
          className="p-6 flex flex-col justify-between"
          spotlightColor="rgba(251, 191, 36, 0.15)"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-4">
              <Layers className="w-4 h-4 text-amber-400" />
              Impact Metrics
            </span>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-300">
                  {personal.projectsCount}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Project Modules</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  {personal.technologiesMastered}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Core Tech Stacks</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
                  50+
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Test Cases Run</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">
                  100%
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Code Quality Dedication</div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 text-center font-mono">
            Full-Cycle Development & Validation
          </div>
        </SpotlightCard>

        {/* CARD 5: Social Channels & Direct Ping (Col span 1) */}
        <SpotlightCard
          className="p-6 flex flex-col justify-between"
          spotlightColor="rgba(56, 189, 248, 0.2)"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
              <Mail className="w-4 h-4 text-sky-400" />
              Connect Directly
            </span>
            <p className="text-xs text-slate-400 mb-4">
              Feel free to reach out for collaboration, project opportunities, or inquiries.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-slate-400 group-hover:text-white" />
                  <span>GitHub Profile</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors" />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span>LinkedIn Network</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors" />
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              {personal.location}
            </span>
            <a href="#contact" className="text-sky-400 font-semibold hover:underline">
              Send Msg →
            </a>
          </div>
        </SpotlightCard>

      </div>
    </section>
  );
}
