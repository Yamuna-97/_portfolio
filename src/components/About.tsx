import React from 'react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  const { aboutText, terminalData } = personalInfo;

  return (
    <section id="about" className="relative w-full px-4 sm:px-6 lg:px-16 py-20 sm:py-24 z-10 bg-surface-container border-t-[3px] border-on-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Editorial Bio */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="font-code-label text-xs sm:text-sm font-semibold text-on-surface-variant mb-4 sm:mb-6 border-b-[3px] border-on-surface inline-block pb-1 self-start">
            02 / ABOUT
          </div>

          <h2 className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface uppercase leading-none tracking-tighter mb-6 sm:mb-8">
            Who is <br />
            <span className="text-primary underline decoration-[4px] sm:decoration-[6px] underline-offset-8">
              Yamuna?
            </span>
          </h2>

          <div className="space-y-4 sm:space-y-6">
            {aboutText.map((paragraph, index) => (
              <p key={index} className="font-body-lg text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Quick Stat Tags */}
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="font-code-sm text-xs font-semibold px-3 py-1.5 bg-surface border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23]">
              📍 Tamil Nadu, India
            </span>
            <span className="font-code-sm text-xs font-semibold px-3 py-1.5 bg-secondary-container border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23]">
              🎓 B.Tech Artificial Intelligence and Data Science
            </span>
            <span className="font-code-sm text-xs font-semibold px-3 py-1.5 bg-primary text-on-primary border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23]">
              ⚡ Open to High-Impact Opportunities
            </span>
          </div>
        </div>

        {/* Right Column: Terminal Component */}
        <div className="lg:col-span-5 mt-6 lg:mt-0 relative group">
          {/* Terminal Component */}
          <div className="border-[3px] border-on-surface shadow-[8px_8px_0px_#1b1b23] sm:shadow-[12px_12px_0px_#1b1b23] bg-on-surface overflow-hidden flex flex-col group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:shadow-[14px_14px_0px_#1b1b23] transition-all duration-300">
            {/* Terminal Header */}
            <div className="border-b-[3px] border-on-surface bg-surface-variant px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-error border-[2px] border-on-surface" />
                <div className="w-3.5 h-3.5 rounded-full bg-secondary-container border-[2px] border-on-surface" />
                <div className="w-3.5 h-3.5 rounded-full bg-primary border-[2px] border-on-surface" />
              </div>
              <span className="font-code-sm text-xs text-on-surface-variant font-bold uppercase tracking-wider">
                whoami — bash
              </span>
              <div className="w-8" />
            </div>

            {/* Terminal Body */}
            <div className="p-6 md:p-8 font-code-label text-xs sm:text-sm text-surface-container-lowest flex flex-col gap-4 min-h-[300px]">
              <div className="flex items-center gap-3">
                <span className="text-primary-fixed font-bold">~ %</span>
                <span className="text-surface-container-low font-semibold">whoami</span>
              </div>

              <div className="mt-2 text-surface-variant flex flex-col gap-3 font-mono">
                <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-2 sm:gap-4">
                  <span className="text-tertiary-fixed-dim font-bold">NAME:</span>
                  <span className="text-surface-container-lowest font-medium">{terminalData.name}</span>
                </div>

                <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-2 sm:gap-4">
                  <span className="text-tertiary-fixed-dim font-bold">ROLE:</span>
                  <span className="text-surface-container-lowest font-medium">{terminalData.role}</span>
                </div>

                <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-2 sm:gap-4">
                  <span className="text-tertiary-fixed-dim font-bold">FOCUS:</span>
                  <span className="text-primary-fixed font-medium">{terminalData.focus}</span>
                </div>

                <div className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-2 sm:gap-4">
                  <span className="text-tertiary-fixed-dim font-bold">STATUS:</span>
                  <span className="text-secondary-fixed flex items-center gap-2 font-bold">
                    <span className="w-2.5 h-2.5 bg-secondary-fixed rounded-full animate-pulse" />
                    {terminalData.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <span className="text-primary-fixed font-bold">~ %</span>
                <span className="inline-block w-2.5 h-4 bg-primary-fixed animate-blink" />
              </div>
            </div>
          </div>

          {/* Decorative subtle backdrop accent */}
          <div className="absolute -inset-2 bg-primary/15 blur-xl -z-10 rounded-none pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
