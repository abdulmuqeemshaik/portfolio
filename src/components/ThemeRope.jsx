import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeRope() {
  const { toggleTheme, isDark } = useTheme();
  const controls = useAnimation();

  const handlePull = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    // 1. Immediately toggle the theme state (instant zero-delay reaction!)
    toggleTheme();

    // 2. Play tactile audio click (safe non-blocking audio)
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        const audioCtx = new AudioContextClass();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(isDark ? 400 : 750, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.06);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.07);
      }
    } catch (_) {
      // Audio fallback safe
    }

    // 3. Play physical straight pull & snap recoil animation
    controls.start({
      y: [0, 26, -4, 2, 0],
      transition: {
        duration: 0.45,
        ease: "easeOut"
      }
    });
  };

  return (
    /* Positioned at the very top right corner, above all other elements */
    <div className="fixed top-0 right-1 sm:right-3 z-[90] flex flex-col items-center select-none pointer-events-auto">
      {/* Ceiling Mount Bracket */}
      <div className="w-6 h-2 rounded-b-md bg-neutral-800 dark:bg-neutral-700 border-x border-b border-neutral-600 shadow-md flex items-center justify-center pointer-events-none">
        <div className="w-1.5 h-0.5 rounded-full bg-[#d4ff00]" />
      </div>

      {/* Hanging Cord & Pull Knob: wrapped in a generous clickable hitbox */}
      <motion.button
        type="button"
        animate={controls}
        whileHover={{ y: 3 }}
        whileTap={{ y: 15 }}
        onClick={handlePull}
        className="flex flex-col items-center cursor-pointer group px-3 py-1 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 active:outline-none"
        aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        title={isDark ? "Click cord to switch to Light Mode" : "Click cord to switch to Dark Mode"}
      >
        {/* The Rope String (83px height) */}
        <svg width="6" height="83" className="overflow-visible pointer-events-none">
          <line
            x1="3"
            y1="0"
            x2="3"
            y2="83"
            stroke={isDark ? "#d4ff00" : "#000000"}
            strokeWidth="2.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
            className="transition-colors duration-300"
          />
        </svg>

        {/* Cord Connector Bead */}
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-700 dark:bg-neutral-600 border border-neutral-500 mb-0.5 pointer-events-none" />

        {/* Glowing Pull Knob / Lamp Bulb */}
        <div className="relative flex items-center justify-center pointer-events-none">
          {/* Ambient Glow */}
          <div
            className={`absolute -inset-2 rounded-full transition-all duration-300 ${
              isDark
                ? 'bg-[#d4ff00]/30 blur-md group-hover:bg-[#d4ff00]/60'
                : 'bg-amber-400/30 blur-md group-hover:bg-amber-400/50'
            }`}
          />

          {/* Knob Sphere */}
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 border-2 ${
              isDark
                ? 'bg-[#000000] border-[#d4ff00] text-[#d4ff00] shadow-[0_0_15px_rgba(212,255,0,0.4)] group-hover:scale-105'
                : 'bg-[#ffffff] border-[#000000] text-[#000000] shadow-[0_4px_12px_rgba(0,0,0,0.2)] group-hover:scale-105'
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 stroke-[2.5]" />
            ) : (
              <Moon className="w-4 h-4 stroke-[2.5]" />
            )}
          </div>
        </div>

        {/* Subtle Hint Tag */}
        <div className={`mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase whitespace-nowrap opacity-75 group-hover:opacity-100 transition-opacity border shadow-md pointer-events-none ${
          isDark
            ? 'bg-black text-[#d4ff00] border-[#d4ff00]/40'
            : 'bg-white text-black border-black/30'
        }`}>
          {isDark ? 'Light' : 'Dark'}
        </div>
      </motion.button>
    </div>
  );
}
