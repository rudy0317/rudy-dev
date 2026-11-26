import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, resolveAsset, sectionReveal, type LightboxState } from '../../lib/theme';
import { ArrowUpRightThin, ParallaxBox, SafeImage } from '../Icons';
import { OrgBadge } from '../OrgBadge';
import { GlassCertFolder } from '../GlassCertFolder';

interface CredentialsChapterProps {
  isDesktop: boolean;
  selectedEduIdx: number;
  setSelectedEduIdx: React.Dispatch<React.SetStateAction<number>>;
  selectedCertGroupIdx: number;
  setSelectedCertGroupIdx: React.Dispatch<React.SetStateAction<number>>;
  onOpenLightbox: (state: LightboxState) => void;
  sectionRef: (el: HTMLElement | null) => void;
}

export const CredentialsChapter: React.FC<CredentialsChapterProps> = ({
  isDesktop,
  selectedEduIdx,
  setSelectedEduIdx,
  selectedCertGroupIdx,
  setSelectedCertGroupIdx,
  onOpenLightbox,
  sectionRef,
}) => {
  const activeCertGroup = PORTFOLIO_DATA.groupedCertifications[selectedCertGroupIdx];

  return (
    <motion.section
      id="credentials"
      ref={sectionRef}
      className="chapter-section"
      {...sectionReveal}
    >
      <ParallaxBox
        speed={-0.75}
        enabled={isDesktop}
        className="chapter-watermark tabular-nums"
      >
        05
      </ParallaxBox>
      <div className="stage-container" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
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
              <span>VERIFIED VAULT</span>
              <span aria-hidden="true">·</span>
              <span>19 CERTIFICATES &amp; ACADEMIC</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
              <h2 className="display-h2">Education &amp; Credentials</h2>
              <a
                href={PORTFOLIO_DATA.profile.credly}
                target="_blank"
                rel="noreferrer"
                className="pill-cta pill-cta--ghost"
                style={{ padding: '6px 6px 6px 16px', fontSize: '0.82rem' }}
              >
                <span>Credly Profile</span>
                <span className="pill-cta-icon" style={{ width: 28, height: 28 }}>
                  <ArrowUpRightThin size={14} />
                </span>
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Certificate Category">
            {PORTFOLIO_DATA.groupedCertifications.map((grp, idx) => {
              const active = idx === selectedCertGroupIdx;
              return (
                <button
                  key={grp.category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCertGroupIdx(idx)}
                  className="tab-pill-btn"
                >
                  {active && (
                    <motion.span
                      layoutId="cert-tab-bg"
                      className="tab-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="tab-pill-label">
                    {grp.category} ({grp.certs.length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Eka Wahyu Style 3D Interactive Glass Folder Vault */}
        <ParallaxBox speed={-0.35} enabled={isDesktop}>
          <div className="gf-deck-grid" role="group" aria-label="3D Certificate Folders">
            {PORTFOLIO_DATA.groupedCertifications.map((grp, idx) => (
              <GlassCertFolder
                key={grp.category}
                label={grp.category.replace(' Certifications', '').replace(' Networking Academy', ' Academy')}
                count={grp.certs.length}
                certs={grp.certs}
                isActiveCategory={idx === selectedCertGroupIdx}
                width={254}
                onSelectCategory={() => setSelectedCertGroupIdx(idx)}
                onInspectCert={(cert) =>
                  onOpenLightbox({
                    images: grp.certs.map((c) => resolveAsset(c.pdf)),
                    index: grp.certs.findIndex((c) => c.name === cert.name),
                    title: `${grp.category} — ${cert.name}`,
                  })
                }
              />
            ))}
          </div>
        </ParallaxBox>

        <div className="bento-grid">
          {/* Eka Wahyu Style Academic Stepper Timeline */}
          <ParallaxBox speed={-0.6} enabled={isDesktop} className="bezel-outer span-4">
            <div
              className="bezel-inner"
              style={{
                padding: '26px 26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    letterSpacing: '0.14em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    marginBottom: 20,
                  }}
                >
                  Academic Timeline
                </div>

                <div className="timeline-list">
                  {PORTFOLIO_DATA.education.map((edu, idx) => {
                    const active = idx === selectedEduIdx;
                    const isLast = idx === PORTFOLIO_DATA.education.length - 1;
                    const eduTag = edu.institution.includes('UNISKA') ? 'Undergraduate' : 'TKJ Vocational';

                    return (
                      <div
                        key={edu.institution}
                        role="button"
                        tabIndex={0}
                        aria-pressed={active}
                        onClick={() => setSelectedEduIdx(idx)}
                        onMouseEnter={() => {
                          if (isDesktop) setSelectedEduIdx(idx);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedEduIdx(idx);
                          }
                        }}
                        className={`timeline-step ${active ? 'is-active' : 'is-dimmed'}`}
                      >
                        {!isLast && <div className="timeline-line" aria-hidden="true" />}
                        <div className="timeline-node tabular-nums">{idx + 1}</div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <OrgBadge name={edu.institution} />
                            <span className="timeline-period-pill tabular-nums" style={{ marginLeft: 'auto' }}>
                              {edu.period}
                            </span>
                          </div>

                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.04rem',
                              fontWeight: 600,
                              color: 'var(--text-primary)',
                              marginTop: 10,
                              lineHeight: 1.25,
                            }}
                          >
                            {edu.institution}
                          </div>

                          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                            {edu.degree}
                          </div>

                          <div
                            className="tabular-nums"
                            style={{
                              marginTop: 8,
                              display: 'flex',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              gap: 8,
                              fontSize: '0.76rem',
                              color: 'var(--accent-emerald)',
                              fontFamily: 'var(--font-mono)',
                            }}
                          >
                            <span>{edu.detail}</span>
                            <span style={{ color: 'var(--text-muted)' }}>•</span>
                            <span className="timeline-tag-pill">{eduTag}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '0.9rem',
                  background: 'rgba(212, 163, 115, 0.08)',
                  border: '1px solid rgba(212, 163, 115, 0.24)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>CUMULATIVE GPA</span>
                <span className="tabular-nums" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                  3.79 / 4.00
                </span>
              </div>
            </div>
          </ParallaxBox>

          {/* Eka Wahyu Style Visual Certificate Thumbnail Grid */}
          <ParallaxBox speed={0.85} enabled={isDesktop} className="bezel-outer span-8">
            <div className="bezel-inner" style={{ padding: '26px 28px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCertGroup.category}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: FLUID_EASE }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: 18,
                    }}
                  >
                    <div
                      className="tabular-nums"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        letterSpacing: '0.14em',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {activeCertGroup.category} — VISUAL GALLERY ({activeCertGroup.certs.length})
                    </div>
                    <button
                      type="button"
                      className="gallery-pill tabular-nums"
                      onClick={() =>
                        onOpenLightbox({
                          images: activeCertGroup.certs.map((c) => resolveAsset(c.pdf)),
                          index: 0,
                          title: activeCertGroup.category,
                        })
                      }
                    >
                      OPEN SLIDESHOW ↗
                    </button>
                  </div>

                  <div className="cert-visual-grid">
                    {activeCertGroup.certs.map((cert, certIdx) => (
                      <button
                        key={cert.name}
                        type="button"
                        className="cert-visual-card"
                        onClick={() =>
                          onOpenLightbox({
                            images: activeCertGroup.certs.map((c) => resolveAsset(c.pdf)),
                            index: certIdx,
                            title: `${activeCertGroup.category} — ${cert.name}`,
                          })
                        }
                      >
                        <div className="cert-visual-thumb">
                          <SafeImage
                            src={resolveAsset(cert.pdf)}
                            alt={cert.name}
                          />
                          <div className="cert-visual-overlay">
                            <span className="cert-visual-cta">
                              <span>View Certificate</span>
                              <ArrowUpRightThin size={14} />
                            </span>
                          </div>
                        </div>
                        <div className="cert-visual-meta">
                          <span className="cert-visual-title">{cert.name}</span>
                          <span
                            className="tabular-nums"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11,
                              color: 'var(--text-muted)',
                              flexShrink: 0,
                            }}
                          >
                            0{certIdx + 1}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ParallaxBox>
        </div>
      </div>
    </motion.section>
  );
};
