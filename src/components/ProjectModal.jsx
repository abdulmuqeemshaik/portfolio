import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Code } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ProjectModal({ project, isOpen, onClose }) {
  const { isDark } = useTheme();
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window with rich radius and shadow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className={`relative w-full max-w-2xl rounded-3xl shadow-2xl p-7 sm:p-9 z-10 my-8 overflow-hidden border transition-all ${
            isDark
              ? 'bg-[#000000] border-[#222222] text-white shadow-[0_20px_60px_rgba(0,0,0,0.9)]'
              : 'bg-white border-slate-200 text-black shadow-2xl'
          }`}
        >
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#d4ff00]" />

          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-6 right-6 p-2 rounded-full border transition-colors ${
              isDark
                ? 'bg-[#121212] border-[#262626] text-slate-400 hover:text-white hover:bg-[#1f1f1f]'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-black'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Stack Type & Title */}
          <div className="mb-5 mt-2">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-black bg-[#d4ff00] text-black shadow-sm mb-2.5">
              {project.stackType}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {project.title}
            </h2>
          </div>

          {/* Description */}
          <p className={`text-sm leading-relaxed mb-6 font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            {project.shortDescription}
          </p>

          {/* Architecture Highlights */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider opacity-70 mb-3 flex items-center gap-1.5 font-bold">
              <Layers className="w-4 h-4 text-[#d4ff00]" />
              Implementation & Architecture Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights?.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#d4ff00] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span className={isDark ? 'text-slate-200' : 'text-slate-800'}>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-wider opacity-70 mb-2.5 flex items-center gap-1.5 font-bold">
              <Code className="w-4 h-4 text-[#6366f1]" />
              Technologies Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                    isDark
                      ? 'bg-[#0f0f0f] border-[#262626] text-slate-300'
                      : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className={`pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'border-[#1f1f1f]' : 'border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-neon px-6 py-2.5 text-xs font-black flex items-center gap-1.5 active:scale-95"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-6 py-2.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-colors ${
                    isDark
                      ? 'bg-[#141414] border-[#2b2b2b] text-white hover:bg-[#222222]'
                      : 'bg-slate-100 border-slate-200 text-black hover:bg-slate-200'
                  }`}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <span className="text-[11px] font-mono opacity-50">
              Configured in portfolioData.js
            </span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
