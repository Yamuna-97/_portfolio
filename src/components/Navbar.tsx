import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About', path: '#about' },
    { id: 'education', label: 'Education', path: '#education' },
    { id: 'experience', label: 'Experience', path: '#experience' },
    { id: 'work', label: 'Work', path: '#work' },
    { id: 'skills', label: 'Skills', path: '#skills' },
    { id: 'contact', label: 'Contact', path: '#contact' },
  ];

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['contact', 'skills', 'work', 'experience', 'education', 'about'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string, path: string) => {
    e.preventDefault();
    setActiveSection(id);
    setMobileMenuOpen(false);

    if (id === 'about' && window.scrollY < 400) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(path);
    if (target) {
      const headerOffset = 76;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface border-b-[3px] border-on-surface">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('about');
          }}
          className="font-headline-md text-2xl md:text-3xl font-bold text-on-surface tracking-tighter hover:opacity-80 transition-opacity"
        >
          YAMUNA.K
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.id, item.path)}
                className={`font-code-label text-sm uppercase px-3 py-1 border-[3px] transition-all font-semibold ${isActive
                    ? 'border-on-surface bg-secondary-container text-on-surface shadow-[4px_4px_0px_#1b1b23]'
                    : 'border-transparent text-on-surface hover:border-on-surface hover:bg-surface-container-highest'
                  }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Avatar Icon */}
          <div className="w-8 h-8 rounded-full overflow-hidden border-[2px] border-on-surface shadow-[2px_2px_0px_#1b1b23] ml-2 flex-shrink-0">
            <img src="/profile.jpg" alt="Yamuna K" className="w-full h-full object-cover object-top" />
          </div>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 border-[3px] border-on-surface bg-primary text-on-primary shadow-[4px_4px_0px_#1b1b23] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1b1b23] active:shadow-none transition-all"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b-[3px] border-on-surface p-4 flex flex-col gap-3 shadow-[0_10px_0px_rgba(27,27,35,0.1)]">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.id, item.path)}
                className={`font-code-label text-sm uppercase p-3 border-[3px] border-on-surface font-semibold flex items-center justify-between ${isActive
                    ? 'bg-secondary-container text-on-surface shadow-[4px_4px_0px_#1b1b23]'
                    : 'bg-surface hover:bg-surface-container-highest shadow-[2px_2px_0px_#1b1b23]'
                  }`}
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
