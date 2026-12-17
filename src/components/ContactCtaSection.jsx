import React, { useState } from 'react';
import { 
  Send, 
  Copy, 
  Check, 
  Mail, 
  Github, 
  Linkedin, 
  ArrowUpRight 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import confetti from 'canvas-confetti';

export default function ContactCtaSection() {
  const { personal } = portfolioData;
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full Stack & QA Collaboration',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 65,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 85,
      origin: { y: 0.7 }
    });
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
      setFormData({
        name: '',
        email: '',
        subject: 'Full Stack & QA Collaboration',
        message: ''
      });
    }, 3500);
  };

  return (
    <section
      id="contact"
      className={`pt-12 pb-8 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#000000] text-white border-[#1c1c1c]'
          : 'bg-[#ffffff] text-black border-slate-200'
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Compact Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-4">
          LET'S WORK <span className="inline-block">🚀</span> TOGETHER
        </h2>

        <p
          className={`text-xs sm:text-sm max-w-lg mx-auto mb-6 font-medium ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          Have an open role, project inquiry, or full-stack/QA contract? Tap below to connect directly!
        </p>

        {/* Big Neon Lime Circular Button with rich shadow and hover scale */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#d4ff00] text-black flex flex-col items-center justify-center font-black shadow-[0_0_30px_rgba(212,255,0,0.5)] hover:shadow-[0_0_45px_rgba(212,255,0,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Reach out to Shaik Abdul Muqeem"
          >
            <Send className="w-8 h-8 sm:w-9 sm:h-9 -rotate-45 stroke-[2.5] transition-transform duration-300" />
            <span className="text-[10px] uppercase font-black tracking-wider mt-1">
              {showForm ? 'Close' : 'Reach Out'}
            </span>
          </button>
        </div>

        {/* Direct Email Pill with Copy Button */}
        <div
          className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-mono mb-8 border shadow-sm ${
            isDark
              ? 'bg-[#0a0a0a] border-[#222222] text-white'
              : 'bg-slate-50 border-slate-200 text-black'
          }`}
        >
          <span className="opacity-60">Email:</span>
          <span className="font-extrabold">{personal.email}</span>
          <button
            onClick={handleCopyEmail}
            className="p-1 rounded-full bg-[#d4ff00] text-black hover:scale-110 transition-transform ml-1"
            title="Copy email"
          >
            {copied ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Copy className="w-3.5 h-3.5 stroke-[2.5]" />}
          </button>
        </div>

        {/* Expandable Contact Form */}
        {showForm && (
          <div
            className={`text-left rounded-3xl p-6 sm:p-8 max-w-xl mx-auto mb-10 border shadow-2xl transition-all ${
              isDark
                ? 'bg-[#0a0a0a] border-[#222222]'
                : 'bg-white border-slate-200'
            }`}
          >
            <h3 className="text-lg font-black mb-1">Direct Communication</h3>
            <p className={`text-xs mb-5 font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Fill out this form and I will get back to you shortly.
            </p>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="w-10 h-10 rounded-full bg-[#d4ff00] text-black flex items-center justify-center mx-auto mb-2.5 font-bold shadow-md">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
                <h4 className="text-base font-black">Inquiry Transmitted!</h4>
                <p className="text-xs text-slate-400 mt-1">Thank you, Shaik Abdul Muqeem will reach out to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono opacity-70 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border focus:outline-none transition-colors ${
                        isDark
                          ? 'bg-[#000000] border-[#262626] text-white focus:border-[#d4ff00]'
                          : 'bg-slate-50 border-slate-200 text-black focus:border-black'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono opacity-70 mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border focus:outline-none transition-colors ${
                        isDark
                          ? 'bg-[#000000] border-[#262626] text-white focus:border-[#d4ff00]'
                          : 'bg-slate-50 border-slate-200 text-black focus:border-black'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono opacity-70 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border focus:outline-none transition-colors ${
                      isDark
                        ? 'bg-[#000000] border-[#262626] text-white focus:border-[#d4ff00]'
                        : 'bg-slate-50 border-slate-200 text-black focus:border-black'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono opacity-70 mb-1">Message</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Hi Shaik Abdul Muqeem, we would love to connect regarding..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border focus:outline-none transition-colors resize-none ${
                      isDark
                        ? 'bg-[#000000] border-[#262626] text-white focus:border-[#d4ff00]'
                        : 'bg-slate-50 border-slate-200 text-black focus:border-black'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-neon w-full py-3 text-xs font-black flex items-center justify-center gap-2 active:scale-98"
                >
                  <Send className="w-4 h-4 fill-black" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* Footer Navigation & Copyright */}
        <div
          className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isDark ? 'border-[#1a1a1a]' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#d4ff00] text-black font-black flex items-center justify-center text-xs shadow-sm">
              M
            </div>
            <span className={`font-black text-sm tracking-tight ${isDark ? 'text-white' : 'text-black'}`}>
              MUQEEM<span className="text-[#d4ff00]">.</span>DEV
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-wider opacity-70">
            <a href="#home" className="hover:text-[#d4ff00]">Home</a>
            <a href="#about" className="hover:text-[#d4ff00]">About</a>
            <a href="#skills" className="hover:text-[#d4ff00]">Skills</a>
            <a href="#projects" className="hover:text-[#d4ff00]">Projects</a>
            <a href="#contact" className="hover:text-[#d4ff00]">Contact</a>
          </div>

          <div className="text-xs font-mono opacity-50">
            © {new Date().getFullYear()} Shaik Abdul Muqeem
          </div>
        </div>

      </div>
    </section>
  );
}
