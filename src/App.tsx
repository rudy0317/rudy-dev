import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PORTFOLIO_DATA } from './data/portfolio';

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

const CHAPTERS = [
  { id: 'intro', index: '01', label: 'Intro' },
  { id: 'works', index: '02', label: 'Works' },
  { id: 'field', index: '03', label: 'Experience' },
  { id: 'capabilities', index: '04', label: 'Capabilities' },
  { id: 'credentials', index: '05', label: 'Credentials' },
  { id: 'contact', index: '06', label: 'Contact' },
] as const;

interface LightboxState {
  images: string[];
  index: number;
  title: string;
}

const resolveAsset = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('/')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${path}`;
};

const sectionReveal = {
  initial: { opacity: 0, y: 44, filter: 'blur(6px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.85, ease: FLUID_EASE },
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
    aria-hidden="true"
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
    aria-hidden="true"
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
    aria-hidden="true"
  >
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </svg>
);

const CopyThin: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckThin: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

/* ── Safe Image with Graceful Fallback ── */
const SafeImage: React.FC<{
  src: string;
  alt: string;
  lazy?: boolean;
  style?: React.CSSProperties;
}> = ({ src, alt, lazy = true, style }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        <span>Evidence preview unavailable</span>
        <span style={{ opacity: 0.7 }}>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      onError={() => setFailed(true)}
      style={style}
    />
  );
};

/* ── Kuon Yagi-Inspired Layered Orbital Parallax (Mouse + Scroll Depth) ── */
const OrbitalParallaxStage: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const prefersReduced = useReducedMotion();
  const active = enabled && !prefersReduced;
  const stageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const scrollLift = useTransform(scrollYProgress, [0, 1], [32, -48]);
  const scrollHaloRotate = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 24, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 90, damping: 24, mass: 0.8 });

  const layerSlowX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const layerSlowY = useTransform(sy, [-0.5, 0.5], [-20, 20]);
  const layerMidX = useTransform(sx, [-0.5, 0.5], [24, -24]);
  const layerMidY = useTransform(sy, [-0.5, 0.5], [24, -24]);
  const layerFastX = useTransform(sx, [-0.5, 0.5], [-34, 34]);
  const layerFastY = useTransform(sy, [-0.5, 0.5], [-24, 24]);

  useEffect(() => {
    if (!active) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [active, mx, my]);

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, scale: 0.94, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.16, ease: FLUID_EASE }}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 440,
        aspectRatio: '4 / 5',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        y: active ? scrollLift : 0,
      }}
    >
      {/* Back Orbital Halo */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-9%',
          x: active ? layerSlowX : 0,
          y: active ? layerSlowY : 0,
          rotate: active ? scrollHaloRotate : 0,
          pointerEvents: 'none',
        }}
      >
        <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none" aria-hidden="true">
          <circle
            cx="200"
            cy="200"
            r="165"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="125"
            stroke="rgba(129,140,248,0.28)"
            strokeWidth="0.75"
          />
          <circle cx="200" cy="35" r="3" fill="rgba(129,140,248,0.75)" />
        </svg>
      </motion.div>

      {/* Center Double-Bezel Portrait */}
      <motion.div
        className="bezel-outer"
        style={{
          width: '84%',
          height: '86%',
          x: active ? layerMidX : 0,
          y: active ? layerMidY : 0,
        }}
      >
        <div className="bezel-inner" style={{ position: 'relative' }}>
          <SafeImage
            src={PORTFOLIO_DATA.profile.photo}
            alt="Rudy — Fullstack Developer and Network Operation Engineer"
            lazy={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(16%) contrast(1.05)',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(5,5,7,0) 48%, rgba(5,5,7,0.88) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 24,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.16em',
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.42, ease: FLUID_EASE }}
        style={{
          position: 'absolute',
          bottom: '4%',
          right: '0%',
          borderRadius: '1.25rem',
          x: active ? layerFastX : 0,
          y: active ? layerFastY : 0,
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
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
              }}
            >
              SLA UPTIME
            </div>
            <div className="tabular-nums" style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              &gt;99% · 1000+ Cores
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [selectedProjectImgIdx, setSelectedProjectImgIdx] = useState(0);
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const [selectedCertGroupIdx, setSelectedCertGroupIdx] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const menuFirstItemRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const orb1Y = useTransform(smoothProgress, [0, 1], ['0%', '26%']);
  const orb2Y = useTransform(smoothProgress, [0, 1], ['0%', '-24%']);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setSelectedProjectImgIdx(0);
  }, [selectedProjectIdx]);

  // Natural scroll sync via IntersectionObserver + hash sync
  useEffect(() => {
    const nodes = sectionRefs.current.filter((n): n is HTMLElement => n !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const idx = CHAPTERS.findIndex((c) => c.id === visible.target.id);
          if (idx !== -1) {
            setActiveChapter(idx);
            const targetHash = `#${CHAPTERS[idx].id}`;
            if (window.location.hash !== targetHash) {
              window.history.replaceState(null, '', targetHash);
            }
          }
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const idx = CHAPTERS.findIndex((c) => c.id === hash);
    if (idx > 0) {
      setActiveChapter(idx);
      sectionRefs.current[idx]?.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (menuOpen) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => menuFirstItemRef.current?.focus(), 40);
    } else if (!lightbox && lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [menuOpen, lightbox]);

  useEffect(() => {
    if (lightbox) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => lightboxCloseRef.current?.focus(), 40);
    } else if (!menuOpen && lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [lightbox, menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLightbox(null);
        return;
      }
      if (lightbox && lightbox.images.length > 1) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
          );
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.images.length) % prev.images.length,
                }
              : null
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const scrollToChapter = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    setActiveChapter(clamped);
    setMenuOpen(false);
    const el = sectionRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${CHAPTERS[clamped].id}`);
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  }, []);

  const activeProject = PORTFOLIO_DATA.projects[selectedProjectIdx];
  const projectImages = activeProject.images ?? [];
  const activeProjectImage = projectImages[selectedProjectImgIdx] ?? projectImages[0] ?? '';
  const activeExp = PORTFOLIO_DATA.experience[selectedExpIdx];
  const activeCertGroup = PORTFOLIO_DATA.groupedCertifications[selectedCertGroupIdx];

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100dvh' }}>
        {/* Scroll-Reactive Ambient Field + Fixed Grain */}
        <div className="ambient-field" aria-hidden="true">
          <motion.div className="ambient-orb-1" style={{ y: orb1Y }} />
          <motion.div className="ambient-orb-2" style={{ y: orb2Y }} />
        </div>
        <div className="grain-overlay" aria-hidden="true" />

        {/* Fluid Island Navbar with Live Scroll Progress */}
        <header className="fluid-island-wrap">
          <nav className="fluid-island" aria-label="Primary Navigation">
            <button
              type="button"
              className="island-brand"
              onClick={() => scrollToChapter(0)}
            >
              RUDY
            </button>

            <div className="island-chapter-pill tabular-nums" aria-live="polite">
              <span className="island-dot" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={CHAPTERS[activeChapter].id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: FLUID_EASE }}
                >
                  {CHAPTERS[activeChapter].index} / {CHAPTERS[activeChapter].label}
                </motion.span>
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="primary-menu-dialog"
              className={`hamburger-btn ${menuOpen ? 'is-open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="hamburger-line hamburger-line--top" />
              <span className="hamburger-line hamburger-line--bottom" />
            </button>

            <motion.div
              className="island-progress"
              style={{ scaleX: smoothProgress }}
              aria-hidden="true"
            />
          </nav>
        </header>

        {/* Full-Screen Staggered Glass Menu Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="primary-menu-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Chapter Navigation"
              className="menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: FLUID_EASE }}
              onClick={() => setMenuOpen(false)}
            >
              <div
                className="menu-nav-list"
                onClick={(e) => e.stopPropagation()}
              >
                {CHAPTERS.map((ch, idx) => (
                  <motion.button
                    key={ch.id}
                    ref={idx === 0 ? menuFirstItemRef : undefined}
                    type="button"
                    aria-current={activeChapter === idx ? 'location' : undefined}
                    className={`menu-nav-item ${activeChapter === idx ? 'is-active' : ''}`}
                    onClick={() => scrollToChapter(idx)}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.045,
                      ease: FLUID_EASE,
                    }}
                  >
                    <span className="menu-nav-title">{ch.label}</span>
                    <span className="menu-nav-index tabular-nums">{ch.index}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Left Chapter Rail (>= 1024px) */}
        <aside className="chapter-rail" aria-label="Chapter Index">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              aria-current={activeChapter === idx ? 'location' : undefined}
              onClick={() => scrollToChapter(idx)}
              className={`rail-dot-btn ${activeChapter === idx ? 'is-active' : ''}`}
            >
              <span className="rail-dot-line" aria-hidden="true" />
              <span className="rail-dot-label tabular-nums">
                {ch.index} {ch.label}
              </span>
            </button>
          ))}
        </aside>

        {/* Natural Vertical Storytelling Chapters with Cinematic Motion */}
        <main className="story-main">
          {/* ── 01 · INTRO ── */}
          <section
            id="intro"
            ref={(el) => { sectionRefs.current[0] = el; }}
            className="chapter-section"
          >
            <div className="stage-container">
              <div className="split-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <motion.div
                    className="identity-stamp"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: FLUID_EASE }}
                  >
                    <span>RUDY</span>
                    <span aria-hidden="true">·</span>
                    <span>FULLSTACK &amp; NETWORK OPS</span>
                  </motion.div>

                  <h1 className="display-h1">
                    {['Code that', 'understands'].map((line, i) => (
                      <span key={line} className="mask-line">
                        <motion.span
                          style={{ display: 'block' }}
                          initial={{ y: '108%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.08 + i * 0.1,
                            ease: FLUID_EASE,
                          }}
                        >
                          {line}
                        </motion.span>
                      </span>
                    ))}
                    <span className="mask-line">
                      <motion.span
                        style={{
                          display: 'block',
                          color: 'var(--text-secondary)',
                          fontWeight: 400,
                        }}
                        initial={{ y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{ duration: 0.85, delay: 0.28, ease: FLUID_EASE }}
                      >
                        the fiber below.
                      </motion.span>
                    </span>
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.36, ease: FLUID_EASE }}
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '1.05rem',
                      maxWidth: '56ch',
                      lineHeight: 1.68,
                    }}
                  >
                    {PORTFOLIO_DATA.profile.summary}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.46, ease: FLUID_EASE }}
                    style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 4 }}
                  >
                    <button
                      type="button"
                      className="pill-cta"
                      onClick={() => scrollToChapter(1)}
                    >
                      <span>Explore Works</span>
                      <span className="pill-cta-icon">
                        <ArrowDownThin size={15} />
                      </span>
                    </button>

                    <button
                      type="button"
                      className="pill-cta pill-cta--ghost"
                      onClick={() => scrollToChapter(5)}
                    >
                      <span>Get in Touch</span>
                      <span className="pill-cta-icon">
                        <ArrowUpRightThin size={15} />
                      </span>
                    </button>
                  </motion.div>

                  <motion.div
                    className="scroll-cue"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.65, ease: FLUID_EASE }}
                  >
                    <span>Scroll to explore</span>
                    <motion.span
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ display: 'inline-flex' }}
                    >
                      <ArrowDownThin size={13} />
                    </motion.span>
                  </motion.div>
                </div>

                <OrbitalParallaxStage enabled={isDesktop} />
              </div>
            </div>
          </section>

          {/* ── 02 · SELECTED WORKS ── */}
          <motion.section
            id="works"
            ref={(el) => { sectionRefs.current[1] = el; }}
            className="chapter-section"
            {...sectionReveal}
          >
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
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.title}
                        initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                        transition={{ duration: 0.42, ease: FLUID_EASE }}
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
                </div>

                <div className="bezel-outer span-5">
                  <div className="bezel-inner" style={{ display: 'flex', flexDirection: 'column' }}>
                    <button
                      type="button"
                      className="evidence-trigger"
                      aria-label={`Inspect field evidence for ${activeProject.title} (${selectedProjectImgIdx + 1} of ${projectImages.length})`}
                      onClick={() => {
                        if (projectImages.length > 0) {
                          setLightbox({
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
                              minHeight: 300,
                              maxHeight: 370,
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
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── 03 · EXPERIENCE ── */}
          <motion.section
            id="field"
            ref={(el) => { sectionRefs.current[2] = el; }}
            className="chapter-section"
            {...sectionReveal}
          >
            <div className="stage-container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <h2 className="display-h2">{PORTFOLIO_DATA.labels.expTitle}</h2>

              <div className="split-grid" style={{ alignItems: 'stretch' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} role="group" aria-label="Select Role">
                  {PORTFOLIO_DATA.experience.map((exp, idx) => {
                    const active = idx === selectedExpIdx;
                    return (
                      <motion.button
                        key={`${exp.company}-${exp.role}`}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedExpIdx(idx)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.35, ease: FLUID_EASE }}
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
                                fontSize: '1.08rem',
                                fontWeight: 500,
                                color: 'var(--text-primary)',
                              }}
                            >
                              {exp.role}
                            </div>
                            <div
                              className="tabular-nums"
                              style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}
                            >
                              {exp.company} · {exp.period}
                            </div>
                          </div>
                          <span
                            className="tabular-nums"
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 12,
                              color: active ? 'var(--accent-indigo)' : 'var(--text-muted)',
                            }}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                      </motion.button>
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
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeExp.company}-${activeExp.role}`}
                        initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                        transition={{ duration: 0.42, ease: FLUID_EASE }}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: 24,
                          height: '100%',
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 12,
                              letterSpacing: '0.12em',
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
                              fontSize: '0.96rem',
                            }}
                          >
                            {activeExp.points.map((pt) => (
                              <li key={pt} style={{ display: 'flex', gap: 10 }}>
                                <span style={{ color: 'var(--accent-emerald)' }} aria-hidden="true">—</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {activeExp.images && activeExp.images.length > 0 && (
                          <button
                            type="button"
                            className="pill-cta pill-cta--ghost"
                            style={{ alignSelf: 'flex-start' }}
                            onClick={() =>
                              setLightbox({
                                images: activeExp.images!.map(resolveAsset),
                                index: 0,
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
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── 04 · CAPABILITIES ── */}
          <motion.section
            id="capabilities"
            ref={(el) => { sectionRefs.current[3] = el; }}
            className="chapter-section"
            {...sectionReveal}
          >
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
                  <motion.div
                    key={st.label}
                    className="bezel-outer span-3"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.07, ease: FLUID_EASE }}
                  >
                    <div className="bezel-inner" style={{ padding: '22px 24px' }}>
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
                    </div>
                  </motion.div>
                ))}

                {(
                  [
                    { title: 'Fullstack Web', items: PORTFOLIO_DATA.skills.webDev },
                    { title: 'DevOps & Infrastructure', items: PORTFOLIO_DATA.skills.devops },
                    { title: 'Networking & MikroTik', items: PORTFOLIO_DATA.skills.networking },
                    { title: 'FTTH & Optical', items: PORTFOLIO_DATA.skills.ftth },
                  ] as const
                ).map((group, idx) => (
                  <motion.div
                    key={group.title}
                    className="bezel-outer span-6"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: 0.14 + idx * 0.08, ease: FLUID_EASE }}
                  >
                    <div className="bezel-inner" style={{ padding: '24px 28px' }}>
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
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ── 05 · CREDENTIALS ── */}
          <motion.section
            id="credentials"
            ref={(el) => { sectionRefs.current[4] = el; }}
            className="chapter-section"
            {...sectionReveal}
          >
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
                        <span className="tab-pill-label">{grp.category}</span>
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
                        fontSize: 12,
                        letterSpacing: '0.14em',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Academic Background
                    </div>
                    {PORTFOLIO_DATA.education.map((edu, idx) => (
                      <div
                        key={edu.institution}
                        style={{
                          paddingBottom: idx === PORTFOLIO_DATA.education.length - 1 ? 0 : 16,
                          borderBottom:
                            idx === PORTFOLIO_DATA.education.length - 1
                              ? 'none'
                              : '1px solid var(--hairline)',
                        }}
                      >
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', fontWeight: 500 }}>
                          {edu.institution}
                        </div>
                        <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                          {edu.degree}
                        </div>
                        <div
                          className="tabular-nums"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 12,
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
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCertGroup.category}
                        initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                        transition={{ duration: 0.38, ease: FLUID_EASE }}
                      >
                        <div
                          className="tabular-nums"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 12,
                            letterSpacing: '0.14em',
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
                              className="cert-row-btn"
                              onClick={() =>
                                setLightbox({
                                  images: [resolveAsset(cert.pdf)],
                                  index: 0,
                                  title: cert.name,
                                })
                              }
                            >
                              <span>{cert.name}</span>
                              <span style={{ color: 'var(--text-muted)' }}>
                                <ArrowUpRightThin size={15} />
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── 06 · CONTACT ── */}
          <motion.section
            id="contact"
            ref={(el) => { sectionRefs.current[5] = el; }}
            className="chapter-section"
            {...sectionReveal}
          >
            <div className="stage-container">
              <div className="bezel-outer">
                <div
                  className="bezel-inner"
                  style={{
                    padding: 'clamp(32px, 5vw, 64px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 26,
                  }}
                >
                  <h2 className="display-h1" style={{ maxWidth: '16ch' }}>
                    Let&apos;s build resilient systems.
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
                      onClick={handleCopyEmail}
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
              </div>
            </div>
          </motion.section>
        </main>

        {/* Double-Bezel Evidence / Certificate Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Preview: ${lightbox.title}`}
              className="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: FLUID_EASE }}
              onClick={() => setLightbox(null)}
            >
              <motion.div
                className="bezel-outer"
                style={{ maxWidth: 920, width: '100%' }}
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
                      gap: 12,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                        {lightbox.title}
                      </span>
                      {lightbox.images.length > 1 && (
                        <span
                          className="tabular-nums"
                          style={{
                            marginLeft: 12,
                            fontFamily: 'var(--font-mono)',
                            fontSize: 12,
                            color: 'var(--text-muted)',
                          }}
                        >
                          {lightbox.index + 1} / {lightbox.images.length}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {lightbox.images.length > 1 &&
                        lightbox.images.map((_, imgIdx) => (
                          <button
                            key={imgIdx}
                            type="button"
                            aria-pressed={imgIdx === lightbox.index}
                            className={`gallery-pill tabular-nums ${imgIdx === lightbox.index ? 'is-active' : ''}`}
                            onClick={() =>
                              setLightbox((prev) => (prev ? { ...prev, index: imgIdx } : null))
                            }
                          >
                            0{imgIdx + 1}
                          </button>
                        ))}
                      <button
                        ref={lightboxCloseRef}
                        type="button"
                        aria-label="Close Preview"
                        onClick={() => setLightbox(null)}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 9999,
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid var(--hairline-strong)',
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
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${lightbox.title}-${lightbox.index}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.32, ease: FLUID_EASE }}
                    >
                      <SafeImage
                        src={lightbox.images[lightbox.index]}
                        alt={`${lightbox.title} — image ${lightbox.index + 1}`}
                        lazy={false}
                        style={{
                          width: '100%',
                          maxHeight: '72dvh',
                          objectFit: 'contain',
                          borderRadius: '1rem',
                          display: 'block',
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
