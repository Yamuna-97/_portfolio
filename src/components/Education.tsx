import React from 'react';
import { educationTimeline } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden">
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
              // ACADEMIC_PATHWAY_V1.0
            </div>

            <h2 className="font-display-hero text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-on-surface border-b-[3px] border-on-surface pb-4 tracking-tighter leading-none">
              EDUCATION
            </h2>

            <p className="font-body-lg text-base sm:text-lg max-w-2xl text-on-surface-variant bg-surface-container-highest p-6 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] mt-2">
              Academic foundation and milestones spanning Artificial Intelligence, Data Science, and core mathematics.
            </p>
          </div>
        </header>

        {/* Chronological Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {educationTimeline.map((item) => {
            if (item.isCurrent) {
              /* Visually Emphasized B.Tech Card (Full width / 12 columns) */
              return (
                <div
                  key={item.id}
                  className="col-span-1 md:col-span-12 border-[3px] border-on-surface bg-surface-container-lowest shadow-[8px_8px_0px_#1b1b23] hover:shadow-[5px_5px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] transition-all p-6 sm:p-10 relative overflow-hidden group"
                >
                  {/* Status Banner */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-on-surface pb-6 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-code-label text-xs bg-secondary-container text-on-surface font-bold px-3 py-1 border-[2px] border-on-surface uppercase shadow-[2px_2px_0px_#1b1b23]">
                        {item.tag || 'CURRENT DEGREE'}
                      </span>
                      <span className="font-code-sm text-xs font-bold text-primary bg-primary-fixed px-3 py-1 border-[2px] border-on-surface uppercase flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        PURSUING
                      </span>
                    </div>

                    <span className="font-headline-md text-lg sm:text-xl font-bold text-on-surface bg-surface-container-high px-4 py-1.5 border-[2px] border-on-surface shadow-[2px_2px_0px_#1b1b23]">
                      {item.period}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-8">
                      <h3 className="font-headline-lg text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-on-surface mb-3">
                        {item.degree}
                      </h3>

                      {item.institution && (
                        <p className="font-body-lg text-lg sm:text-xl font-semibold text-primary flex items-center gap-2">
                          <span className="material-symbols-outlined text-2xl">account_balance</span>
                          {item.institution}
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-4 flex lg:justify-end">
                      <div className="border-[3px] border-on-surface bg-secondary-container p-4 sm:p-6 shadow-[4px_4px_0px_#1b1b23] text-center w-full sm:w-auto min-w-[180px]">
                        <span className="font-code-sm text-xs font-bold uppercase tracking-wider text-on-secondary-container block mb-1">
                          {item.gradeLabel}
                        </span>
                        <span className="font-display-hero text-3xl sm:text-4xl font-bold text-on-secondary-container block">
                          {item.gradeValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            /* Secondary & Higher Secondary Cards (6 columns each) */
            return (
              <div
                key={item.id}
                className="col-span-1 md:col-span-6 border-[3px] border-on-surface bg-surface-container-lowest shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] transition-all p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b-[2px] border-on-surface pb-4 mb-5">
                    <span className="font-code-label text-xs bg-surface-variant text-on-surface font-bold px-2.5 py-1 border-[2px] border-on-surface uppercase">
                      {item.tag || 'ACADEMICS'}
                    </span>
                    <span className="font-code-label text-xs font-bold text-on-surface bg-surface px-3 py-1 border-[2px] border-on-surface shadow-[2px_2px_0px_#1b1b23]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-headline-md text-xl sm:text-2xl font-bold uppercase tracking-tight text-on-surface mb-2">
                    {item.degree}
                  </h3>

                  {item.institution && (
                    <p className="font-body-md text-sm font-semibold text-primary flex items-center gap-1.5 mb-2">
                      <span className="material-symbols-outlined text-lg">school</span>
                      {item.institution}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t-[2px] border-on-surface/30 flex items-center justify-between">
                  <span className="font-code-sm text-xs font-bold text-on-surface-variant uppercase">
                    {item.gradeLabel}
                  </span>
                  <span className="font-headline-md text-xl sm:text-2xl font-bold text-primary">
                    {item.gradeValue}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
