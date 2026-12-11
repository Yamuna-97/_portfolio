import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import RotatingEarth from '@/components/ui/wireframe-dotted-globe';

interface EarthIntroProps {
  onComplete?: () => void;
}

export const EarthIntro: React.FC<EarthIntroProps> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);
  const completedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      if (exitTimerRef.current !== null) {
        clearTimeout(exitTimerRef.current);
      }
      document.body.style.overflow = '';
    };
  }, []);

  const handleExplore = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);

    exitTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, 450);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9999] w-screen h-screen min-h-screen flex flex-col items-center justify-center bg-surface select-none px-4 overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, #1b1b23 1px, transparent 0)',
        backgroundSize: '24px 24px',
      }}
    >
      <div
        className={`flex flex-col items-center justify-center gap-6 sm:gap-8 w-full max-w-2xl transition-all duration-500 ease-out ${
          isExiting ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        {/* Larger Unboxed Floating Wireframe Globe */}
        <RotatingEarth
          width={580}
          height={500}
          rotationSpeed={0.2}
          showControlsHint={true}
        />

        {/* Centered Neo-Brutalist Explore Button */}
        <button
          type="button"
          onClick={handleExplore}
          className="font-code-label text-sm sm:text-base font-bold bg-primary text-on-primary px-8 sm:px-10 py-3.5 sm:py-4 border-[3px] border-on-surface shadow-[6px_6px_0px_#1b1b23] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0px_#1b1b23] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all uppercase inline-flex items-center justify-center gap-2.5"
        >
          <span>[ EXPLORE</span>
          <ArrowRight size={18} className="stroke-[2.5]" />
          <span>]</span>
        </button>
      </div>
    </div>
  );
};
