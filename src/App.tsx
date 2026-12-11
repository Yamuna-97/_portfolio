import { useState } from 'react';
import { Cursor } from '@/components/ui/inverted-cursor';
import { BrutalistSnowfall } from './components/BrutalistSnowfall';
import { EarthIntro } from './components/EarthIntro';
import { TetrisIntro } from './components/TetrisIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [introStage, setIntroStage] = useState<'earth' | 'tetris' | 'done'>('earth');

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface flex flex-col selection:bg-secondary-container selection:text-on-surface w-full overflow-x-hidden">
      {/* Global Inverted Blend Cursor */}
      <Cursor size={60} />

      {/* Slow Neo-Brutalist Snowfall Overlay */}
      <BrutalistSnowfall />

      {/* Stage 1: Neo-Brutalist Earth Intro Animation (waits for Explore click) */}
      {introStage === 'earth' && (
        <EarthIntro onComplete={() => setIntroStage('tetris')} />
      )}

      {/* Stage 2: Full-Screen Tetris Intro Loader */}
      {introStage === 'tetris' && (
        <TetrisIntro duration={5000} onComplete={() => setIntroStage('done')} />
      )}

      {/* Top Fixed Brutalist Header */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content Sections */}
      <main id="top" className="flex-1 w-full pt-20 overflow-x-hidden">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
