import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, getRoleTag, resolveAsset, sectionReveal, type LightboxState } from '../../lib/theme';
import { ArrowUpRightThin, ParallaxBox, SafeImage } from '../Icons';
import { OrgBadge } from '../OrgBadge';

interface ExperienceChapterProps {
  isDesktop: boolean;
  selectedExpIdx: number;
  setSelectedExpIdx: React.Dispatch<React.SetStateAction<number>>;
  expDetailRef: React.RefObject<HTMLDivElement | null>;
  onOpenLightbox: (state: LightboxState) => void;
  sectionRef: (el: HTMLElement | null) => void;
}

export const ExperienceChapter: React.FC<ExperienceChapterProps> = ({
  isDesktop,
  selectedExpIdx,
  setSelectedExpIdx,
  expDetailRef,
  onOpenLightbox,
  sectionRef,
}) => {
  const activeExp = PORTFOLIO_DATA.experience[selectedExpIdx];

  return (
    <motion.section
      id="field"
      ref={sectionRef}
      className="chapter-section"
      {...sectionReveal}
    >
      <ParallaxBox
        speed={-0.75}
        enabled={isDesktop}
        className="chapter-watermark tabular-nums"
      >
        03
      </ParallaxBox>
      <div className="stage-container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 16,
          }}
        >
          <div>
            <div className="identity-stamp" style={{ marginBottom: 8 }}>
              <span>CAREER TIMELINE</span>
              <span aria-hidden="true">·</span>
              <span>TELECOM &amp; FULLSTACK</span>
            </div>
            <h2 className="display-h2">{PORTFOLIO_DATA.labels.expTitle}</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', maxWidth: '46ch' }}>
            {PORTFOLIO_DATA.labels.expSub}
          </p>
        </div>

        <div className="split-grid" style={{ alignItems: 'stretch' }}>
          {/* Interactive Numbered Vertical Stepper in Soft Cloud Container */}
          <ParallaxBox speed={-0.6} enabled={isDesktop} className="surface-cloud">
            <div
              style={{
                padding: 'clamp(24px, 3vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
              }}
            >
              <div className="timeline-list" role="group" aria-label="Select Role">
                {PORTFOLIO_DATA.experience.map((exp, idx) => {
                  const active = idx === selectedExpIdx;
                  const isLast = idx === PORTFOLIO_DATA.experience.length - 1;
                  const tag = getRoleTag(exp.role, exp.company);

                  return (
                    <div
                      key={`${exp.company}-${exp.role}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedExpIdx(idx);
                        if (!isDesktop) {
                          requestAnimationFrame(() =>
                            expDetailRef.current?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            })
                          );
                        }
                      }}
                      onMouseEnter={() => {
                        if (isDesktop) setSelectedExpIdx(idx);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedExpIdx(idx);
                        }
                      }}
                      className={`timeline-step ${active ? 'is-active' : 'is-dimmed'}`}
                    >
                      {!isLast && <div className="timeline-line" aria-hidden="true" />}

                      <div className="timeline-node tabular-nums">{idx + 1}</div>

                      <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 12,
                            rowGap: 6,
                          }}
                        >
                          <OrgBadge name={exp.company} role={exp.role} />
                          <span
                            style={{
                              flex: '1 1 140px',
                              minWidth: 0,
                              fontSize: '0.93rem',
                              fontWeight: 600,
                              color: 'var(--text-primary)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {exp.company}
                          </span>
                          <span className="timeline-period-pill tabular-nums">
                            {exp.period}
                          </span>
                        </div>

                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            marginTop: 8,
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {exp.role}
                        </h3>

                        <div
                          style={{
                            marginTop: 6,
                            display: 'flex',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 8,
                            fontSize: '0.78rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <span>{exp.location}</span>
                          <span aria-hidden="true">•</span>
                          <span className="timeline-tag-pill">{tag}</span>
                          {exp.images && exp.images.length > 0 && (
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.68rem',
                                color: 'var(--accent-emerald)',
                              }}
                            >
                              ● Photo Evidence
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  borderTop: '1px dashed rgba(255, 255, 255, 0.14)',
                  paddingTop: 12,
                  marginTop: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-muted)',
                }}
              >
                <span>
                  {isDesktop ? 'HOVER OR CLICK NODE TO INSPECT' : 'TAP ROLE TO VIEW DETAILS ↓'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedExpIdx((prev) => (prev + 1) % PORTFOLIO_DATA.experience.length)
                  }
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-indigo)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    cursor: 'pointer',
                  }}
                >
                  NEXT ROLE →
                </button>
              </div>
            </div>
          </ParallaxBox>

          {/* Active Role Detail & Field Evidence Showcase */}
          <ParallaxBox speed={0.85} enabled={isDesktop} className="bezel-outer">
            <div
              ref={expDetailRef}
              className="bezel-inner"
              style={{
                scrollMarginTop: 84,
                padding: 'clamp(24px, 3vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeExp.company}-${activeExp.role}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: FLUID_EASE }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 22,
                    height: '100%',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 12,
                        rowGap: 6,
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <OrgBadge name={activeExp.company} role={activeExp.role} />
                        <div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11,
                              letterSpacing: '0.12em',
                              color: 'var(--accent-indigo)',
                              textTransform: 'uppercase',
                            }}
                          >
                            {activeExp.company}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {activeExp.location}
                          </div>
                        </div>
                      </div>
                      <span className="timeline-period-pill tabular-nums">
                        {activeExp.period}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)',
                        fontWeight: 500,
                        marginTop: 6,
                        marginBottom: 16,
                      }}
                    >
                      {activeExp.role}
                    </h3>

                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 11,
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                      }}
                    >
                      {activeExp.points.map((pt) => (
                        <li key={pt} style={{ display: 'flex', gap: 10 }}>
                          <span style={{ color: 'var(--accent-emerald)' }} aria-hidden="true">
                            —
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {activeExp.images && activeExp.images.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          letterSpacing: '0.14em',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                        }}
                      >
                        FIELD DOCUMENTATION PREVIEW
                      </div>
                      <button
                        type="button"
                        className="cert-visual-card"
                        style={{ padding: 8 }}
                        onClick={() =>
                          onOpenLightbox({
                            images: activeExp.images!.map(resolveAsset),
                            index: 0,
                            title: `${activeExp.company} — ${activeExp.role}`,
                          })
                        }
                      >
                        <div className="cert-visual-thumb" style={{ aspectRatio: '16 / 9', maxHeight: 200 }}>
                          <SafeImage
                            src={resolveAsset(activeExp.images[0])}
                            alt={`${activeExp.company} — ${activeExp.role}`}
                          />
                          <div className="cert-visual-overlay">
                            <span className="cert-visual-cta">
                              <span>View Field Evidence</span>
                              <ArrowUpRightThin size={14} />
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '14px 16px',
                        borderRadius: '1rem',
                        background: 'rgba(255, 255, 255, 0.025)',
                        border: '1px solid var(--hairline)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>ACTIVE OPERATIONAL DEPLOYMENT</span>
                      <span style={{ color: 'var(--accent-emerald)' }}>● VERIFIED</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </ParallaxBox>
        </div>
      </div>
    </motion.section>
  );
};
