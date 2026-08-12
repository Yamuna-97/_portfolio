import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[880px] flex flex-col justify-center px-4 sm:px-6 lg:px-16 pt-24 pb-20 z-10 overflow-hidden">
      {/* Background Dot-Grid Micro Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08] z-0" 
        style={{
          backgroundImage: 'radial-gradient(#1b1b23 2px, transparent 2px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Floating Brutalist Interactive Stickers (Desktop) */}
      <div className="hidden lg:flex absolute top-32 right-32 font-code-label text-sm font-bold bg-secondary-container text-on-surface px-4 py-2 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] rotate-[12deg] hover:rotate-0 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1b1b23] transition-all cursor-default z-20 items-center select-none">
        <span className="material-symbols-outlined mr-2 text-[20px]">memory</span> AI / ML
      </div>

      <div className="hidden lg:flex absolute bottom-36 right-1/4 font-code-label text-sm font-bold bg-primary text-on-primary px-4 py-2 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] -rotate-[8deg] hover:rotate-0 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1b1b23] transition-all cursor-default z-20 items-center select-none">
        <span className="material-symbols-outlined mr-2 text-[20px]">terminal</span> PYTHON
      </div>

      <div className="hidden lg:flex absolute top-1/2 right-12 font-code-label text-sm font-bold bg-tertiary-container text-on-tertiary-container px-4 py-2 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] rotate-[24deg] hover:rotate-0 hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#1b1b23] transition-all cursor-default z-20 items-center select-none">
        <span className="material-symbols-outlined mr-2 text-[20px]">visibility</span> COMPUTER VISION
      </div>

      {/* Hero Content Container */}
      <div className="max-w-6xl relative z-10">
        {/* Section Label */}
        <div className="font-code-label text-xs sm:text-sm font-semibold text-on-surface-variant mb-6 sm:mb-8 border-b-[3px] border-on-surface inline-block pb-1">
          01 / INTRODUCTION
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Main Display Headline */}
          <h1 className="font-display-hero text-5xl sm:text-7xl lg:text-[112px] xl:text-[120px] font-bold text-on-surface uppercase leading-[0.92] tracking-tighter">
            Hey, I'm <br className="hidden sm:block"/>
            <span className="relative inline-block mt-3 sm:mt-4 lg:mt-2">
              <span className="relative z-10 bg-primary text-on-primary px-4 sm:px-6 py-1 sm:py-2 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] sm:shadow-[8px_8px_0px_#1b1b23]">
                YAMUNA.
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="font-headline-lg text-2xl sm:text-4xl lg:text-5xl font-bold text-on-surface max-w-4xl mt-3 sm:mt-4 uppercase leading-tight tracking-tight">
            I build{' '}
            <span className="bg-secondary-container text-on-surface px-3 sm:px-4 py-0.5 sm:py-1 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] inline-block -rotate-2 mx-1 sm:mx-2">
              intelligent
            </span>{' '}
            systems.
          </h2>

          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mt-2">
            AI / Machine Learning Engineer & Full-Stack Developer passionate about Computer Vision, Data Science, and robust software architectures.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 sm:mt-14 flex flex-wrap gap-4 sm:gap-6 items-center">
          <a 
            href="#work"
            className="font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-6 sm:px-8 py-3.5 sm:py-4 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all uppercase flex items-center gap-2"
          >
            [ VIEW MY WORK ]
          </a>

          <a 
            href="https://github.com/Yamuna-97" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-code-label text-xs sm:text-sm font-bold bg-surface-container-lowest text-on-surface px-6 sm:px-8 py-3.5 sm:py-4 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all uppercase flex items-center gap-2"
          >
            <span>[ GITHUB</span>
            <ArrowUpRight size={18} className="stroke-[2.5]" />
            <span>]</span>
          </a>
        </div>
      </div>
    </section>
  );
};
