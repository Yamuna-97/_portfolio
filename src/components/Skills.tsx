import React from 'react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const languages = skillCategories.find(c => c.id === 'languages');
  const databases = skillCategories.find(c => c.id === 'databases');
  const aimlCore = skillCategories.find(c => c.id === 'aiml');
  const frameworks = skillCategories.find(c => c.id === 'frameworks');
  const webdev = skillCategories.find(c => c.id === 'web');
  const tools = skillCategories.find(c => c.id === 'tools');

  return (
    <section id="skills" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden">
      {/* Neo-Brutalist Grid Background Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06] z-0" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #1b1b23 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 w-full relative z-10">
        {/* Header Section */}
        <header className="mb-14 sm:mb-18">
          <div className="flex flex-col gap-4">
            <div className="font-code-label text-xs sm:text-sm text-primary uppercase font-bold tracking-widest bg-primary-fixed inline-block px-3 py-1 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] self-start transform -rotate-1">
              // ARSENAL_MODULE_V2.4
            </div>

            <h2 className="font-display-hero text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-on-surface border-b-[3px] border-on-surface pb-4 tracking-tighter leading-none">
              TECHNICAL<br className="hidden sm:block" /> ARSENAL
            </h2>

            <p className="font-body-lg text-base sm:text-lg max-w-2xl text-on-surface-variant bg-surface-container-highest p-6 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] mt-2">
              A comprehensive overview of tools, languages, and frameworks utilized to engineer intelligent systems. Focused on raw capability and structural integrity.
            </p>
          </div>
        </header>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Card 01: Programming Languages */}
          <div className="md:col-span-8 bg-surface-container-lowest border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] hover:translate-x-1 hover:translate-y-1 transition-all duration-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-code-label text-xs sm:text-sm bg-secondary-fixed text-on-secondary-fixed inline-block px-3 py-1 mb-6 border-[2px] border-on-surface uppercase font-bold">
                01 // Programming Languages
              </h3>

              <div className="flex flex-wrap gap-3 sm:gap-4 mt-2">
                {languages?.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-[2px] border-on-surface shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all cursor-default ${
                      skill.highlight
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-highest'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative Sparkline Chart */}
            <div className="mt-8 pt-4 border-t-[3px] border-on-surface flex items-center justify-between opacity-70">
              <span className="font-code-sm text-[11px] text-on-surface-variant font-bold uppercase">EXECUTION_RUNTIME: OPTIMIZED</span>
              <svg className="text-on-surface w-32 sm:w-44" height="24" preserveAspectRatio="none" viewBox="0 0 100 24">
                <polyline
                  fill="none"
                  points="0,18 15,10 30,20 45,5 60,15 75,2 90,14 100,8"
                  stroke="currentColor"
                  strokeLinecap="square"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>

          {/* Card 02: Databases */}
          <div className="md:col-span-4 bg-surface-container-highest border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] hover:translate-x-1 hover:translate-y-1 transition-all duration-200 p-6 sm:p-8 relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />

            <div>
              <h3 className="font-code-label text-xs sm:text-sm bg-on-surface text-surface inline-block px-3 py-1 mb-6 border-[2px] border-on-surface uppercase font-bold">
                02 // Databases
              </h3>

              <div className="flex flex-col gap-3 mt-1">
                {databases?.skills.map((db) => (
                  <div
                    key={db.name}
                    className="font-body-md text-sm sm:text-base font-semibold border-[2px] border-on-surface bg-surface-container-lowest px-4 py-2.5 flex items-center justify-between shadow-[2px_2px_0px_#1b1b23] hover:bg-surface-container-low transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-base text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                        database
                      </span>
                      <span>{db.name}</span>
                    </span>
                    <span className="material-symbols-outlined text-sm opacity-40 group-hover:opacity-100 transition-opacity">
                      arrow_forward
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t-[2px] border-on-surface/30 font-code-sm text-[10px] text-on-surface-variant uppercase flex justify-between">
              <span>DATA_LAYER</span>
              <span>ACID / NOSQL</span>
            </div>
          </div>

          {/* Card 03: Machine Learning & AI Core */}
          <div className="md:col-span-12 bg-surface-container-lowest border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] p-6 sm:p-8 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b-[3px] border-on-surface gap-2">
              <h3 className="font-headline-md text-2xl sm:text-3xl font-bold uppercase tracking-tight text-on-surface">
                Machine Learning &amp; AI Core
              </h3>
              <span className="font-code-sm text-xs font-bold text-primary bg-primary-fixed px-2.5 py-1 border-[2px] border-on-surface self-start sm:self-auto">
                INTELLIGENCE_LAYER
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {aimlCore?.skills.map((skill, index) => {
                const isFirst = index === 0;
                const isSecond = index === 1;

                return (
                  <div
                    key={skill.name}
                    className={`p-5 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all flex flex-col justify-between min-h-[140px] ${
                      isFirst
                        ? 'bg-secondary-container text-on-secondary-container'
                        : isSecond
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-4xl mb-4 block"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {skill.icon || 'psychology'}
                    </span>
                    <h4 className="font-body-lg text-base sm:text-lg font-bold leading-snug">
                      {skill.name}
                    </h4>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 04: AI / ML Libraries & Frameworks */}
          <div className="md:col-span-6 bg-surface-container-lowest border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] hover:translate-x-1 hover:translate-y-1 transition-all duration-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-code-label text-xs sm:text-sm bg-secondary-fixed text-on-secondary-fixed inline-block px-3 py-1 mb-6 border-[2px] border-on-surface uppercase font-bold">
                03 // AI / ML Frameworks &amp; Libraries
              </h3>

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {frameworks?.skills.map((fw) => (
                  <span
                    key={fw.name}
                    className={`font-code-label text-xs sm:text-sm font-bold border-[2px] border-on-surface px-3.5 py-1.5 shadow-[2px_2px_0px_#1b1b23] hover:translate-x-[1px] hover:translate-y-[1px] transition-all cursor-default ${
                      fw.highlight
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-surface-variant text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {fw.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t-[2px] border-on-surface/30 font-code-sm text-[11px] text-on-surface-variant flex items-center justify-between">
              <span>FRAMEWORKS // ACCELERATED</span>
              <span className="font-mono font-bold">7 LIBS</span>
            </div>
          </div>

          {/* Card 05: Web Development & Dev Tools */}
          <div className="md:col-span-6 bg-surface-container-highest border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] hover:translate-x-1 hover:translate-y-1 transition-all duration-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-code-label text-xs sm:text-sm bg-on-surface text-surface inline-block px-3 py-1 mb-6 border-[2px] border-on-surface uppercase font-bold">
                04 // Web Dev &amp; Platforms
              </h3>

              <ul className="font-code-sm text-xs sm:text-sm space-y-2.5 mb-6 text-on-surface">
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-primary">code</span>
                  <span><strong className="font-bold">Core:</strong> HTML, CSS, JavaScript</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-secondary">terminal</span>
                  <span><strong className="font-bold">Stack:</strong> React, Node.js, Express.js</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-tertiary">style</span>
                  <span><strong className="font-bold">Styling:</strong> Tailwind CSS</span>
                </li>
              </ul>
            </div>

            <div className="border-t-[3px] border-on-surface pt-4">
              <p className="font-code-label text-xs font-bold text-on-surface mb-3 uppercase tracking-wider">
                DEV TOOLS &amp; PLATFORMS //
              </p>
              <div className="flex flex-wrap gap-2">
                {tools?.skills.map((tool) => (
                  <span
                    key={tool.name}
                    className="font-code-sm text-xs bg-surface-container-lowest text-on-surface border-[2px] border-on-surface px-2.5 py-1 font-bold shadow-[2px_2px_0px_#1b1b23] hover:bg-surface transition-colors"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
