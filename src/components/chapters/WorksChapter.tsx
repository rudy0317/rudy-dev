import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, resolveAsset, sectionReveal, type LightboxState } from '../../lib/theme';
import { ParallaxBox, SafeImage } from '../Icons';

interface WorksChapterProps {
  isDesktop: boolean;
  selectedProjectIdx: number;
  setSelectedProjectIdx: React.Dispatch<React.SetStateAction<number>>;
  selectedProjectImgIdx: number;
  setSelectedProjectImgIdx: React.Dispatch<React.SetStateAction<number>>;
  onOpenLightbox: (state: LightboxState) => void;
  sectionRef: (el: HTMLElement | null) => void;
}

export const WorksChapter: React.FC<WorksChapterProps> = ({
  isDesktop,
  selectedProjectIdx,
  setSelectedProjectIdx,
  selectedProjectImgIdx,
  setSelectedProjectImgIdx,
  onOpenLightbox,
  sectionRef,
}) => {
  const activeProject = PORTFOLIO_DATA.projects[selectedProjectIdx];
  const projectImages = activeProject.images ?? [];
  const activeProjectImage = projectImages[selectedProjectImgIdx] ?? projectImages[0] ?? '';

  return (
    <motion.section
      id="works"
      ref={sectionRef}
      className="chapter-section"
      {...sectionReveal}
    >
      <ParallaxBox
        speed={-0.75}
        enabled={isDesktop}
        className="chapter-watermark tabular-nums"
      >
        02
      </ParallaxBox>
      <div className="stage-container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
          }}
        >
          <h2 className="display-h2">Field &amp; Software Works</h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Select Project">
            {PORTFOLIO_DATA.projects.map((proj, idx) => {
              const active = idx === selectedProjectIdx;
              return (
                <button
                  key={proj.title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedProjectIdx(idx)}
                  className="tab-pill-btn tabular-nums"
                >
                  {active && (
                    <motion.span
                      layoutId="works-tab-bg"
                      className="tab-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="tab-pill-label">
                    0{idx + 1} · {proj.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bento-grid">
          <ParallaxBox speed={-0.6} enabled={isDesktop} className="bezel-outer span-7">
            <div
              className="bezel-inner"
              style={{
                padding: 'clamp(24px, 3vw, 40px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: FLUID_EASE }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 24,
                    height: '100%',
                  }}
                >
                  <div>
                    <div
                      className="tabular-nums"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        letterSpacing: '0.12em',
                        color: 'var(--text-muted)',
                        marginBottom: 14,
                      }}
                    >
                      <span>{activeProject.period}</span>
                      <span>{activeProject.location}</span>
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.45rem, 2.4vw, 2rem)',
                        fontWeight: 500,
                        lineHeight: 1.18,
                        marginBottom: 18,
                      }}
                    >
                      {activeProject.title}
                    </h3>
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        color: 'var(--text-secondary)',
                        fontSize: '0.96rem',
                      }}
                    >
                      {activeProject.description.map((line) => (
                        <li key={line} style={{ display: 'flex', gap: 10 }}>
                          <span style={{ color: 'var(--accent-indigo)' }} aria-hidden="true">—</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {activeProject.tech.map((t) => (
                      <span key={t} className="skill-chip skill-chip--support">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ParallaxBox>

          <ParallaxBox speed={0.85} enabled={isDesktop} className="bezel-outer span-5">
            <div className="bezel-inner" style={{ display: 'flex', flexDirection: 'column' }}>
              <button
                type="button"
                className="evidence-trigger"
                aria-label={`Inspect field evidence for ${activeProject.title} (${selectedProjectImgIdx + 1} of ${projectImages.length})`}
                onClick={() => {
                  if (projectImages.length > 0) {
                    onOpenLightbox({
                      images: projectImages.map(resolveAsset),
                      index: selectedProjectImgIdx,
                      title: activeProject.title,
                    });
                  }
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProject.title}-${selectedProjectImgIdx}`}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: FLUID_EASE }}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <SafeImage
                      src={resolveAsset(activeProjectImage)}
                      alt={`${activeProject.title} — evidence ${selectedProjectImgIdx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: 340,
                        maxHeight: 420,
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="evidence-badge tabular-nums">
                  INSPECT {projectImages.length > 1 ? `${selectedProjectImgIdx + 1}/${projectImages.length} ` : ''}↗
                </span>
              </button>

              {projectImages.length > 1 && (
                <div className="gallery-switcher">
                  <span
                    className="tabular-nums"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--text-muted)',
                    }}
                  >
                    FIELD PHOTOS ({projectImages.length})
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {projectImages.map((_, imgIdx) => (
                      <button
                        key={imgIdx}
                        type="button"
                        aria-pressed={imgIdx === selectedProjectImgIdx}
                        className={`gallery-pill tabular-nums ${imgIdx === selectedProjectImgIdx ? 'is-active' : ''}`}
                        onClick={() => setSelectedProjectImgIdx(imgIdx)}
                      >
                        0{imgIdx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ParallaxBox>
        </div>
      </div>
    </motion.section>
  );
};
