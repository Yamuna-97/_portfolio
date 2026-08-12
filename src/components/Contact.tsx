import React from 'react';
import { ArrowRight, Code2, Briefcase, Mail } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative w-full py-20 sm:py-28 bg-surface border-t-[3px] border-on-surface overflow-hidden">
      {/* Dotted Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 z-0" 
        style={{
          backgroundImage: 'radial-gradient(circle at center, #1b1b23 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Oversized Watermark */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.04] select-none">
        <span 
          className="font-display-hero text-on-surface whitespace-nowrap" 
          style={{ fontSize: '26vw', lineHeight: 1, transform: 'rotate(-10deg)' }}
        >
          05 / CONTACT
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-16 flex flex-col justify-center">
        {/* Header Section */}
        <div className="mb-16 sm:mb-20 relative">
          <div className="font-code-label text-xs sm:text-sm font-semibold text-on-surface-variant mb-4 border-b-[3px] border-on-surface inline-block pb-1">
            04 / CONNECT
          </div>

          <h2 
            className="font-display-hero text-5xl sm:text-7xl lg:text-8xl font-bold text-on-surface uppercase break-words tracking-tighter leading-none mb-6 relative z-10"
            style={{ textShadow: '3px 3px 0px #c7c4d7' }}
          >
            LET'S<br />BUILD<br />SOMETHING.
          </h2>

          <p className="font-headline-md text-base sm:text-xl text-on-surface-variant max-w-2xl bg-surface-container-highest inline-block p-4 sm:p-5 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] relative z-20 mt-2 md:-mt-6 md:ml-8 leading-snug">
            Have an interesting AI problem, research opportunity, or ambitious project? Let's connect and build systems that redefine performance.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full mt-6">
          {socialLinks.map((link) => {
            const IconComponent = link.icon === 'code' ? Code2 : link.icon === 'work' ? Briefcase : Mail;
            const hoverBg = link.variant === 'primary' 
              ? 'hover:bg-primary hover:text-on-primary' 
              : link.variant === 'secondary' 
              ? 'hover:bg-secondary-container' 
              : 'hover:bg-surface-container-highest';

            const badgeBg = link.variant === 'primary'
              ? 'bg-secondary-container text-on-surface group-hover:bg-on-surface group-hover:text-surface'
              : link.variant === 'secondary'
              ? 'bg-primary text-on-primary'
              : 'bg-tertiary text-on-tertiary';

            return (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`group block bg-surface border-[3px] border-on-surface p-6 sm:p-8 shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] ${hoverBg} transition-all duration-200 relative overflow-hidden`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <IconComponent size={100} className="text-on-surface group-hover:text-inherit" />
                </div>

                <div className="flex flex-col h-full justify-between relative z-10 min-h-[160px]">
                  <div className="mb-8">
                    <span className={`font-code-label text-xs px-2 py-1 border-[2px] border-on-surface group-hover:border-transparent inline-block mb-3 transition-colors font-bold ${badgeBg}`}>
                      {link.logTag}
                    </span>
                    <h3 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface group-hover:text-inherit transition-colors leading-tight">
                      {link.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between border-t-[3px] border-on-surface group-hover:border-current pt-4 transition-colors">
                    <span className="font-code-sm text-xs text-on-surface-variant group-hover:text-inherit uppercase font-semibold">
                      {link.subtitle}
                    </span>
                    <ArrowRight size={20} className="text-on-surface group-hover:text-inherit group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-16 sm:mt-20 border-t-[3px] border-on-surface pt-6 flex flex-wrap justify-between items-center gap-4 opacity-75">
          <span className="font-code-sm text-xs sm:text-sm text-on-surface uppercase font-bold tracking-wider">
            STATUS: AWAITING_INPUT // ALL_SYSTEMS_OPERATIONAL
          </span>

          <div className="h-3 w-32 bg-primary border-[2px] border-on-surface flex overflow-hidden shadow-[2px_2px_0px_#1b1b23]">
            <div className="h-full bg-secondary-container w-1/3 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};
