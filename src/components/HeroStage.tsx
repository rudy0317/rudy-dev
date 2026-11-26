import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { FLUID_EASE, SHUTTER_EASE, resolveAsset } from '../lib/theme';
import { ArrowDownThin, ArrowUpRightThin, SafeImage } from './Icons';

/* ── Centered Layered Parallax Hero Stage (Scroll-only, restrained) ── */
export const CenteredParallaxHero: React.FC<{
  enabled: boolean;
  ready: boolean;
  onExploreWorks: () => void;
  onContact: () => void;
}> = ({ enabled, ready, onExploreWorks, onContact }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll-only depth
  const backScrollY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const midScrollY = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const frontScrollY = useTransform(scrollYProgress, [0, 1], [0, -6]);

  return (
    <motion.div
      ref={stageRef}
      className="hero-center-stage"
      initial={{ opacity: 0, y: 8 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.4, ease: FLUID_EASE }}
    >
      {/* Top Identity Stamp */}
      <div
        className="identity-stamp"
        style={{ justifyContent: 'center', marginBottom: 8 }}
      >
        <span>RUDY</span>
        <span aria-hidden="true">·</span>
        <span>FULLSTACK &amp; NETWORK OPS</span>
      </div>

      {/* Layered Visual Depth Sandwich */}
      <div className="hero-visual-stack">
        {/* LAYER 1 (Back): Giant Editorial Backdrop */}
        <motion.div
          className="hero-layer-back"
          style={{ y: enabled ? backScrollY : 0 }}
          aria-hidden="true"
        >
          <div>
            <div className="hero-backdrop-type">RUDY</div>
            <div className="hero-backdrop-sub">FULLSTACK &amp; NETWORK OPS</div>
          </div>
        </motion.div>

        {/* LAYER 2 (Center): Transparent Cutout Portrait + Rim-Light */}
        <motion.div
          className="hero-layer-center"
          style={{ y: enabled ? midScrollY : 0 }}
        >
          <div style={{ display: 'contents' }}>
            <div className="hero-rim-glow" aria-hidden="true" />
            <div className="hero-cutout-wrap">
              <SafeImage
                src={resolveAsset(PORTFOLIO_DATA.profile.photo)}
                alt="Rudy — Fullstack Developer and Network Operation Engineer"
                lazy={false}
                style={{
                  maxHeight: '64vh',
                  width: 'auto',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                  filter: 'grayscale(10%) contrast(1.08) drop-shadow(0 24px 48px rgba(0,0,0,0.72))',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* LAYER 3 PILLS (Front): Left & Right Telemetry Badges */}
        <motion.div
          className="bezel-outer hero-floating-badge hero-floating-badge--left"
          style={{ y: enabled ? frontScrollY : 0 }}
        >
          <div
            className="bezel-inner"
            style={{
              borderRadius: 'calc(1.25rem - 6px)',
              padding: '12px 18px',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.16em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              BANJARMASIN · ID
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.94rem',
                fontWeight: 500,
                marginTop: 2,
              }}
            >
              FTTH × Fullstack
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bezel-outer hero-floating-badge hero-floating-badge--right"
          style={{ y: enabled ? frontScrollY : 0 }}
        >
          <div
            className="bezel-inner"
            style={{
              borderRadius: 'calc(1.25rem - 6px)',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              textAlign: 'left',
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 9999,
                background: 'var(--accent-emerald)',
                boxShadow: '0 0 12px var(--accent-emerald)',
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
              <div className="tabular-nums" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                &gt;99% · 1000+ Cores
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* LAYER 3 FOREGROUND HEADLINE & CTAs */}
      <motion.div
        className="hero-layer-front"
        style={{ y: enabled ? frontScrollY : 0 }}
      >
        <h1 className="display-h1" style={{ maxWidth: '18ch', margin: '0 auto' }}>
          <span className="mask-line">
            <span style={{ display: 'block' }}>Code that understands</span>
          </span>
          <span className="mask-line">
            <span
              className="text-gradient"
              style={{
                display: 'block',
                fontWeight: 400,
              }}
            >
              the fiber below.
            </span>
          </span>
        </h1>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1.03rem',
            maxWidth: '60ch',
            lineHeight: 1.68,
            margin: '0 auto',
          }}
        >
          {PORTFOLIO_DATA.profile.summary}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 14,
            paddingTop: 4,
          }}
        >
          <button
            type="button"
            className="pill-cta"
            onClick={onExploreWorks}
          >
            <span>Explore Works</span>
            <span className="pill-cta-icon">
              <ArrowDownThin size={15} />
            </span>
          </button>

          <button
            type="button"
            className="pill-cta pill-cta--ghost"
            onClick={onContact}
          >
            <span>Get in Touch</span>
            <span className="pill-cta-icon">
              <ArrowUpRightThin size={15} />
            </span>
          </button>
        </div>

        <div className="scroll-cue">
          <span>Scroll to explore</span>
          <span style={{ display: 'inline-flex' }}>
            <ArrowDownThin size={13} />
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ── Photo-Anchored Split-Shutter Opening Intro ── */
export const OpticalSplitShutter: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1300;
    let raf = 0;
    let timer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = window.setTimeout(onComplete, 320);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <motion.div
      className="intro-shutter-stage"
      aria-hidden="true"
      onClick={onComplete}
      title="Click to skip intro"
    >
      <motion.div
        className="shutter-half shutter-half--top"
        initial={{ y: '0%' }}
        exit={{ y: '-102%' }}
        transition={{ duration: 0.9, ease: SHUTTER_EASE }}
      >
        <div className="intro-shutter-topbar">
          <div className="intro-shutter-meta">
            <span>PORTFOLIO</span>
          </div>
          <div className="intro-shutter-meta">
            <span>BANJARMASIN · ID</span>
          </div>
        </div>

        <div className="intro-shutter-center-top">
          <span className="intro-shutter-wordmark">RUDY</span>
          <span className="intro-shutter-pct tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </motion.div>

      <motion.div
        className="shutter-fiber-beam"
        initial={{ scaleX: 0.04, opacity: 0.5 }}
        animate={{
          scaleX: Math.max(0.06, progress / 100),
          opacity: progress >= 98 ? 1 : 0.85,
        }}
        exit={{ scaleX: 1.15, scaleY: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: FLUID_EASE }}
      />

      <motion.div
        className="shutter-half shutter-half--bottom"
        initial={{ y: '0%' }}
        exit={{ y: '102%' }}
        transition={{ duration: 0.9, ease: SHUTTER_EASE }}
      >
        <div className="intro-shutter-center-bottom">
          <span className="intro-shutter-status">FULLSTACK &amp; NETWORK ENGINEERING</span>
          <span className="intro-shutter-skip">CLICK TO SKIP</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
