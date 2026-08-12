import React from 'react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const languages = skillCategories.find(c => c.id === 'languages');
  const aiml = skillCategories.find(c => c.id === 'aiml');
  const web = skillCategories.find(c => c.id === 'web');
  const tools = skillCategories.find(c => c.id === 'tools');

  return (
    <section id="skills" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden">
      {/* Grid Overlay Decoration */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.06]" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #1b1b23 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 gap-6">
          <div className="flex flex-col gap-4">
            <div className="font-code-label text-xs sm:text-sm text-primary uppercase font-bold tracking-widest bg-primary-fixed inline-block px-3 py-1 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] self-start transform -rotate-2">
              // KNOWLEDGE_GRAPH_V1.4
            </div>

            <h2 className="font-headline-lg text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface uppercase max-w-2xl leading-none relative inline-block tracking-tighter">
              TECHNICAL<br />CAPABILITIES
              <span className="absolute -right-14 top-0 font-code-sm text-xs font-bold text-on-surface-variant [writing-mode:vertical-rl] tracking-widest hidden md:block border-l-[3px] border-on-surface pl-2">
                SYS_READY_OK
              </span>
            </h2>
          </div>

          {/* Metric Widget */}
          <div className="flex items-center gap-4 border-[3px] border-on-surface p-4 bg-surface-container-low shadow-[6px_6px_0px_#1b1b23]">
            <div className="w-12 h-12 bg-primary flex items-center justify-center border-[2px] border-on-surface">
              <span className="material-symbols-outlined text-on-primary text-2xl">memory</span>
            </div>
            <div className="flex flex-col">
              <span className="font-code-sm text-xs text-on-surface-variant uppercase font-semibold">Core Processing</span>
              <span className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">98.4%</span>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 relative">
          {/* Technical Annotation Line on desktop */}
          <div className="hidden lg:block absolute left-[41.66%] top-0 bottom-0 w-[3px] border-l-[3px] border-dashed border-on-surface opacity-20 pointer-events-none" />

          {/* Block 1: LANGUAGES */}
          <div className="lg:col-span-5 flex flex-col gap-6 relative group transition-all duration-300 hover:translate-y-[-4px]">
            <div className="border-[3px] border-on-surface bg-surface-container-lowest p-6 sm:p-8 shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] transition-all relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 bg-on-surface text-on-primary font-code-sm text-xs font-bold px-3 py-1 border-b-[3px] border-l-[3px] border-on-surface">
                {languages?.blockId || 'BLK_01'}
              </div>

              <div className="flex items-center gap-3 mb-6 sm:mb-8 border-b-[3px] border-on-surface pb-4">
                <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  terminal
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                  {languages?.title || 'LANGUAGES'}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {languages?.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="font-code-label text-xs sm:text-sm font-bold px-3.5 py-1.5 border-[2px] border-primary text-primary bg-primary-fixed hover:bg-primary hover:text-on-primary transition-colors cursor-crosshair"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>

              {/* Decorative SVG Polyline Chart */}
              <div className="mt-8 border-t-[3px] border-on-surface pt-4 opacity-60">
                <svg className="text-on-surface w-full" height="36" preserveAspectRatio="none" viewBox="0 0 200 40">
                  <polyline
                    fill="none"
                    points="0,30 20,20 40,35 60,10 80,25 100,5 120,30 140,15 160,25 180,10 200,20"
                    stroke="currentColor"
                    strokeLinecap="square"
                    strokeWidth="3"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Block 2: AI & MACHINE LEARNING */}
          <div className="lg:col-span-7 flex flex-col gap-6 relative group transition-all duration-300 hover:translate-y-[-4px]">
            <div className="border-[3px] border-on-surface bg-surface p-6 sm:p-8 shadow-[8px_8px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] transition-all relative z-20 h-full">
              <div className="absolute top-0 right-0 bg-secondary text-on-surface font-code-sm text-xs font-bold px-3 py-1 border-b-[3px] border-l-[3px] border-on-surface">
                {aiml?.blockId || 'BLK_02'}
              </div>

              <div className="flex items-center gap-3 mb-6 sm:mb-8 border-b-[3px] border-on-surface pb-4">
                <span className="material-symbols-outlined text-3xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  neurology
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                  {aiml?.title || 'AI & MACHINE LEARNING'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {aiml?.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="border-[2px] border-on-surface p-4 bg-surface-container-highest hover:bg-secondary-container transition-colors group/card"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-code-label text-sm font-bold text-on-surface">{skill.name}</span>
                      <span className="material-symbols-outlined text-on-surface text-lg opacity-50 group-hover/card:opacity-100">
                        arrow_outward
                      </span>
                    </div>

                    <div className="w-full bg-surface-dim h-2.5 border-[1px] border-on-surface mt-3 overflow-hidden">
                      <div 
                        className="bg-on-surface h-full transition-all duration-700 ease-out"
                        style={{ width: `${skill.level || 85}%` }}
                      />
                    </div>
                    <div className="text-right mt-1 font-code-sm text-[10px] text-on-surface-variant font-mono">
                      {skill.level}% EFFICIENCY
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FIG. 1 Neural Schematic Break Banner */}
          <div className="lg:col-span-12 my-4 sm:my-6 border-[3px] border-on-surface p-4 bg-surface-container-low shadow-[6px_6px_0px_#1b1b23] relative">
            <div className="absolute -top-3.5 -left-3.5 font-code-sm text-xs font-bold bg-tertiary text-on-tertiary px-3 py-0.5 border-[2px] border-on-surface">
              FIG. 1
            </div>
            
            <div className="w-full h-36 sm:h-48 md:h-56 bg-surface-container-highest border-[2px] border-on-surface relative overflow-hidden flex items-center justify-center p-6 bg-dot-grid">
              {/* Technical SVG schematic representation */}
              <div className="relative z-10 text-center max-w-xl">
                <div className="font-code-label text-xs sm:text-sm font-bold text-primary mb-2 uppercase tracking-wider">
                  [ NEURAL_PIPELINE // RESNET + YOLOV8 + VISION_TRANSFORMER ]
                </div>
                <div className="font-headline-md text-base sm:text-lg text-on-surface uppercase font-bold">
                  High-Throughput Vision & Tensor Processing Workflow
                </div>
                <div className="mt-3 flex items-center justify-center gap-2 sm:gap-4 flex-wrap font-code-sm text-[11px] text-on-surface-variant">
                  <span className="px-2 py-1 bg-surface border border-on-surface">INPUT_STREAM</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-primary text-on-primary border border-on-surface">EDGE_INFERENCE</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-secondary-container border border-on-surface">CLASSIFICATION</span>
                  <span>→</span>
                  <span className="px-2 py-1 bg-surface border border-on-surface">TELEMETRY_LOG</span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: WEB STACK */}
          <div className="lg:col-span-6 flex flex-col gap-6 relative group transition-all duration-300 hover:translate-y-[-4px]">
            <div className="border-[3px] border-on-surface bg-surface-container-lowest p-6 sm:p-8 shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] transition-all relative h-full">
              <div className="absolute top-0 right-0 bg-on-surface text-on-primary font-code-sm text-xs font-bold px-3 py-1 border-b-[3px] border-l-[3px] border-on-surface">
                {web?.blockId || 'BLK_03'}
              </div>

              <div className="flex items-center gap-3 mb-6 sm:mb-8 border-b-[3px] border-on-surface pb-4">
                <span className="material-symbols-outlined text-3xl text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  language
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                  {web?.title || 'WEB STACK'}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {web?.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-[2px] border-on-surface bg-surface hover:bg-on-surface hover:text-on-primary transition-colors cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Block 4: TOOLS & ENVIRONMENT */}
          <div className="lg:col-span-6 flex flex-col gap-6 relative group transition-all duration-300 hover:translate-y-[-4px]">
            <div className="border-[3px] border-on-surface bg-secondary-fixed p-6 sm:p-8 shadow-[6px_6px_0px_#1b1b23] hover:shadow-[3px_3px_0px_#1b1b23] transition-all relative h-full">
              <div className="absolute top-0 right-0 bg-on-surface text-on-primary font-code-sm text-xs font-bold px-3 py-1 border-b-[3px] border-l-[3px] border-on-surface">
                {tools?.blockId || 'BLK_04'}
              </div>

              <div className="flex items-center gap-3 mb-6 sm:mb-8 border-b-[3px] border-on-surface pb-4">
                <span className="material-symbols-outlined text-3xl text-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
                  construction
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-secondary-fixed tracking-tight">
                  {tools?.title || 'TOOLS & ENV'}
                </h3>
              </div>

              <ul className="space-y-3 font-code-label text-xs sm:text-sm font-bold text-on-secondary-fixed">
                {tools?.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-3 border-b-[2px] border-on-secondary-fixed pb-2">
                    <span className="material-symbols-outlined text-lg">check_box</span>
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
