import React from 'react';
import { experienceList } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden">
      {/* Background Dot-Grid Micro Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06] z-0" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #1b1b23 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 w-full relative z-10">
        {/* Section Header */}
        <header className="mb-14 sm:mb-18">
          <div className="flex flex-col gap-4">
            <div className="font-code-label text-xs sm:text-sm text-primary uppercase font-bold tracking-widest bg-primary-fixed inline-block px-3 py-1 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] self-start transform -rotate-1">
              // INDUSTRY_ENGAGEMENT_V1.0
            </div>

            <h2 className="font-display-hero text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-on-surface border-b-[3px] border-on-surface pb-4 tracking-tighter leading-none">
              EXPERIENCE
            </h2>

            <p className="font-body-lg text-base sm:text-lg max-w-2xl text-on-surface-variant bg-surface-container-highest p-6 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] mt-2">
              Practical industry exposure, software development workflows, and application engineering experience.
            </p>
          </div>
        </header>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {experienceList.map((exp) => (
            <div
              key={exp.id}
              className="col-span-1 md:col-span-8 border-[3px] border-on-surface bg-surface-container-lowest shadow-[8px_8px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] transition-all p-6 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-on-surface pb-6 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-code-label text-xs bg-secondary-container text-on-surface font-bold px-3 py-1 border-[2px] border-on-surface uppercase shadow-[2px_2px_0px_#1b1b23]">
                      {exp.type}
                    </span>
                    <span className="font-code-sm text-xs font-bold text-on-surface uppercase">
                      {exp.company}
                    </span>
                  </div>

                  <span className="font-headline-md text-base sm:text-lg font-bold text-on-surface bg-surface-container-high px-3.5 py-1 border-[2px] border-on-surface shadow-[2px_2px_0px_#1b1b23]">
                    {exp.period}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    corporate_fare
                  </span>
                  <h3 className="font-headline-lg text-2xl sm:text-3xl font-bold uppercase tracking-tight text-on-surface">
                    {exp.role} — {exp.company}
                  </h3>
                </div>

                <p className="font-body-lg text-base sm:text-lg text-on-surface-variant leading-relaxed mb-6">
                  {exp.description}
                </p>
              </div>

              <div className="pt-4 border-t-[2px] border-on-surface/30 flex items-center justify-between font-code-sm text-xs text-on-surface-variant uppercase">
                <span>PRACTICAL EXPOSURE</span>
                <span className="text-primary font-bold">ACTIVE WORKFLOWS</span>
              </div>
            </div>
          ))}

          {/* Open to Opportunities Card to balance the layout */}
          <div className="col-span-1 md:col-span-4 border-[3px] border-on-surface border-dashed bg-surface p-6 sm:p-8 flex flex-col justify-center items-center text-center shadow-[6px_6px_0px_#1b1b23]">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">
              explore
            </span>
            <h3 className="font-headline-md text-xl sm:text-2xl font-bold uppercase tracking-tight text-on-surface mb-2">
              OPEN TO OPPORTUNITIES
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6">
              Seeking AI/ML and software engineering internships or roles to build impactful systems.
            </p>
            <a
              href="#contact"
              className="font-code-label text-xs font-bold uppercase bg-primary text-on-primary px-5 py-2.5 border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#1b1b23] transition-all"
            >
              [ GET IN TOUCH ]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
