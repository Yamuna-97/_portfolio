import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { GithubGraph } from './GithubGraph';
import { ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'AI/ML' | 'Web'>('All');

  const filteredProjects = projects.filter(p => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  const p1 = projects.find(p => p.id === 'teamfinder') || projects[0];
  const p2 = projects.find(p => p.id === 'bird-detection') || projects[1];
  const p3 = projects.find(p => p.id === 'expense-tracker') || projects[2];
  const p4 = projects.find(p => p.id === 'farmer-buyer-marketplace') || projects[3];
  const p5 = projects.find(p => p.id === 'sentiment-analysis') || projects[4];

  return (
    <section id="work" className="relative w-full py-20 sm:py-24 bg-surface border-t-[3px] border-on-surface overflow-hidden scroll-mt-20">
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
        <section className="mb-16 md:mb-20">
          <div className="flex flex-col gap-4">
            <div className="font-code-label text-xs sm:text-sm text-primary uppercase font-bold tracking-widest bg-primary-fixed inline-block px-3 py-1 border-[3px] border-on-surface shadow-[4px_4px_0px_#1b1b23] self-start transform -rotate-1">
              // ARCHIVE_SERIES_V3.1
            </div>

            <h2 className="font-display-hero text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-on-surface border-l-[10px] sm:border-l-[14px] border-primary pl-4 sm:pl-6 tracking-tighter leading-none">
              SELECTED WORK
            </h2>

            <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mt-4">
              A collection of engineering projects focused on robust architecture, intelligent systems, and scalable full-stack solutions.
            </p>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-4">
              {(['All', 'AI/ML', 'Web'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 font-code-label text-xs sm:text-sm uppercase font-bold transition-all border-[3px] border-on-surface ${
                    filter === cat
                      ? 'bg-secondary-container text-on-surface shadow-[4px_4px_0px_#1b1b23]'
                      : 'bg-surface text-on-surface hover:bg-surface-container-highest shadow-[2px_2px_0px_#1b1b23] hover:translate-x-[1px] hover:translate-y-[1px]'
                  }`}
                >
                  {cat === 'All' ? '[ ALL PROJECTS ]' : `[ ${cat} ]`}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Projects Grid */}
        {filter === 'All' ? (
          /* Balanced Neo-Brutalist Layout */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter pb-16">
            {/* Project 01: TeamFinder (Full-width banner) */}
            {p1 && (
              <article className="col-span-1 md:col-span-12 border-[3px] border-on-surface shadow-[8px_8px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col md:flex-row overflow-hidden group transition-all duration-300">
                <div className="absolute top-0 left-0 bg-secondary-container text-on-surface font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {p1.number}
                </div>

                <div className="w-full md:w-1/2 p-6 sm:p-10 pt-16 sm:pt-16 flex flex-col justify-between border-b-[3px] md:border-b-0 md:border-r-[3px] border-on-surface">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p1.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className={`border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold ${
                            tag.variant === 'primary'
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface text-on-surface'
                          }`}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline-lg text-3xl sm:text-5xl font-bold text-on-surface mb-4 uppercase tracking-tight">
                      {p1.title}
                    </h3>

                    <p className="font-body-md text-base text-on-surface-variant mb-6 leading-relaxed">
                      {p1.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {p1.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-xs font-bold px-2.5 py-1 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={p1.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-code-label text-xs sm:text-sm font-bold bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed uppercase transition-colors"
                    >
                      <span>VIEW CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>

                <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto bg-surface-variant relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={p1.image}
                    alt={p1.altText || p1.title}
                    loading="lazy"
                  />
                </div>
              </article>
            )}

            {/* Project 02: Bird Detection on Power Transmission Lines (7 cols) */}
            {p2 && (
              <article className="col-span-1 md:col-span-7 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col justify-between overflow-hidden group transition-all duration-300">
                <div className="absolute top-0 left-0 bg-primary text-on-primary font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {p2.number}
                </div>

                <div className="h-60 sm:h-72 border-b-[3px] border-on-surface bg-surface-variant relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={p2.image}
                    alt={p2.altText || p2.title}
                    loading="lazy"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p2.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className="border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold bg-surface text-on-surface"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mb-3 uppercase tracking-tight leading-tight">
                      {p2.title}
                    </h3>

                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                      {p2.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p2.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-[11px] font-bold px-2 py-0.5 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    <a
                      href={p2.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-code-label text-xs sm:text-sm font-bold text-on-surface uppercase group-hover:text-primary transition-colors self-start bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed"
                    >
                      <span>VIEW CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </article>
            )}

            {/* Project 03: Expense Tracker with LIVE DEMO (5 cols) */}
            {p3 && (
              <article className="col-span-1 md:col-span-5 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col overflow-hidden group transition-all duration-300">
                <div className="absolute top-0 left-0 bg-tertiary-container text-on-tertiary-container font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {p3.number}
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between pt-16 sm:pt-20">
                  <div>
                    <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mb-3 uppercase tracking-tight leading-tight">
                      {p3.title}
                    </h3>

                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-5 leading-relaxed">
                      {p3.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p3.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className="border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold bg-surface text-on-surface"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p3.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-[11px] font-bold px-2 py-0.5 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-6 mt-auto">
                    {p3.demoUrl && p3.demoUrl !== '#' && (
                      <a
                        href={p3.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-4 py-2 border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#1b1b23] transition-all uppercase"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink size={15} />
                      </a>
                    )}

                    <a
                      href={p3.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold text-on-surface uppercase bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed transition-colors"
                    >
                      <span>CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>

                <div className="h-48 sm:h-52 border-t-[3px] border-on-surface bg-surface-variant relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={p3.image}
                    alt={p3.altText || p3.title}
                    loading="lazy"
                  />
                </div>
              </article>
            )}

            {/* Project 04: Farmer-Buyer Direct Marketplace (6 cols) */}
            {p4 && (
              <article className="col-span-1 md:col-span-6 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col justify-between overflow-hidden group transition-all duration-300">
                <div className="absolute top-0 left-0 bg-primary-container text-on-primary-container font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {p4.number}
                </div>

                <div className="h-56 sm:h-64 border-b-[3px] border-on-surface bg-surface-variant relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={p4.image}
                    alt={p4.altText || p4.title}
                    loading="lazy"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p4.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className={`border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold ${
                            tag.variant === 'primary'
                              ? 'bg-surface text-primary'
                              : 'bg-surface text-on-surface'
                          }`}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface mb-3 uppercase tracking-tight">
                      {p4.title}
                    </h3>

                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                      {p4.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p4.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-[11px] font-bold px-2 py-0.5 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    <a
                      href={p4.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-code-label text-xs sm:text-sm font-bold text-on-surface uppercase group-hover:text-primary transition-colors bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed"
                    >
                      <span>VIEW CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </article>
            )}

            {/* Project 05: Product Review Sentiment Analysis with LIVE DEMO (6 cols) */}
            {p5 && (
              <article className="col-span-1 md:col-span-6 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col justify-between overflow-hidden group transition-all duration-300">
                <div className="absolute top-0 left-0 bg-secondary-container text-on-secondary-fixed font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {p5.number}
                </div>

                <div className="h-56 sm:h-64 border-b-[3px] border-on-surface bg-surface-variant relative overflow-hidden">
                  <img
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={p5.image}
                    alt={p5.altText || p5.title}
                    loading="lazy"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p5.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className={`border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold ${
                            tag.variant === 'primary'
                              ? 'bg-surface text-primary'
                              : 'bg-surface text-on-surface'
                          }`}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mb-3 uppercase tracking-tight leading-tight">
                      {p5.title}
                    </h3>

                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                      {p5.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p5.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-[11px] font-bold px-2 py-0.5 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    {p5.demoUrl && p5.demoUrl !== '#' && (
                      <a
                        href={p5.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-4 py-2 border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#1b1b23] transition-all uppercase"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink size={15} />
                      </a>
                    )}

                    <a
                      href={p5.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold text-on-surface uppercase bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed transition-colors"
                    >
                      <span>CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </article>
            )}
          </div>
        ) : (
          /* Filtered Card List */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-16">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] bg-surface-container-lowest relative flex flex-col overflow-hidden group transition-all duration-300"
              >
                <div className="absolute top-0 left-0 bg-secondary-container text-on-secondary-fixed font-code-label text-xs sm:text-sm font-bold px-4 py-2 border-r-[3px] border-b-[3px] border-on-surface z-10">
                  {project.number}
                </div>

                {project.image && (
                  <div className="h-56 sm:h-64 border-b-[3px] border-on-surface bg-surface-variant relative overflow-hidden">
                    <img
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                      src={project.image}
                      alt={project.altText || project.title}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className={`p-6 sm:p-8 flex-1 flex flex-col justify-between ${!project.image ? 'pt-16' : ''}`}>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags?.map((tag) => (
                        <span
                          key={tag.name}
                          className={`border-[2px] border-on-surface px-2.5 py-1 font-code-sm text-xs uppercase font-bold ${
                            tag.variant === 'primary'
                              ? 'bg-surface text-primary'
                              : 'bg-surface text-on-surface'
                          }`}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mb-3 uppercase tracking-tight leading-tight">
                      {project.title}
                    </h3>

                    <p className="font-body-md text-sm sm:text-base text-on-surface-variant mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack?.map((tech) => (
                        <span
                          key={tech.name}
                          className="font-code-sm text-[11px] font-bold px-2 py-0.5 border border-on-surface/50 bg-surface-container-low"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    {project.demoUrl && project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold bg-primary text-on-primary px-4 py-2 border-[2px] border-on-surface shadow-[3px_3px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#1b1b23] transition-all uppercase"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink size={15} />
                      </a>
                    )}

                    <a
                      href={project.githubUrl || 'https://github.com/Yamuna-97'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-code-label text-xs sm:text-sm font-bold text-on-surface uppercase bg-surface border-[2px] border-on-surface px-4 py-2 shadow-[2px_2px_0px_#1b1b23] hover:bg-primary-fixed transition-colors"
                    >
                      <span>CODE</span>
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Embedded GitHub Activity Matrix */}
        <div className="pt-8">
          <GithubGraph />
        </div>
      </div>
    </section>
  );
};
