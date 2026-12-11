import React, { useEffect, useRef } from 'react';

interface InteractiveDotGridProps {
  spacing?: number;
  dotRadius?: number;
  baseAlpha?: number;
  highlightColor?: string;
  dotColor?: string;
  influenceRadius?: number;
  repelStrength?: number;
  parallaxStrength?: number;
  className?: string;
}

interface DotState {
  homeX: number;
  homeY: number;
  ox: number;
  oy: number;
  energy: number;
}

export const InteractiveDotGrid: React.FC<InteractiveDotGridProps> = ({
  spacing = 24,
  dotRadius = 1.25,
  baseAlpha = 0.85,
  dotColor = '#1b1b23',
  highlightColor = '#4648d4',
  influenceRadius = 150,
  repelStrength = 18,
  parallaxStrength = 10,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: DotState[] = [];
    let rafId: number | null = null;
    let isVisible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      parallaxX: 0,
      parallaxY: 0,
      targetParallaxX: 0,
      targetParallaxY: 0,
    };

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const pad = spacing;
      for (let y = -pad; y <= height + pad; y += spacing) {
        for (let x = -pad; x <= width + pad; x += spacing) {
          dots.push({
            homeX: x,
            homeY: y,
            ox: 0,
            oy: 0,
            energy: 0,
          });
        }
      }
    };

    const drawStaticOrStep = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.parallaxX += (pointer.targetParallaxX - pointer.parallaxX) * 0.1;
      pointer.parallaxY += (pointer.targetParallaxY - pointer.parallaxY) * 0.1;

      let stillMoving =
        Math.abs(pointer.targetParallaxX - pointer.parallaxX) > 0.03 ||
        Math.abs(pointer.targetParallaxY - pointer.parallaxY) > 0.03;

      const infSq = influenceRadius * influenceRadius;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const baseX = dot.homeX + pointer.parallaxX;
        const baseY = dot.homeY + pointer.parallaxY;

        let targetOx = 0;
        let targetOy = 0;
        let targetEnergy = 0;

        if (pointer.active) {
          const dx = baseX - pointer.x;
          const dy = baseY - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < infSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / influenceRadius;
            const force = falloff * falloff;
            targetOx = (dx / dist) * force * repelStrength;
            targetOy = (dy / dist) * force * repelStrength;
            targetEnergy = force;
          }
        }

        dot.ox += (targetOx - dot.ox) * 0.18;
        dot.oy += (targetOy - dot.oy) * 0.18;
        dot.energy += (targetEnergy - dot.energy) * 0.18;

        if (
          Math.abs(targetOx - dot.ox) > 0.03 ||
          Math.abs(targetOy - dot.oy) > 0.03 ||
          Math.abs(dot.ox) > 0.03 ||
          Math.abs(dot.oy) > 0.03 ||
          dot.energy > 0.01
        ) {
          stillMoving = true;
        }

        const drawX = baseX + dot.ox;
        const drawY = baseY + dot.oy;

        if (drawX < -8 || drawX > width + 8 || drawY < -8 || drawY > height + 8) {
          continue;
        }

        const r = dotRadius + dot.energy * 2.1;

        if (dot.energy > 0.05) {
          // Base dot + energetic indigo accent dot
          ctx.globalAlpha = Math.min(1, baseAlpha + dot.energy * (1 - baseAlpha));
          ctx.fillStyle = dot.energy > 0.2 ? highlightColor : dotColor;
        } else {
          ctx.globalAlpha = baseAlpha;
          ctx.fillStyle = dotColor;
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (stillMoving && isVisible) {
        rafId = requestAnimationFrame(drawStaticOrStep);
      } else {
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null && isVisible) {
        rafId = requestAnimationFrame(drawStaticOrStep);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      // Update subtle parallax even when pointer is near the section
      const normX = Math.max(-0.5, Math.min(0.5, localX / Math.max(1, rect.width) - 0.5));
      const normY = Math.max(-0.5, Math.min(0.5, localY / Math.max(1, rect.height) - 0.5));
      pointer.targetParallaxX = -normX * parallaxStrength;
      pointer.targetParallaxY = -normY * parallaxStrength;

      const withinPadding =
        localX >= -influenceRadius &&
        localX <= rect.width + influenceRadius &&
        localY >= -influenceRadius &&
        localY <= rect.height + influenceRadius;

      if (withinPadding) {
        pointer.x = localX;
        pointer.y = localY;
        pointer.active = true;
      } else {
        pointer.active = false;
      }

      scheduleFrame();
    };

    const handleMouseLeaveWindow = () => {
      pointer.active = false;
      pointer.targetParallaxX = 0;
      pointer.targetParallaxY = 0;
      scheduleFrame();
    };

    const handleResize = () => {
      buildGrid();
      drawStaticOrStep();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          scheduleFrame();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0 },
    );

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            handleResize();
          })
        : null;

    observer.observe(canvas);
    resizeObserver?.observe(canvas);
    buildGrid();
    drawStaticOrStep();

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveWindow);
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveWindow);
      window.removeEventListener('resize', handleResize);
    };
  }, [spacing, dotRadius, baseAlpha, dotColor, highlightColor, influenceRadius, repelStrength, parallaxStrength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none z-0 ${className}`}
    />
  );
};
