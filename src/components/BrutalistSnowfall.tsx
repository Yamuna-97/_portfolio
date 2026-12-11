import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SnowfallCanvas } from 'react-snowfall';

/**
 * Generates crisp offscreen Neo-Brutalist geometric snowflake sprites
 * matching the portfolio's ink (#1b1b23), surface (#ffffff),
 * indigo (#4648d4 / #c0c1ff), and yellow (#fed01b) palette.
 */
function createBrutalistFlakeSprites(): HTMLCanvasElement[] {
  if (typeof document === 'undefined') return [];

  const size = 32;
  const sprites: HTMLCanvasElement[] = [];

  const makeCanvas = (draw: (ctx: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      draw(ctx);
    }
    return canvas;
  };

  // 1. Crisp 6-arm geometric snow star (ice-blue #c0c1ff with #1b1b23 ink outline)
  sprites.push(
    makeCanvas((ctx) => {
      ctx.translate(size / 2, size / 2);
      ctx.strokeStyle = '#1b1b23';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'square';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(0, 11);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.setTransform(1, 0, 0, 1, size / 2, size / 2);
      ctx.strokeStyle = '#c0c1ff';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 10);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
    }),
  );

  // 2. Crisp white geometric snow cross (+) with #1b1b23 ink outline
  sprites.push(
    makeCanvas((ctx) => {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1b1b23';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(12, 4);
      ctx.lineTo(20, 4);
      ctx.lineTo(20, 12);
      ctx.lineTo(28, 12);
      ctx.lineTo(28, 20);
      ctx.lineTo(20, 20);
      ctx.lineTo(20, 28);
      ctx.lineTo(12, 28);
      ctx.lineTo(12, 20);
      ctx.lineTo(4, 20);
      ctx.lineTo(4, 12);
      ctx.lineTo(12, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }),
  );

  // 3. Brutalist yellow diamond flake (#fed01b) with #1b1b23 ink outline
  sprites.push(
    makeCanvas((ctx) => {
      ctx.fillStyle = '#fed01b';
      ctx.strokeStyle = '#1b1b23';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(16, 4);
      ctx.lineTo(28, 16);
      ctx.lineTo(16, 28);
      ctx.lineTo(4, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }),
  );

  // 4. Primary indigo pixel square (#4648d4) with #1b1b23 ink outline
  sprites.push(
    makeCanvas((ctx) => {
      ctx.fillStyle = '#4648d4';
      ctx.strokeStyle = '#1b1b23';
      ctx.lineWidth = 2.5;
      ctx.fillRect(7, 7, 18, 18);
      ctx.strokeRect(7, 7, 18, 18);
    }),
  );

  return sprites;
}

export const BrutalistSnowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowfallRef = useRef<SnowfallCanvas | null>(null);

  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));

  const images = useMemo(() => createBrutalistFlakeSprites(), []);

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const snowflakeCount = window.innerWidth < 640 ? 32 : 56;
    const instance = new SnowfallCanvas(canvas, {
      images,
      snowflakeCount,
      radius: [10, 18],
      speed: [0.35, 0.85],
      wind: [-0.25, 0.35],
      rotationSpeed: [-0.35, 0.35],
      opacity: [0.6, 0.95],
      changeFrequency: 260,
    });

    // Pre-step simulation so slow-falling snowflakes are immediately distributed across the viewport
    const internalInstance = instance as unknown as {
      render?: (framesPassed?: number) => void;
    };
    if (typeof internalInstance.render === 'function') {
      for (let i = 0; i < 30; i++) {
        internalInstance.render(45);
      }
    }

    snowfallRef.current = instance;

    return () => {
      instance.pause();
      snowfallRef.current = null;
    };
  }, [images]);

  useEffect(() => {
    const instance = snowfallRef.current;
    if (!instance) return;

    const snowflakeCount = viewport.width < 640 ? 32 : 56;
    instance.updateConfig({ snowflakeCount });
  }, [viewport.width]);

  return (
    <canvas
      ref={canvasRef}
      width={viewport.width}
      height={viewport.height}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 10000,
        pointerEvents: 'none',
        backgroundColor: 'transparent',
      }}
    />
  );
};
