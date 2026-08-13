import React, { useState, useEffect } from 'react';
import TetrisLoading from './ui/tetris-loader';

interface TetrisIntroProps {
  duration?: number; // duration in milliseconds before fade out (default: 5000ms)
  onComplete?: () => void;
}

// Exact loading text sequence requested
const TEXT_FRAMES = [
  'loading',
  'loading.',
  'loading..',
  'loading...',
];

export const TetrisIntro: React.FC<TetrisIntroProps> = ({ 
  duration = 5000,
  onComplete 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);

  // Animated loading text loop (350ms per state)
  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % TEXT_FRAMES.length);
    }, 350);

    return () => clearInterval(timer);
  }, []);

  // Overall intro timer & smooth fade-out
  useEffect(() => {
    // Prevent background scrolling while intro is active
    document.body.style.overflow = 'hidden';

    // Start fade out after duration
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, duration);

    // Remove from DOM after fade transition completes (700ms)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
      if (onComplete) {
        onComplete();
      }
    }, duration + 700);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = '';
    };
  }, [duration, onComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] w-screen h-screen min-h-screen flex flex-col items-center justify-center bg-surface transition-opacity duration-700 ease-out select-none px-4 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, #1b1b23 1px, transparent 0)',
        backgroundSize: '24px 24px'
      }}
    >
      {/* Medium Neo-Brutalist Container */}
      <div className="relative border-[3px] border-on-surface bg-surface-container-lowest p-6 sm:p-7 shadow-[8px_8px_0px_#1b1b23] sm:shadow-[12px_12px_0px_#1b1b23] flex flex-col items-center justify-center w-full max-w-[260px] sm:max-w-[290px] my-auto">
        {/* Medium Centered Tetris Grid */}
        <div className="flex justify-center w-full">
          <TetrisLoading size="md" speed="normal" showLoadingText={false} />
        </div>

        {/* Animated Loading Text with comfortable spacing */}
        <p className="font-mono text-base sm:text-lg font-bold text-on-surface lowercase tracking-widest mt-5 sm:mt-6 h-7 text-center">
          {TEXT_FRAMES[frameIndex]}
        </p>
      </div>
    </div>
  );
};
