import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  ShieldCheck, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  Terminal, 
  Server, 
  Database, 
  Code2, 
  CheckCircle2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import CertificateModal from './CertificateModal';
import confetti from 'canvas-confetti';

export default function CertificationsVault() {
  const { certifications } = portfolioData;
  const { isDark } = useTheme();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const categories = [
    { id: 'all', label: 'All Certifications' },
    { id: 'fullstack', label: 'Full Stack & Web' },
    { id: 'backend', label: 'Python & Django' },
    { id: 'testing', label: 'QA & Manual Testing' },
    { id: 'sql', label: 'SQL & Database' },
  ];

  const filteredCerts = activeCategory === 'all'
    ? certifications
    : certifications.filter(c => c.category === activeCategory);

  const handleCopyId = (credentialId) => {
    navigator.clipboard.writeText(credentialId);
    setCopiedId(credentialId);
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'backend':
        return Server;
      case 'sql':
        return Database;
      case 'testing':
        return ShieldCheck;
      case 'frontend':
        return Code2;
      default:
        return Award;
    }
  };

  return (
    <section
      id="certifications"
      className={`py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading matching the compact style */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#d4ff00]/15 text-[#d4ff00] border border-[#d4ff00]/30 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AUTHENTICATED ACCREDITATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-tight">
            WALL OF CERTIFICATIONS <span className="inline-block">📜</span> & VERIFICATION VAULT
          </h2>
          <p
            className={`text-xs sm:text-sm mt-1.5 max-w-xl mx-auto font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Engineering-grade proof of competencies across Full Stack software development, relational databases, and QA testing standards.
          </p>
        </div>

        {/* Category Filters */}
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

        {/* The Verification Ledger Matrix */}
        <div className={`rounded-3xl border overflow-hidden shadow-2xl transition-all ${
          isDark
            ? 'bg-[#0a0a0a] border-[#1f1f1f]'
            : 'bg-white border-slate-200'
        }`}>
          {/* Table Header Row (Desktop) */}
          <div className={`hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 text-[11px] font-mono font-bold uppercase tracking-wider border-b ${
            isDark ? 'bg-[#000000] border-[#1f1f1f] text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <div className="col-span-5">Certification & Authority</div>
            <div className="col-span-3">Validated Skills</div>
            <div className="col-span-2">Verification Status</div>
            <div className="col-span-2 text-right">Credential Action</div>
          </div>

          {/* Certificate Entries */}
          <div className="divide-y divide-slate-800/20 dark:divide-[#171717]">
            <AnimatePresence>
              {filteredCerts.map((cert) => {
                const CategoryIcon = getCategoryIcon(cert.category);
                const isCopied = copiedId === cert.credentialId;

                return (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className={`p-4 sm:p-5 flex flex-col md:grid md:grid-cols-12 gap-3.5 md:gap-4 md:items-center hover:bg-slate-500/5 transition-colors group`}
                  >
                    {/* Col 1: Icon, Title & Issuer (Col span 5) */}
                    <div className="md:col-span-5 flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isDark
                          ? 'bg-[#121212] border border-[#242424] text-[#d4ff00] group-hover:scale-105 transition-transform'
                          : 'bg-slate-100 border border-slate-200 text-black'
                      }`}>
                        <CategoryIcon className="w-4 h-4 stroke-[2.2]" />
                      </div>

                      <div>
                        <h4 className={`text-sm font-black tracking-tight group-hover:text-[#d4ff00] transition-colors ${
                          isDark ? 'text-white' : 'text-black'
                        }`}>
                          {cert.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] font-medium opacity-70">
                          <span>{cert.issuer}</span>
                          <span>•</span>
                          <span className="font-mono text-[10px]">{cert.issueDate}</span>
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Validated Skills Pills (Col span 3) */}
                    <div className="md:col-span-3">
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${
                              isDark
                                ? 'bg-[#0f0f0f] border-[#222222] text-slate-300'
                                : 'bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="px-1 text-[9px] font-mono opacity-50 flex items-center">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Col 3: Status Badge & Credential ID (Col span 2) */}
                    <div className="md:col-span-2 flex flex-col gap-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>VERIFIED</span>
                      </div>
                      
                      {/* Copy Credential ID */}
                      <button
                        onClick={() => handleCopyId(cert.credentialId)}
                        className="inline-flex items-center gap-1 text-[10px] font-mono opacity-65 hover:opacity-100 hover:text-[#d4ff00] transition-colors w-fit"
                        title="Click to copy credential ID"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>ID: {cert.credentialId.slice(0, 11)}...</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Col 4: Action Button (Col span 2) */}
                    <div className="md:col-span-2 flex items-center md:justify-end gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-dashed border-slate-800/30">
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="btn-neon px-4 py-1.5 text-xs font-black flex items-center gap-1.5 active:scale-95 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5 stroke-[2.2]" />
                        <span>Inspect PDF</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Certificate Inspection Modal */}
      <CertificateModal
        certificate={selectedCert}
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
