import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

export default function AboutSection() {
  const { personal } = portfolioData;
  const { isDark } = useTheme();

  return (
    <section
      id="about"
      className={`py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? "bg-[#000000] text-white border-[#1c1c1c]"
          : "bg-[#ffffff] text-black border-slate-200"
      }`}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Editorial Intro Paragraph */}
        <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight leading-snug sm:leading-snug">
          Hello! I'm{" "}
          <span className="underline decoration-[#d4ff00] decoration-wavy decoration-2">
            {personal.name}
          </span>
          ; — a creative and driven web developer with{" "}
          <span className="bg-[#d4ff00] text-black px-2 py-0.5 rounded-lg font-black shadow-sm text-sm sm:text-lg">
            2+ YEARS OF EXPERIENCE
          </span>{" "}
          in the field. I thrive on turning imaginative ideas into digital
          realities, constantly seeking innovative ways to blend design and
          technology. I possess a strong foundation in{" "}
          <span className="underline decoration-[#6366f1] underline-offset-4 decoration-2">
            FRONT-END
          </span>{" "}
          and{" "}
          <span className="underline decoration-[#6366f1] underline-offset-4 decoration-2">
            BACK-END
          </span>{" "}
          development, as well as a keen eye for{" "}
          <span className="underline decoration-[#d4ff00] underline-offset-4 decoration-2">
            MANUAL TESTING
          </span>{" "}
          and user-centered interfaces.
        </p>

        {/* Competency Pill Tags with tight spacing */}
        <div className="mt-7 flex flex-wrap justify-center items-center gap-2.5">
          {[
            "Python & Django",
            "React.js SPAs",
            "Relational SQL",
            "Manual Testing & QA",
            "SDLC & STLC Protocols",
            "Git & GitHub Workflows",
          ].map((tag) => (
            <span
              key={tag}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                isDark
                  ? "bg-[#0d0d0d] border-[#222222] text-slate-200 shadow-sm hover:border-[#d4ff00]/40"
                  : "bg-slate-50 border-slate-200 text-slate-800 shadow-sm hover:border-black"
              }`}
            >
              ✓ {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
