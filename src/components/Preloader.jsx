import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, Code2 } from 'lucide-react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('BOOTING ENVIRONMENT...');

  useEffect(() => {
    const steps = [
      { at: 20, text: 'CONFIGURING PYTHON & DJANGO...' },
      { at: 45, text: 'MOUNTING REACT INTERFACES...' },
      { at: 70, text: 'CONNECTING SQL & SCHEMAS...' },
      { at: 90, text: 'RUNNING SDLC QA VALIDATION...' },
      { at: 100, text: 'ENVIRONMENT VERIFIED 100%' },
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        const current = next > 100 ? 100 : next;
        const matched = steps.find(s => current <= s.at);
        if (matched) setLoadingText(matched.text);
        return current;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#000000] flex flex-col items-center justify-center p-6 text-white select-none"
    >
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Monogram Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative mb-8"
        >
          <div className="w-20 h-20 rounded-3xl bg-[#000000] border-2 border-[#d4ff00] shadow-[0_0_35px_rgba(212,255,0,0.4)] flex items-center justify-center">
            <span className="font-black text-2xl tracking-tighter text-[#d4ff00]">
              SAM
            </span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#d4ff00] text-black flex items-center justify-center font-bold text-xs shadow-md">
            ✓
          </div>
        </motion.div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase mb-2">
          SHAIK ABDUL MUQEEM
        </h2>
        <p className="text-xs font-mono text-[#d4ff00] tracking-widest uppercase mb-8">
          Full Stack Developer & QA Engineer
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-[#171717] rounded-full h-2.5 p-0.5 border border-[#262626] shadow-inner mb-4 overflow-hidden">
          <motion.div
            className="h-full bg-[#d4ff00] rounded-full shadow-[0_0_15px_#d4ff00]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Progress Metrics & Status */}
        <div className="w-full flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#d4ff00] animate-ping" />
            {loadingText}
          </span>
          <span className="font-extrabold text-[#d4ff00]">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
