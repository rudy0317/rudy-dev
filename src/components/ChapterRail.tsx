import React from 'react';
import { CHAPTERS } from '../lib/theme';

interface ChapterRailProps {
  activeChapter: number;
  onSelectChapter: (idx: number) => void;
}

export const ChapterRail: React.FC<ChapterRailProps> = ({ activeChapter, onSelectChapter }) => {
  return (
    <aside className="chapter-rail" aria-label="Chapter Index">
      {CHAPTERS.map((ch, idx) => (
        <button
          key={ch.id}
          type="button"
          aria-current={activeChapter === idx ? 'location' : undefined}
          onClick={() => onSelectChapter(idx)}
          className={`rail-dot-btn ${activeChapter === idx ? 'is-active' : ''}`}
        >
          <span className="rail-dot-line" aria-hidden="true" />
          <span className="rail-dot-label tabular-nums">
            {ch.index} {ch.label}
          </span>
        </button>
      ))}
    </aside>
  );
};
