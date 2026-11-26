import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { NAV_PAGES, type PageId } from '../lib/theme';

interface FluidNavbarProps {
  activePage: PageId;
  smoothProgress: MotionValue<number>;
  onSelectPage: (page: PageId) => void;
}

export const FluidNavbar: React.FC<FluidNavbarProps> = ({
  activePage,
  smoothProgress,
  onSelectPage,
}) => {
  return (
    <header className="fluid-island-wrap">
      <nav className="fluid-island fluid-island--pages" aria-label="Primary Navigation">
        <button
          type="button"
          className="island-brand"
          onClick={() => onSelectPage('home')}
        >
          RUDY
        </button>

        <div className="island-page-links" role="tablist" aria-label="Portfolio sections">
          {NAV_PAGES.map((page) => {
            const active = activePage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`island-nav-link ${active ? 'is-active' : ''}`}
                onClick={() => onSelectPage(page.id)}
              >
                <span>{page.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          className="island-progress"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />
      </nav>
    </header>
  );
};
