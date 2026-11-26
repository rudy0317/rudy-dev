import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { sectionReveal } from '../../lib/theme';
import { ParallaxBox } from '../Icons';

interface CapabilitiesChapterProps {
  isDesktop: boolean;
  sectionRef: (el: HTMLElement | null) => void;
}

export const CapabilitiesChapter: React.FC<CapabilitiesChapterProps> = ({
  isDesktop,
  sectionRef,
}) => {
  return (
    <motion.section
      id="capabilities"
      ref={sectionRef}
      className="chapter-section"
      {...sectionReveal}
    >
      <ParallaxBox
        speed={-0.75}
        enabled={isDesktop}
        className="chapter-watermark tabular-nums"
      >
        04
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
          <h2 className="display-h2">Capabilities &amp; Scale</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 9999, background: 'var(--accent-indigo)' }} />
              Core Stack
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 9999, background: 'var(--hairline-strong)' }} />
              Supporting
            </span>
          </div>
        </div>

        <div className="bento-grid">
          {PORTFOLIO_DATA.stats.map((st, idx) => (
            <ParallaxBox
              key={st.label}
              speed={idx % 2 === 0 ? -0.45 : 0.65}
              enabled={isDesktop}
              className="stat-pill-cloud span-3"
            >
              <div
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.1rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                {st.value}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                {st.label}
              </div>
            </ParallaxBox>
          ))}

          {(
            [
              { title: 'Fullstack Web', items: PORTFOLIO_DATA.skills.webDev },
              { title: 'DevOps & Infrastructure', items: PORTFOLIO_DATA.skills.devops },
              { title: 'Networking & MikroTik', items: PORTFOLIO_DATA.skills.networking },
              { title: 'FTTH & Optical', items: PORTFOLIO_DATA.skills.ftth },
            ] as const
          ).map((group, idx) => (
            <ParallaxBox
              key={group.title}
              speed={idx % 2 === 0 ? -0.6 : 0.85}
              enabled={isDesktop}
              className={`surface-organic ${idx % 2 === 1 ? 'surface-organic--alt' : ''} span-6`}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: 14,
                }}
              >
                {group.title}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.items.map((item, chipIdx) => (
                  <span
                    key={item}
                    className={`skill-chip ${chipIdx < 3 ? 'skill-chip--core' : 'skill-chip--support'}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </ParallaxBox>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
