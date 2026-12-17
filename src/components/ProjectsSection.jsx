import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const { categories, projects } = portfolioData;
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section
      id="projects"
      className={`py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Compact Section Heading */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
            HERE'S A GLIMPSE OF SOME EXCITING <span className="inline-block">👨‍💻</span> PROJECTS I'VE DONE
          </h2>
          <p
            className={`text-xs sm:text-sm mt-1.5 max-w-lg mx-auto font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Modular full-stack & QA project templates ready for your custom links.
          </p>
        </div>

        {/* Compact Category Filter Tabs */}
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#d4ff00] text-black shadow-[0_0_12px_rgba(212,255,0,0.4)] scale-105'
                    : isDark
                      ? 'bg-[#0e0e0e] text-slate-300 hover:text-white border border-[#222222]'
                      : 'bg-slate-100 text-slate-700 hover:text-black border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Compact 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group ${
                  isDark
                    ? 'bg-[#0a0a0a] border-[#1f1f1f] shadow-lg hover:border-[#d4ff00]/40 hover:-translate-y-1'
                    : 'bg-white border-slate-200 shadow-md hover:border-black hover:-translate-y-1'
                }`}
              >
                <div>
                  {/* Compact Mockup Header */}
                  <div className={`p-3 border-b ${project.previewBg} h-[100px] flex flex-col justify-between relative overflow-hidden ${
                    isDark ? 'border-[#1f1f1f]' : 'border-slate-200'
                  }`}>
                    {/* Browser Dots */}
                    <div className="flex items-center justify-between pb-1 border-b border-white/10">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-white/70 uppercase">
                        {project.stackType}
                      </span>
                    </div>

                    {/* Central Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-[#d4ff00] text-black flex items-center justify-center font-bold shadow-[0_0_8px_rgba(212,255,0,0.4)]">
                          <Code2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="text-white font-extrabold text-xs tracking-tight line-clamp-1">
                          {project.title}
                        </span>
                      </div>
                    </div>

                    {/* Status footer inside banner */}
                    <div className="flex items-center justify-between text-[9px] font-mono text-white/75">
                      <span>Architecture Spec</span>
                      <span className="text-[#d4ff00] font-bold">● Live Spec</span>
                    </div>
                  </div>

                  {/* Compact Text Content */}
                  <div className="p-3.5 sm:p-4">
                    <h3 className={`text-sm sm:text-base font-black mb-1 tracking-tight line-clamp-1 ${
                      isDark ? 'text-white' : 'text-black'
                    }`}>
                      {project.title}
                    </h3>
                    <p className={`text-xs leading-relaxed mb-2.5 line-clamp-2 font-medium ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {project.shortDescription}
                    </p>

                    {/* Compact Tag Badges */}
                    <div className="flex flex-wrap gap-1 mb-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                            isDark
                              ? 'bg-[#121212] border-[#242424] text-slate-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 text-[9px] font-mono opacity-60">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compact Bottom Action Footer */}
                <div className={`px-3.5 pb-3 pt-2 flex items-center justify-between border-t ${
                  isDark ? 'border-[#171717]' : 'border-slate-100'
                }`}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-black group-hover:underline"
                  >
                    <span>View Project</span>
                    <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center group-hover:bg-[#d4ff00] group-hover:text-black group-hover:border-[#d4ff00] transition-colors">
                      <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub Repo"
                        className={`p-1.5 rounded-full border transition-colors ${
                          isDark
                            ? 'border-[#262626] text-slate-300 hover:text-black hover:bg-[#d4ff00] hover:border-[#d4ff00]'
                            : 'border-slate-200 text-slate-700 hover:text-black hover:bg-slate-100'
                        }`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Centered Button: See All Projects */}
        <div className="mt-6 text-center">
          <a
            href="#contact"
            className="btn-neon inline-flex items-center gap-2 px-6 py-2.5 text-xs font-extrabold active:scale-95"
          >
            <span>See All Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>
        </div>

      </div>

      {/* Project Modal Deep Dive */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
