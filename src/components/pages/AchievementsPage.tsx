import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, resolveAsset, type LightboxState } from '../../lib/theme';
import { ArrowUpRightThin } from '../Icons';
import { GlassCertFolder } from '../GlassCertFolder';

interface AchievementsPageProps {
  selectedCertGroupIdx: number;
  setSelectedCertGroupIdx: React.Dispatch<React.SetStateAction<number>>;
  onOpenLightbox: (state: LightboxState) => void;
}

const ACTIVE_TRACKS = [
  { name: 'CCNA Curriculum Completed (ITN, SRWE, ENSA)', issuer: 'Cisco Networking Academy · Exam In Progress' },
  { name: 'MikroTik Certified Network Associate (MTCNA)', issuer: 'MikroTik · In Progress' },
  { name: 'K3 Basic & Working at Heights', issuer: 'Certified · Field Safety' },
  { name: 'Fiber Optic Training', issuer: 'Fiber Academy' },
] as const;

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  selectedCertGroupIdx,
  setSelectedCertGroupIdx,
  onOpenLightbox,
}) => {
  const activeCertGroup = PORTFOLIO_DATA.groupedCertifications[selectedCertGroupIdx];
  const totalCerts = PORTFOLIO_DATA.groupedCertifications.reduce(
    (sum, g) => sum + g.certs.length,
    0
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <div className="identity-stamp" style={{ marginBottom: 10 }}>
            <span>VERIFIED CREDENTIALS</span>
            <span aria-hidden="true">·</span>
            <span>{totalCerts} CERTIFICATES</span>
          </div>
          <h1 className="display-h2">Achievements &amp; Certifications</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', maxWidth: '58ch', marginTop: 10 }}>
            Industry certifications across Cisco Networking Academy, Telkom Akses, IBM Credly, and
            UNISKA academic practicums. Click any folder or card to inspect.
          </p>
        </div>

        <a
          href={PORTFOLIO_DATA.profile.credly}
          target="_blank"
          rel="noreferrer"
          className="pill-cta pill-cta--ghost"
        >
          <span>Verify on Credly</span>
          <span className="pill-cta-icon">
            <ArrowUpRightThin size={15} />
          </span>
        </a>
      </div>

      {/* 3D Interactive Glass Folder Vault */}
      <div className="gf-deck-grid" style={{ marginBottom: 40 }}>
        {PORTFOLIO_DATA.groupedCertifications.map((group, gIdx) => (
          <GlassCertFolder
            key={group.category}
            label={group.category.replace(' Certifications', '').replace(' Networking Academy', '')}
            count={group.certs.length}
            certs={group.certs}
            isActiveCategory={gIdx === selectedCertGroupIdx}
            width={248}
            onSelectCategory={() => setSelectedCertGroupIdx(gIdx)}
            onInspectCert={(cert) =>
              onOpenLightbox({
                images: group.certs.map((c) => c.pdf),
                index: Math.max(
                  0,
                  group.certs.findIndex((c) => c.name === cert.name)
                ),
                title: `${group.category} — ${cert.name}`,
              })
            }
          />
        ))}
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Certificate categories"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}
      >
        {PORTFOLIO_DATA.groupedCertifications.map((group, gIdx) => (
          <button
            key={group.category}
            type="button"
            role="tab"
            aria-selected={selectedCertGroupIdx === gIdx}
            aria-pressed={selectedCertGroupIdx === gIdx}
            className="tab-pill-btn"
            onClick={() => setSelectedCertGroupIdx(gIdx)}
          >
            {selectedCertGroupIdx === gIdx && (
              <motion.span
                layoutId="achievements-tab-pill"
                className="tab-pill-bg"
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              />
            )}
            <span className="tab-pill-label">
              {group.category} ({group.certs.length})
            </span>
          </button>
        ))}
      </div>

      {/* Visual Certificate Grid */}
      <div className="surface-cloud" style={{ padding: 'clamp(20px, 3vw, 32px)', marginBottom: 40 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCertGroup.category}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: FLUID_EASE }}
            className="cert-visual-grid"
          >
            {activeCertGroup.certs.map((cert, cIdx) => (
              <button
                key={cert.name}
                type="button"
                className="cert-visual-card"
                onClick={() =>
                  onOpenLightbox({
                    images: activeCertGroup.certs.map((c) => c.pdf),
                    index: cIdx,
                    title: `${activeCertGroup.category} — ${cert.name}`,
                  })
                }
              >
                <div className="cert-visual-thumb">
                  <img
                    src={resolveAsset(cert.pdf)}
                    alt={cert.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="cert-visual-overlay">
                    <span className="cert-visual-cta">
                      View Certificate
                      <ArrowUpRightThin size={13} />
                    </span>
                  </div>
                </div>
                <div className="cert-visual-meta">
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.84rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      lineHeight: 1.35,
                    }}
                  >
                    {cert.name}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Active Certification Tracks from cv-rudy v1.md */}
      <div style={{ marginTop: 12 }}>
        <div className="identity-stamp" style={{ marginBottom: 14 }}>
          <span>TRAINING &amp; ACTIVE TRACKS</span>
        </div>
        <div className="about-skills-grid">
          {ACTIVE_TRACKS.map((item, idx) => (
            <div
              key={item.name}
              className={`surface-organic ${idx % 2 === 1 ? 'surface-organic--alt' : ''}`}
              style={{ padding: '20px 24px' }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600 }}>
                {item.name}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-muted)',
                  marginTop: 6,
                }}
              >
                {item.issuer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
