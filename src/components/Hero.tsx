import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[820px] flex flex-col justify-center px-4 sm:px-6 lg:px-16 pt-24 pb-20 z-10 overflow-hidden">
      {/* Background Dot-Grid Micro Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08] z-0" 
        style={{
          backgroundImage: 'radial-gradient(#1b1b23 2px, transparent 2px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Hero Grid Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Hero Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Section Label */}
          <div className="font-code-label text-xs sm:text-sm font-semibold text-on-surface-variant mb-6 sm:mb-8 border-b-[3px] border-on-surface inline-block pb-1 self-start">
            01 / INTRODUCTION
          </div>

          <div className="flex flex-col gap-4 sm:gap-6">
            {/* Main Display Headline */}
            <h1 className="font-display-hero text-5xl sm:text-7xl lg:text-8xl xl:text-[104px] font-bold text-on-surface uppercase leading-[0.92] tracking-tighter">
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

            <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mt-2 font-medium">
              AI &amp; ML Enthusiast | Machine Learning | Computer Vision | Full-Stack Development
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-3.5 sm:gap-6 items-stretch sm:items-center">
            <a 
              href="/resume.pdf"
              download="Yamuna_K_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-6 sm:px-8 py-3.5 sm:py-4 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all uppercase flex items-center justify-center gap-2 text-center"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>[ DOWNLOAD RESUME ]</span>
            </a>

            <a 
              href="https://github.com/Yamuna-97" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-code-label text-xs sm:text-sm font-bold bg-surface-container-lowest text-on-surface px-6 sm:px-8 py-3.5 sm:py-4 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all uppercase flex items-center justify-center gap-2 text-center"
            >
              <span>[ GITHUB</span>
              <ArrowUpRight size={18} className="stroke-[2.5]" />
              <span>]</span>
            </a>
          </div>
        </div>

        {/* Right Column: Profile Picture Card & Interactive Badges */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center w-full">
          <div className="relative w-full max-w-[300px] sm:max-w-md mx-auto">
            {/* Profile Picture Card */}
            <div className="border-[3px] border-on-surface shadow-[8px_8px_0px_#1b1b23] sm:shadow-[12px_12px_0px_#1b1b23] bg-surface-container-lowest overflow-hidden transform rotate-1 sm:rotate-2 hover:rotate-0 transition-transform duration-300 relative z-10">
              <div className="h-72 sm:h-[400px] w-full bg-surface-variant overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Yamuna K Profile"
                  className="w-full h-full object-cover object-top filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-3 sm:p-3.5 border-t-[3px] border-on-surface bg-surface-container-highest flex items-center justify-between font-code-sm text-xs font-bold text-on-surface uppercase">
                <span>Yamuna K // AI &amp; DS</span>
                <span className="flex items-center gap-1.5 text-primary">
                  <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                  ONLINE
                </span>
              </div>
            </div>

            {/* Floating Stickers */}
            <div className="hidden sm:flex absolute -top-4 -left-6 font-code-label text-xs sm:text-sm font-bold bg-secondary-container text-on-surface px-3.5 py-1.5 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] -rotate-6 z-20 items-center select-none hover:rotate-0 transition-transform">
              <span className="material-symbols-outlined mr-1.5 text-[18px]">memory</span> AI / ML
            </div>

            <div className="hidden sm:flex absolute top-1/2 -right-6 font-code-label text-xs sm:text-sm font-bold bg-tertiary-container text-on-tertiary-container px-3.5 py-1.5 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] rotate-6 z-20 items-center select-none hover:rotate-0 transition-transform">
              <span className="material-symbols-outlined mr-1.5 text-[18px]">visibility</span> COMPUTER VISION
            </div>

            <div className="hidden sm:flex absolute -bottom-4 -left-4 font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-3.5 py-1.5 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] -rotate-3 z-20 items-center select-none hover:rotate-0 transition-transform">
              <span className="material-symbols-outlined mr-1.5 text-[18px]">terminal</span> PYTHON
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
