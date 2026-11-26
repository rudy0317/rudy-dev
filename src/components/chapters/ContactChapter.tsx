import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { sectionReveal } from '../../lib/theme';
import { ArrowUpRightThin, CheckThin, CopyThin, ParallaxBox } from '../Icons';

interface ContactChapterProps {
  isDesktop: boolean;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  sectionRef: (el: HTMLElement | null) => void;
}

export const ContactChapter: React.FC<ContactChapterProps> = ({
  isDesktop,
  copiedEmail,
  onCopyEmail,
  sectionRef,
}) => {
  return (
    <motion.section
      id="contact"
      ref={sectionRef}
      className="chapter-section"
      {...sectionReveal}
    >
      <ParallaxBox
        speed={-0.75}
        enabled={isDesktop}
        className="chapter-watermark tabular-nums"
      >
        06
      </ParallaxBox>
      <div className="stage-container">
        <ParallaxBox speed={0.55} enabled={isDesktop} className="surface-cloud">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 26,
            }}
          >
            <h2 className="display-h1 text-gradient" style={{ maxWidth: '16ch' }}>
              Let&apos;s work together.
            </h2>

            <p style={{ color: 'var(--text-secondary)', maxWidth: '56ch', fontSize: '1.02rem' }}>
              Open for Fullstack Engineering (Laravel / React), Docker infrastructure, and
              network-integrated operational tooling.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 6 }}>
              <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="pill-cta">
                <span>Email Rudy</span>
                <span className="pill-cta-icon">
                  <ArrowUpRightThin size={15} />
                </span>
              </a>

              <button
                type="button"
                className="pill-cta pill-cta--ghost"
                onClick={onCopyEmail}
                aria-live="polite"
              >
                <span>{copiedEmail ? 'Email Copied' : PORTFOLIO_DATA.profile.email}</span>
                <span className="pill-cta-icon">
                  {copiedEmail ? <CheckThin size={15} /> : <CopyThin size={15} />}
                </span>
              </button>

              <a
                href={PORTFOLIO_DATA.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pill-cta pill-cta--ghost"
              >
                <span>LinkedIn</span>
                <span className="pill-cta-icon">
                  <ArrowUpRightThin size={15} />
                </span>
              </a>

              <a
                href={PORTFOLIO_DATA.profile.github}
                target="_blank"
                rel="noreferrer"
                className="pill-cta pill-cta--ghost"
              >
                <span>GitHub</span>
                <span className="pill-cta-icon">
                  <ArrowUpRightThin size={15} />
                </span>
              </a>

              <a
                href={PORTFOLIO_DATA.profile.credly}
                target="_blank"
                rel="noreferrer"
                className="pill-cta pill-cta--ghost"
              >
                <span>Credly</span>
                <span className="pill-cta-icon">
                  <ArrowUpRightThin size={15} />
                </span>
              </a>
            </div>

            <div
              className="tabular-nums"
              style={{
                paddingTop: 18,
                borderTop: '1px solid var(--hairline)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 12,
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--text-muted)',
              }}
            >
              <span>{PORTFOLIO_DATA.profile.location}</span>
              <span>TEL · {PORTFOLIO_DATA.profile.phone}</span>
            </div>
          </div>
        </ParallaxBox>
      </div>
    </motion.section>
  );
};
