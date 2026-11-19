import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PORTFOLIO_DATA } from './data/portfolio';

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

const CHAPTERS = [
  { id: 'intro', index: '01', label: 'Intro' },
  { id: 'works', index: '02', label: 'Selected Works' },
  { id: 'field', index: '03', label: 'Experience' },
  { id: 'capabilities', index: '04', label: 'Capabilities' },
  { id: 'credentials', index: '05', label: 'Credentials' },
  { id: 'contact', index: '06', label: 'Contact' },
] as const;

const resolveAsset = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('/')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${path}`;
};

/* ── Ultra-Light Custom SVG Icons (strokeWidth 1.25) ── */
const ArrowUpRightThin: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M9 7h8v8" />
  </svg>
);

const ArrowDownThin: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 5v14" />
    <path d="M19 12l-7 7-7-7" />
  </svg>
);

const CloseThin: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
  >
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </svg>
);

/* ── Kuon Yagi-Inspired Layered Orbital Parallax ── */
const OrbitalParallaxStage: React.FC<{ isDesktop: boolean }> = ({ isDesktop }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 24, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 90, damping: 24, mass: 0.8 });

  const layerSlowX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const layerSlowY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const layerMidX = useTransform(sx, [-0.5, 0.5], [24, -24]);
  const layerMidY = useTransform(sy, [-0.5, 0.5], [24, -24]);
  const layerFastX = useTransform(sx, [-0.5, 0.5], [-34, 34]);
  const layerFastY = useTransform(sy, [-0.5, 0.5], [-26, 26]);

  useEffect(() => {
    if (!isDesktop) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isDesktop, mx, my]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 460,
        aspectRatio: '4 / 5',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Back Orbital Halo */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-10%',
          x: isDesktop ? layerSlowX : 0,
          y: isDesktop ? layerSlowY : 0,
          pointerEvents: 'none',
        }}
      >
        <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none">
          <circle
            cx="200"
            cy="200"
            r="165"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="125"
            stroke="rgba(129,140,248,0.22)"
            strokeWidth="0.75"
          />
        </svg>
      </motion.div>

      {/* Center Double-Bezel Portrait */}
      <motion.div
        className="bezel-outer"
        style={{
          width: '84%',
          height: '86%',
          x: isDesktop ? layerMidX : 0,
          y: isDesktop ? layerMidY : 0,
        }}
      >
        <div className="bezel-inner" style={{ position: 'relative' }}>
          <img
            src={PORTFOLIO_DATA.profile.photo}
            alt={PORTFOLIO_DATA.profile.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(18%) contrast(1.06)',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(5,5,7,0) 45%, rgba(5,5,7,0.86) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 24,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              BANJARMASIN · ID
            </span>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 500,
                marginTop: 4,
              }}
            >
              FTTH × Fullstack
            </span>
          </div>
        </div>
      </motion.div>

      {/* Floating Telemetry Pill */}
      <motion.div
        className="bezel-outer"
        style={{
          position: 'absolute',
          bottom: '4%',
          right: '0%',
          borderRadius: '1.25rem',
          x: isDesktop ? layerFastX : 0,
          y: isDesktop ? layerFastY : 0,
        }}
      >
        <div
          className="bezel-inner"
          style={{
            borderRadius: 'calc(1.25rem - 6px)',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 9999,
              background: 'var(--accent-emerald)',
            }}
          />
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.16em',
                color: 'var(--text-muted)',
              }}
            >
              SLA UPTIME
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              &gt;99% · 1000+ Cores
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const [selectedCertGroupIdx, setSelectedCertGroupIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const wheelLockRef = useRef(false);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const goToChapter = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    setActiveChapter(clamped);
    setMenuOpen(false);
    if (!isDesktop) {
      const el = document.getElementById(CHAPTERS[clamped].id);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isDesktop]);

  // Desktop wheel & keyboard storytelling navigation
  useEffect(() => {
    if (!isDesktop) return;

    const onWheel = (e: WheelEvent) => {
      if (menuOpen || lightbox) return;
      if (Math.abs(e.deltaY) < 28) return;
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      setActiveChapter((prev) => {
        if (e.deltaY > 0) return Math.min(CHAPTERS.length - 1, prev + 1);
        return Math.max(0, prev - 1);
      });

      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 720);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLightbox(null);
        return;
      }
      if (menuOpen || lightbox) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveChapter((p) => Math.min(CHAPTERS.length - 1, p + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveChapter((p) => Math.max(0, p - 1));
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDesktop, menuOpen, lightbox]);

  const activeProject = PORTFOLIO_DATA.projects[selectedProjectIdx];
  const activeExp = PORTFOLIO_DATA.experience[selectedExpIdx];
  const activeCertGroup = PORTFOLIO_DATA.groupedCertifications[selectedCertGroupIdx];

  const renderIntro = () => (
    <div className="split-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <span className="eyebrow-pill">
            01 · FULLSTACK &amp; INFRASTRUCTURE ARCHITECT
          </span>
        </div>

        <h1 className="display-h1">
          Code that
          <br />
          understands
          <br />
          <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>
            the fiber below.
          </span>
        </h1>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            maxWidth: '52ch',
            lineHeight: 1.7,
          }}
        >
          {PORTFOLIO_DATA.profile.summary}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 4 }}>
          <button
            type="button"
            className="pill-cta"
            onClick={() => goToChapter(1)}
          >
            <span>Explore Works</span>
            <span className="pill-cta-icon">
              <ArrowDownThin size={15} />
            </span>
          </button>

          <button
            type="button"
            className="pill-cta pill-cta--ghost"
            onClick={() => goToChapter(5)}
          >
            <span>Get in Touch</span>
            <span className="pill-cta-icon">
              <ArrowUpRightThin size={15} />
            </span>
          </button>
        </div>
      </div>

      <OrbitalParallaxStage isDesktop={isDesktop} />
    </div>
  );

  const renderWorks = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 20,
        }}
      >
        <div>
          <span className="eyebrow-pill">02 · SELECTED WORKS</span>
          <h2 className="display-h2" style={{ marginTop: 14 }}>
            Field &amp; Software
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {PORTFOLIO_DATA.projects.map((proj, idx) => {
            const active = idx === selectedProjectIdx;
            return (
              <button
                key={proj.title}
                type="button"
                onClick={() => setSelectedProjectIdx(idx)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 9999,
                  border: `1px solid ${active ? 'var(--hairline-strong)' : 'var(--hairline)'}`,
                  background: active ? 'var(--text-primary)' : 'rgba(255,255,255,0.03)',
                  color: active ? '#050507' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'all 450ms var(--ease-fluid)',
                }}
              >
                0{idx + 1} · {proj.category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bento-grid">
        <div className="bezel-outer span-7">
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
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.14em',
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
                  fontSize: 'clamp(1.4rem, 2.4vw, 2rem)',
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
                  fontSize: '0.95rem',
                }}
              >
                {activeProject.description.map((line) => (
                  <li key={line} style={{ display: 'flex', gap: 10 }}>
                    <span style={{ color: 'var(--accent-indigo)' }}>—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {activeProject.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 9999,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bezel-outer span-5">
          <div
            className="bezel-inner"
            style={{
              position: 'relative',
              minHeight: 300,
              cursor: activeProject.images?.[0] ? 'pointer' : 'default',
            }}
            onClick={() => {
              if (activeProject.images?.[0]) {
                setLightbox({
                  src: resolveAsset(activeProject.images[0]),
                  title: activeProject.title,
                });
              }
            }}
          >
            {activeProject.images?.[0] ? (
              <>
                <img
                  src={resolveAsset(activeProject.images[0])}
                  alt={activeProject.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: 300,
                    maxHeight: 380,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 14,
                    right: 14,
                    padding: '6px 12px',
                    borderRadius: 9999,
                    background: 'rgba(5,5,7,0.78)',
                    border: '1px solid var(--hairline-strong)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.14em',
                    color: 'var(--text-primary)',
                  }}
                >
                  INSPECT EVIDENCE ↗
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

  const renderExperience = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <span className="eyebrow-pill">03 · CAREER TIMELINE</span>
        <h2 className="display-h2" style={{ marginTop: 14 }}>
          {PORTFOLIO_DATA.labels.expTitle}
        </h2>
      </div>

      <div className="split-grid" style={{ alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PORTFOLIO_DATA.experience.map((exp, idx) => {
            const active = idx === selectedExpIdx;
            return (
              <button
                key={`${exp.company}-${exp.role}`}
                type="button"
                onClick={() => setSelectedExpIdx(idx)}
                className="bezel-outer"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--hairline-strong)' : 'var(--hairline)',
                  background: active ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <div
                  className="bezel-inner"
                  style={{
                    padding: '18px 22px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                    background: active ? 'var(--surface-elevated)' : 'var(--surface)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {exp.role}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {exp.company} · {exp.period}
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bezel-outer">
          <div
            className="bezel-inner"
            style={{
              padding: 'clamp(24px, 3vw, 36px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  color: 'var(--accent-indigo)',
                  textTransform: 'uppercase',
                }}
              >
                {activeExp.company} — {activeExp.location}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.6rem',
                  fontWeight: 500,
                  marginTop: 8,
                  marginBottom: 18,
                }}
              >
                {activeExp.role}
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                }}
              >
                {activeExp.points.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: 10 }}>
                    <span style={{ color: 'var(--accent-emerald)' }}>—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeExp.images?.[0] && (
              <button
                type="button"
                className="pill-cta pill-cta--ghost"
                style={{ alignSelf: 'flex-start' }}
                onClick={() =>
                  setLightbox({
                    src: resolveAsset(activeExp.images![0]),
                    title: `${activeExp.company} — ${activeExp.role}`,
                  })
                }
              >
                <span>View Field Evidence</span>
                <span className="pill-cta-icon">
                  <ArrowUpRightThin size={15} />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCapabilities = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <span className="eyebrow-pill">04 · TECHNICAL CAPABILITIES</span>
        <h2 className="display-h2" style={{ marginTop: 14 }}>
          Stack &amp; Metrics
        </h2>
      </div>

      <div className="bento-grid">
        {PORTFOLIO_DATA.stats.map((st) => (
          <div key={st.label} className="bezel-outer" style={{ gridColumn: isDesktop ? 'span 3' : 'span 1' }}>
            <div className="bezel-inner" style={{ padding: '22px 24px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.1rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                {st.value}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                {st.label}
              </div>
            </div>
          </div>
        ))}

        {(
          [
            { title: 'Fullstack Web', items: PORTFOLIO_DATA.skills.webDev },
            { title: 'DevOps & Cloud', items: PORTFOLIO_DATA.skills.devops },
            { title: 'Networking & MikroTik', items: PORTFOLIO_DATA.skills.networking },
            { title: 'FTTH & Optical', items: PORTFOLIO_DATA.skills.ftth },
          ] as const
        ).map((group) => (
          <div key={group.title} className="bezel-outer span-6">
            <div className="bezel-inner" style={{ padding: '24px 28px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: 14,
                }}
              >
                {group.title}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: '6px 13px',
                      borderRadius: 9999,
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--hairline)',
                      fontSize: '0.84rem',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCredentials = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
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
          <span className="eyebrow-pill">05 · VERIFIED CREDENTIALS</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginTop: 14 }}>
            <h2 className="display-h2">
              Education &amp; Certs
            </h2>
            <a
              href={PORTFOLIO_DATA.profile.credly}
              target="_blank"
              rel="noreferrer"
              className="pill-cta pill-cta--ghost"
              style={{ padding: '6px 6px 6px 16px', fontSize: '0.8rem' }}
            >
              <span>Credly Profile</span>
              <span className="pill-cta-icon" style={{ width: 28, height: 28 }}>
                <ArrowUpRightThin size={14} />
              </span>
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {PORTFOLIO_DATA.groupedCertifications.map((grp, idx) => {
            const active = idx === selectedCertGroupIdx;
            return (
              <button
                key={grp.category}
                type="button"
                onClick={() => setSelectedCertGroupIdx(idx)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 9999,
                  border: `1px solid ${active ? 'var(--hairline-strong)' : 'var(--hairline)'}`,
                  background: active ? 'var(--text-primary)' : 'rgba(255,255,255,0.03)',
                  color: active ? '#050507' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  cursor: 'pointer',
                  transition: 'all 450ms var(--ease-fluid)',
                }}
              >
                {grp.category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bento-grid">
        <div className="bezel-outer span-5">
          <div
            className="bezel-inner"
            style={{
              padding: '26px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.18em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              Academic Background
            </div>
            {PORTFOLIO_DATA.education.map((edu) => (
              <div
                key={edu.institution}
                style={{
                  paddingBottom: 16,
                  borderBottom: '1px solid var(--hairline)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 500 }}>
                  {edu.institution}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {edu.degree}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--accent-indigo)',
                    marginTop: 6,
                  }}
                >
                  {edu.period} · {edu.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bezel-outer span-7">
          <div className="bezel-inner" style={{ padding: '26px 28px' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.18em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              {activeCertGroup.category} ({activeCertGroup.certs.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeCertGroup.certs.map((cert) => (
                <button
                  key={cert.name}
                  type="button"
                  onClick={() =>
                    setLightbox({ src: resolveAsset(cert.pdf), title: cert.name })
                  }
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '12px 16px',
                    borderRadius: '1rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--hairline)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'transform 450ms var(--ease-fluid), border-color 450ms var(--ease-fluid)',
                  }}
                >
                  <span>{cert.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    <ArrowUpRightThin size={15} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="bezel-outer">
      <div
        className="bezel-inner"
        style={{
          padding: 'clamp(32px, 5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <span className="eyebrow-pill" style={{ alignSelf: 'flex-start' }}>
          06 · INITIATE DIALOGUE
        </span>

        <h2 className="display-h1" style={{ maxWidth: '16ch' }}>
          Let&apos;s build resilient systems.
        </h2>

        <p style={{ color: 'var(--text-secondary)', maxWidth: '54ch', fontSize: '1.02rem' }}>
          Available for Fullstack Engineering (Laravel / React), Docker infrastructure, and
          network-integrated internal tooling.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 8 }}>
          <a href={`mailto:${PORTFOLIO_DATA.profile.email}`} className="pill-cta">
            <span>{PORTFOLIO_DATA.profile.email}</span>
            <span className="pill-cta-icon">
              <ArrowUpRightThin size={15} />
            </span>
          </a>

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
      </div>
    </div>
  );

  const chapterRenderers = [
    renderIntro,
    renderWorks,
    renderExperience,
    renderCapabilities,
    renderCredentials,
    renderContact,
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100dvh' }}>
      {/* Static Ambient Field + Fixed Grain */}
      <div className="ambient-field">
        <div className="ambient-orb-1" />
        <div className="ambient-orb-2" />
      </div>
      <div className="grain-overlay" />

      {/* Fluid Island Navbar */}
      <header className="fluid-island-wrap">
        <nav className="fluid-island" aria-label="Primary Navigation">
          <button
            type="button"
            className="island-brand"
            onClick={() => goToChapter(0)}
          >
            RUDY
          </button>

          <div className="island-chapter-pill">
            <span className="island-dot" />
            <span>
              {CHAPTERS[activeChapter].index} / {CHAPTERS[activeChapter].label}
            </span>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            className={`hamburger-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="hamburger-line hamburger-line--top" />
            <span className="hamburger-line hamburger-line--bottom" />
          </button>
        </nav>
      </header>

      {/* Full-Screen Staggered Glass Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: FLUID_EASE }}
          >
            <div className="menu-nav-list">
              {CHAPTERS.map((ch, idx) => (
                <motion.button
                  key={ch.id}
                  type="button"
                  className={`menu-nav-item ${activeChapter === idx ? 'is-active' : ''}`}
                  onClick={() => goToChapter(idx)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.055,
                    ease: FLUID_EASE,
                  }}
                >
                  <span className="menu-nav-title">{ch.label}</span>
                  <span className="menu-nav-index">{ch.index}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Left Chapter Rail */}
      <aside className="chapter-rail" aria-label="Chapter Index">
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => goToChapter(idx)}
            className={`rail-dot-btn ${activeChapter === idx ? 'is-active' : ''}`}
          >
            <span className="rail-dot-line" />
            <span className="rail-dot-label">
              {ch.index} {ch.label}
            </span>
          </button>
        ))}
      </aside>

      {/* Main Content: Desktop Slide Storytelling vs Mobile Vertical Stack */}
      {isDesktop ? (
        <main className="stage-shell">
          <AnimatePresence mode="wait">
            <motion.section
              key={CHAPTERS[activeChapter].id}
              className="stage-container"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.65, ease: FLUID_EASE }}
            >
              {chapterRenderers[activeChapter]()}
            </motion.section>
          </AnimatePresence>
        </main>
      ) : (
        <main>
          {CHAPTERS.map((ch, idx) => (
            <motion.section
              key={ch.id}
              id={ch.id}
              className="mobile-section"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, ease: FLUID_EASE }}
            >
              {chapterRenderers[idx]()}
            </motion.section>
          ))}
        </main>
      )}

      {/* Double-Bezel Evidence / Certificate Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: FLUID_EASE }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="bezel-outer"
              style={{ maxWidth: 880, width: '100%' }}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.45, ease: FLUID_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bezel-inner" style={{ padding: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
                    {lightbox.title}
                  </span>
                  <button
                    type="button"
                    aria-label="Close Preview"
                    onClick={() => setLightbox(null)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9999,
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--hairline)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <CloseThin size={16} />
                  </button>
                </div>
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  style={{
                    width: '100%',
                    maxHeight: '72dvh',
                    objectFit: 'contain',
                    borderRadius: '1rem',
                    display: 'block',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
