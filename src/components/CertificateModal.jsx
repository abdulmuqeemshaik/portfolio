import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, CheckCircle2, ShieldCheck, Download, ExternalLink, Calendar, Hash } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function CertificateModal({ certificate, isOpen, onClose }) {
  const { isDark } = useTheme();
  if (!isOpen || !certificate) return null;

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

        {/* Certificate Inspection Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className={`relative w-full max-w-2xl rounded-3xl shadow-2xl p-6 sm:p-8 z-10 my-8 overflow-hidden border transition-all ${
            isDark
              ? 'bg-[#000000] border-[#242424] text-white shadow-[0_20px_60px_rgba(0,0,0,0.9)]'
              : 'bg-white border-slate-200 text-black shadow-2xl'
          }`}
        >
          {/* Top Neon Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#d4ff00]" />

          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-5 right-5 p-2 rounded-full border transition-colors ${
              isDark
                ? 'bg-[#121212] border-[#262626] text-slate-400 hover:text-white hover:bg-[#1f1f1f]'
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-black'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Certificate Header Banner */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#d4ff00] text-black font-black flex items-center justify-center shadow-[0_0_15px_rgba(212,255,0,0.4)]">
              <Award className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                OFFICIAL VERIFIED ACCREDITATION
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                {certificate.title}
              </h2>
            </div>
          </div>

          {/* Certificate Credential Body Card */}
          <div className={`p-5 rounded-2xl border mb-6 relative overflow-hidden ${
            isDark ? 'bg-[#0a0a0a] border-[#222222]' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono mb-4 pb-4 border-b border-dashed border-slate-700/30">
              <div>
                <span className="opacity-60 block text-[10px] uppercase">Awarded To</span>
                <span className="text-sm font-black text-[#d4ff00]">Shaik Abdul Muqeem</span>
              </div>
              <div>
                <span className="opacity-60 block text-[10px] uppercase">Issuing Academy</span>
                <span className="font-extrabold">{certificate.issuer}</span>
              </div>
              <div>
                <span className="opacity-60 block text-[10px] uppercase">Credential Hash / ID</span>
                <span className="font-bold flex items-center gap-1">
                  <Hash className="w-3 h-3 text-[#d4ff00]" />
                  {certificate.credentialId}
                </span>
              </div>
              <div>
                <span className="opacity-60 block text-[10px] uppercase">Status & Year</span>
                <span className="font-bold text-emerald-400">● {certificate.status} ({certificate.issueDate})</span>
              </div>
            </div>

            <p className={`text-xs leading-relaxed mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {certificate.description}
            </p>

            {/* Validated Skills */}
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider opacity-60 block mb-2 font-bold">
                Validated Technical Competencies:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {certificate.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                      isDark
                        ? 'bg-[#141414] border-[#262626] text-slate-200'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'border-[#1f1f1f]' : 'border-slate-200'
          }`}>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  alert("Certificate PDF placeholder. Replace link with your actual certificate file in portfolioData.js!");
                }}
                className="btn-neon px-5 py-2.5 text-xs font-black flex items-center gap-1.5 active:scale-95"
              >
                <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Download Official Certificate</span>
              </button>

              <button
                onClick={onClose}
                className={`px-5 py-2.5 rounded-full text-xs font-bold border transition-colors ${
                  isDark
                    ? 'bg-[#121212] border-[#262626] text-white hover:bg-[#1a1a1a]'
                    : 'bg-slate-100 border-slate-200 text-black hover:bg-slate-200'
                }`}
              >
                Close Vault
              </button>
            </div>

            <span className="text-[10px] font-mono opacity-50">
              Verified by Authority
            </span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
