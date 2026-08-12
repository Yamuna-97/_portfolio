import React, { useState } from 'react';
import { ArrowRight, Code } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { GithubGraph } from './GithubGraph';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Web'>('All');

  const filteredProjects = projects.filter(p => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  return (
    <section id="work" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 flex flex-col gap-16 lg:gap-24 relative">
        {/* Header with 002 Watermark */}
        <div className="flex flex-col gap-4 relative">
          <div className="absolute -top-12 -left-6 sm:-left-8 font-display-hero text-8xl sm:text-9xl font-bold text-surface-container-high opacity-60 z-0 select-none pointer-events-none">
            002
          </div>

          <h2 className="font-headline-lg text-4xl sm:text-6xl font-bold text-on-surface z-10 relative mt-6 uppercase tracking-tighter">
            Selected<br />Work
          </h2>

          <div className="w-full max-w-2xl h-[3px] bg-on-surface mt-2 relative z-10" />

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 sm:gap-4 mt-4 sm:mt-6 z-10 relative">
            {(['All', 'AI/ML', 'Web'] as const).map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-1.5 font-code-label text-xs sm:text-sm uppercase font-bold transition-all ${
                    isActive
                      ? 'border-[3px] border-primary text-primary bg-primary-fixed shadow-[3px_3px_0px_#1b1b23]'
                      : 'border-[3px] border-on-surface bg-surface text-on-surface shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23]'
                  }`}
                >
                  Filter: {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects List with Alternating Layouts */}
        <div className="flex flex-col gap-20 lg:gap-32 relative z-10">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
              >
                {/* Image Section */}
                <div
                  className={`h-[280px] sm:h-[380px] lg:h-[480px] border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] sm:shadow-[8px_8px_0px_#1b1b23] bg-surface-container-lowest relative overflow-hidden group-hover:shadow-[4px_4px_0px_#1b1b23] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all duration-300 ${
                    isEven ? 'lg:col-span-7 lg:order-2 order-1' : 'lg:col-span-7 lg:order-1 order-1'
                  }`}
                >
                  <div
                    className="w-full h-full bg-cover bg-center border-b-[3px] border-on-surface filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    style={{ backgroundImage: `url('${project.image}')` }}
                    aria-label={project.altText}
                  />
                  {/* Category label watermark */}
                  <div className="absolute bottom-3 left-3 bg-on-surface/90 text-surface font-code-sm text-[11px] px-2.5 py-1 border border-surface">
                    {project.categoryLabel}
                  </div>
                </div>

                {/* Content Card with Brutalist Overlap */}
                <div
                  className={`flex flex-col gap-5 sm:gap-6 bg-surface-container-lowest border-[3px] border-on-surface p-6 sm:p-8 shadow-[6px_6px_0px_#1b1b23] relative z-20 ${
                    isEven
                      ? 'lg:col-span-5 lg:order-1 order-2 lg:-mr-12'
                      : 'lg:col-span-5 lg:order-2 order-2 lg:-ml-12'
                  }`}
                >
                  {/* Top Bar */}
                  <div className="flex justify-between items-start">
                    <span className="font-code-label text-xs sm:text-sm font-bold text-primary bg-primary-fixed px-2.5 py-1 border-[2px] border-primary uppercase">
                      {project.categoryLabel}
                    </span>
                    <span className="font-display-hero text-5xl sm:text-6xl font-bold text-on-surface-variant opacity-20 leading-none">
                      {project.number}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface uppercase tracking-tight">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="font-body-lg text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {project.description}
                  </p>

                  {/* Meta Grid */}
                  <div className="grid grid-cols-2 gap-4 mt-2 font-code-sm text-xs uppercase">
                    <div>
                      <div className="text-on-surface-variant font-semibold">Role</div>
                      <div className="text-on-surface border-b-[2px] border-on-surface pb-0.5 inline-block font-bold">
                        {project.role}
                      </div>
                    </div>
                    <div>
                      <div className="text-on-surface-variant font-semibold">Year</div>
                      <div className="text-on-surface border-b-[2px] border-on-surface pb-0.5 inline-block font-bold">
                        {project.year}
                      </div>
                    </div>

                    <div className="col-span-2 mt-2">
                      <div className="text-on-surface-variant mb-2 font-semibold">Tech Stack</div>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech.name}
                            className={`px-2.5 py-1 text-xs font-bold border-[2px] ${
                              tech.variant === 'primary'
                                ? 'border-primary text-primary bg-primary-fixed'
                                : tech.variant === 'secondary'
                                ? 'border-secondary text-secondary bg-secondary-fixed'
                                : 'border-on-surface text-on-surface bg-surface'
                            }`}
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={project.githubUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-primary text-on-primary font-code-label text-xs sm:text-sm font-bold border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] flex items-center justify-center gap-2 uppercase transition-all"
                    >
                      <span>View Code</span>
                      <Code size={16} />
                    </a>

                    <a
                      href="#contact"
                      className="px-5 py-2.5 bg-secondary-container text-on-secondary-container font-code-label text-xs sm:text-sm font-bold border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] flex items-center justify-center gap-2 uppercase transition-all"
                    >
                      <span>Inquire</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded GitHub Contribution Activity Matrix */}
        <GithubGraph />
      </div>
    </section>
  );
};
