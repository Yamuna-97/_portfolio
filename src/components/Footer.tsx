import React from 'react';
import { Terminal, ExternalLink, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface border-t-[3px] border-on-surface py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          {/* Left info */}
          <div className="space-y-3">
            <div className="font-headline-md text-2xl sm:text-3xl font-bold tracking-tighter text-on-surface">
              YAMUNA.K
            </div>
            <p className="font-code-label text-xs sm:text-sm text-on-surface-variant max-w-sm uppercase font-semibold leading-relaxed">
              DESIGNING SYSTEMS, ARCHITECTING EXPERIENCES, DEBUGGING THE FUTURE.
            </p>
          </div>

          {/* Right actions and copyright */}
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-3">
              <a
                href="#skills"
                aria-label="Terminal capabilities"
                className="p-2.5 border-[2px] border-on-surface bg-surface hover:bg-secondary-container shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all"
              >
                <Terminal size={18} />
              </a>

              <a
                href="https://github.com/Yamuna-97"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub external link"
                className="p-2.5 border-[2px] border-on-surface bg-surface hover:bg-secondary-container shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all"
              >
                <ExternalLink size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/yamuna-kathirvel-5b7738326"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn external link"
                className="p-2.5 border-[2px] border-on-surface bg-surface hover:bg-secondary-container shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all"
              >
                <ExternalLink size={18} />
              </a>

              <a
                href="mailto:yamunak972006@gmail.com"
                aria-label="Email contact"
                className="p-2.5 border-[2px] border-on-surface bg-surface hover:bg-secondary-container shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all"
              >
                <Mail size={18} />
              </a>

              <button
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="p-2.5 border-[2px] border-on-surface bg-primary text-on-primary shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] transition-all"
              >
                <ArrowUp size={18} />
              </button>
            </div>

            <div className="font-code-sm text-xs text-on-surface-variant uppercase font-semibold tracking-wider">
              © 2024 PORTFOLIO_V4.0 // ALL_RIGHTS_RESERVED
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
