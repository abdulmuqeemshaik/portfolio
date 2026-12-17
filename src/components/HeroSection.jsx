import React from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  Phone, 
  Github, 
  Linkedin, 
  Mail, 
  Server, 
  Code2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import profilePhoto from '../assets/pass.jpeg';

export default function HeroSection() {
  const { personal } = portfolioData;
  const { isDark } = useTheme();

  return (
    <section
      id="home"
      className={`relative pt-24 pb-12 sm:pt-28 sm:pb-14 px-4 sm:px-6 lg:px-8 transition-colors duration-300 overflow-hidden ${
        isDark ? 'bg-[#000000] text-white' : 'bg-[#ffffff] text-black'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Typography, Subtitle & Action Buttons (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center z-10"
          >
            {/* Status Pill Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold w-fit mb-4 shadow-sm ${
                isDark
                  ? 'bg-[#0f0f0f] border border-[#222222] text-slate-200'
                  : 'bg-slate-100 border border-slate-200 text-slate-800'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4ff00] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4ff00]" />
              </span>
              <span>Open for Full-Stack & QA Roles</span>
            </div>

            {/* Giant Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-black tracking-tight uppercase leading-[1.08] mb-4">
              CODING WITH <span className="inline-block">🔥</span> PASSION, CREATING WITH{' '}
              <span className="underline decoration-[#d4ff00] decoration-wavy decoration-2">
                PURPOSE
              </span>
            </h1>

            {/* Pitch / Bio */}
            <p
              className={`text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mb-6 font-medium ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Hi, I'm <strong className={isDark ? 'text-white font-bold' : 'text-black font-bold'}>{personal.name}</strong> — a Full Stack Web Developer & QA Engineer crafting resilient web apps with{' '}
              <span className="text-[#d4ff00] font-bold">Python, Django, React & SQL</span>, backed by disciplined{' '}
              <span className="text-[#d4ff00] font-bold">Manual Testing & SDLC</span> practices.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#contact"
                className="btn-neon px-7 py-3 text-xs sm:text-sm flex items-center gap-2 active:scale-95"
              >
                <Phone className="w-4 h-4 fill-black" />
                <span>Let's Talk</span>
              </a>

              <a
                href={personal.resumeUrl}
                download
                className="btn-outline px-7 py-3 text-xs sm:text-sm flex items-center gap-2 active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Follow Me Social Bar */}
            <div
              className={`flex items-center gap-3.5 pt-4 border-t ${
                isDark ? 'border-[#1a1a1a]' : 'border-slate-200'
              }`}
            >
              <span className="text-xs font-mono uppercase tracking-wider font-semibold opacity-70">
                Follow me:
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: Github, href: personal.github, label: "GitHub" },
                  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
                  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" }
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                      isDark
                        ? 'border-[#262626] bg-[#0c0c0c] text-white hover:text-black hover:bg-[#d4ff00] hover:border-[#d4ff00] hover:shadow-[0_0_12px_rgba(212,255,0,0.5)]'
                        : 'border-slate-300 bg-white text-black hover:text-black hover:bg-[#d4ff00] hover:border-[#d4ff00] shadow-sm'
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Portrait with Angled Card Backdrop (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-[280px] sm:w-[340px] h-[340px] sm:h-[400px]">
              
              {/* Angled Purple Backdrop Card */}
              <div className="absolute top-6 right-0 sm:right-3 w-[240px] sm:w-[290px] h-[280px] sm:h-[340px] bg-gradient-to-tr from-[#6366f1] via-[#7c3aed] to-[#8b5cf6] rounded-3xl -rotate-6 shadow-2xl transition-transform hover:rotate-0 duration-500" />

              {/* Developer Real Photo Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden flex flex-col justify-end items-center z-10">
                <div className="w-[220px] sm:w-[260px] h-[280px] sm:h-[340px] relative flex flex-col items-center justify-end">
                  <img
                    src={profilePhoto}
                    alt={personal.name}
                    className="w-full h-full object-cover object-top rounded-2xl drop-shadow-2xl transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Floating Badge 1: Python & Django */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`absolute top-6 -left-3 sm:-left-5 px-3.5 py-2 rounded-2xl border shadow-xl flex items-center gap-2 z-20 backdrop-blur-md ${
                    isDark
                      ? 'bg-[#000000]/95 border-[#2b2b2b]'
                      : 'bg-white/95 border-slate-200'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-[#d4ff00] flex items-center justify-center text-black font-bold shadow-[0_0_10px_rgba(212,255,0,0.4)]">
                    <Server className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-[9px] uppercase font-mono opacity-60">Architecture</div>
                    <div className={`text-xs font-black ${isDark ? 'text-white' : 'text-black'}`}>Python + Django</div>
                  </div>
                </motion.div>

                {/* Floating Badge 2: React & Testing */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`absolute bottom-8 -right-2 sm:-right-3 px-3.5 py-2 rounded-2xl border shadow-xl flex items-center gap-2 z-20 backdrop-blur-md ${
                    isDark
                      ? 'bg-[#000000]/95 border-[#2b2b2b]'
                      : 'bg-white/95 border-slate-200'
                  }`}
                >
                  <div className="w-7 h-7 rounded-lg bg-[#6366f1] flex items-center justify-center text-white font-bold shadow-[0_0_10px_rgba(99,102,241,0.4)]">
                    <Code2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-[9px] uppercase font-mono opacity-60">Frontend & QA</div>
                    <div className={`text-xs font-black ${isDark ? 'text-white' : 'text-black'}`}>React & Manual QA</div>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
