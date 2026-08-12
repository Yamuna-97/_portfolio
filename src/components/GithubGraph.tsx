import React, { useState, useMemo } from 'react';

export const GithubGraph: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<{ count: number; date: string } | null>(null);

  // Generate deterministic realistic contribution data (52 weeks x 7 days)
  const contributionGrid = useMemo(() => {
    const cols = 52;
    const rows = 7;
    const grid = [];
    const colorClasses = [
      'bg-surface-variant',
      'bg-primary-fixed',
      'bg-primary',
      'bg-on-primary-fixed'
    ];

    // Seeded random generation for realistic commit distribution
    for (let c = 0; c < cols; c++) {
      const colDays = [];
      for (let r = 0; r < rows; r++) {
        const dayIndex = c * 7 + r;
        const pseudoRandom = Math.sin(dayIndex * 12.9898 + 78.233) * 43758.5453;
        const normalized = pseudoRandom - Math.floor(pseudoRandom);
        
        let level = 0;
        let count = 0;

        if (normalized > 0.85) {
          level = 3;
          count = Math.floor(normalized * 12) + 5;
        } else if (normalized > 0.65) {
          level = 2;
          count = Math.floor(normalized * 6) + 3;
        } else if (normalized > 0.4) {
          level = 1;
          count = Math.floor(normalized * 3) + 1;
        }

        const date = new Date(2024, 0, dayIndex + 1);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        colDays.push({
          level,
          count,
          dateStr,
          colorClass: colorClasses[level]
        });
      }
      grid.push(colDays);
    }
    return grid;
  }, []);

  return (
    <div className="w-full bg-surface-container-highest border-[3px] border-on-surface p-6 sm:p-8 shadow-[8px_8px_0px_#1b1b23] mt-16 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute -right-6 -bottom-8 font-display-hero text-8xl sm:text-9xl font-bold text-on-surface opacity-10 select-none z-0 pointer-events-none">
        GIT
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8 border-b-[3px] border-on-surface pb-4">
        <div>
          <h3 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface uppercase tracking-tighter">
            Commit History
          </h3>
          <p className="font-code-label text-xs sm:text-sm text-on-surface-variant mt-1.5 uppercase font-semibold">
            Tracking Open Source Contributions // 2024
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 font-code-sm text-xs uppercase bg-surface border-[2px] border-on-surface px-3 py-1.5 shadow-[4px_4px_0px_#1b1b23]">
          <span className="text-on-surface-variant font-medium">Less</span>
          <div className="flex items-center gap-1">
            <div className="w-3.5 h-3.5 bg-surface-variant border border-on-surface" />
            <div className="w-3.5 h-3.5 bg-primary-fixed border border-on-surface" />
            <div className="w-3.5 h-3.5 bg-primary border border-on-surface" />
            <div className="w-3.5 h-3.5 bg-on-primary-fixed border border-on-surface" />
          </div>
          <span className="text-on-surface-variant font-medium">More</span>
        </div>
      </div>

      {/* Contribution Grid Container */}
      <div className="relative z-10 w-full overflow-x-auto pb-4 custom-scrollbar">
        <div className="min-w-[760px] flex gap-1 justify-between">
          {contributionGrid.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-1">
              {col.map((day, rIdx) => (
                <div
                  key={`${cIdx}-${rIdx}`}
                  onMouseEnter={() => setHoveredCell({ count: day.count, date: day.dateStr })}
                  onMouseLeave={() => setHoveredCell(null)}
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 border border-on-surface/30 hover:border-on-surface hover:scale-125 hover:z-20 transition-all cursor-pointer ${day.colorClass}`}
                  title={`${day.count} contributions on ${day.dateStr}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip info / Metrics Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 z-10 relative font-code-sm text-xs sm:text-sm uppercase">
        <div className="flex flex-wrap gap-3">
          <div className="px-3.5 py-2 border-[2px] border-on-surface bg-surface flex items-center gap-2 shadow-[2px_2px_0px_#1b1b23]">
            <span className="text-on-surface-variant font-semibold">Total Commits:</span>
            <span className="text-primary font-bold">1,248</span>
          </div>

          <div className="px-3.5 py-2 border-[2px] border-on-surface bg-surface flex items-center gap-2 shadow-[2px_2px_0px_#1b1b23]">
            <span className="text-on-surface-variant font-semibold">Longest Streak:</span>
            <span className="text-secondary font-bold">42 Days</span>
          </div>

          <div className="px-3.5 py-2 border-[2px] border-on-surface bg-surface flex items-center gap-2 shadow-[2px_2px_0px_#1b1b23]">
            <span className="text-on-surface-variant font-semibold">Repositories:</span>
            <span className="text-on-surface font-bold">18 Active</span>
          </div>
        </div>

        {hoveredCell && (
          <div className="font-mono text-xs px-3 py-1.5 bg-on-surface text-surface-container-lowest border-[2px] border-primary font-semibold">
            {hoveredCell.count} commits on {hoveredCell.date}
          </div>
        )}
      </div>
    </div>
  );
};
