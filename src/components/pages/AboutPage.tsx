import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, getRoleTag, resolveAsset, type LightboxState } from '../../lib/theme';
import { ArrowUpRightThin, CheckThin, CopyThin, SafeImage } from '../Icons';
import { OrgBadge } from '../OrgBadge';

interface AboutPageProps {
  isDesktop: boolean;
  selectedExpIdx: number;
  setSelectedExpIdx: React.Dispatch<React.SetStateAction<number>>;
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenLightbox: (state: LightboxState) => void;
}

const ABOUT_SECTIONS = [
  { id: 'about-intro', label: 'Introduction' },
  { id: 'about-experience', label: 'Work Experience' },
  { id: 'about-education', label: 'Education' },
  { id: 'about-skills', label: 'Skills & Stack' },
] as const;

export const AboutPage: React.FC<AboutPageProps> = ({
  isDesktop,
  selectedExpIdx,
  setSelectedExpIdx,
  copiedEmail,
  onCopyEmail,
  onOpenLightbox,
}) => {
  const [activeSub, setActiveSub] = useState<string>('about-intro');
  const activeExp = PORTFOLIO_DATA.experience[selectedExpIdx];

  useEffect(() => {
    const els = ABOUT_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSub(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setActiveSub(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="page-container about-layout">
      {/* Left Sticky Sidebar (Michael-style editorial anchor navigation) */}
      <aside className="about-sidebar" aria-label="About sections">
        <div className="about-profile-card">
          <div className="about-avatar-frame">
            <SafeImage
              src={resolveAsset(PORTFOLIO_DATA.profile.photo)}
              alt="Rudy portrait"
              lazy={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
              }}
            />
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600 }}>
              {PORTFOLIO_DATA.profile.name}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Network Operation &amp; Fullstack Engineer
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--text-muted)',
                marginTop: 6,
              }}
            >
              {PORTFOLIO_DATA.profile.location}
            </div>
          </div>
        </div>

        <nav className="about-subnav">
          {ABOUT_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              className={`about-subnav-btn ${activeSub === sec.id ? 'is-active' : ''}`}
            >
              <span className="about-subnav-bar" aria-hidden="true" />
              <span>{sec.label}</span>
            </button>
          ))}
        </nav>

        <div className="about-quick-links">
          <button type="button" onClick={onCopyEmail} className="about-link-chip">
            <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            {copiedEmail ? <CheckThin size={13} /> : <CopyThin size={13} />}
          </button>
          <a
            href={PORTFOLIO_DATA.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="about-link-chip"
          >
            <span>LinkedIn</span>
            <ArrowUpRightThin size={13} />
          </a>
          <a
            href={PORTFOLIO_DATA.profile.github}
            target="_blank"
            rel="noreferrer"
            className="about-link-chip"
          >
            <span>GitHub</span>
            <ArrowUpRightThin size={13} />
          </a>
        </div>
      </aside>

      {/* Right Editorial Content Column */}
      <div className="about-content">
        {/* 1. INTRODUCTION */}
        <section id="about-intro" className="about-section">
          <div className="identity-stamp" style={{ marginBottom: 10 }}>
            <span>ABOUT ME</span>
          </div>
          <h1 className="display-h2" style={{ marginBottom: 18 }}>
            A bit about who I am.
          </h1>
          <div className="about-prose">
            <p>
              I&apos;m <strong>Rudy</strong>, a Network Operation Engineer &amp; Fullstack Developer
              based in Banjarmasin with <strong>5+ years of hands-on experience</strong> across ISP,
              FTTH optical distribution, and enterprise software environments.
            </p>
            <p>
              Currently working at <strong>PT Supra Primatama Nusantara (Biznet)</strong> handling
              distribution &amp; access network operations, fault isolation, and QoS analysis
              (Wireshark, iPerf3, GNS3). Previously, I built internal operational monitoring tools
              and automated Python data pipelines at <strong>PT Telkom Akses</strong> using Laravel,
              React, Docker, and Nginx — and maintained <strong>99%+ SLA compliance</strong> across
              FTTH access networks at <strong>PT Upaya Tehnik</strong>.
            </p>
            <p>
              I enjoy bridging physical network infrastructure with clean web software — from
              splicing 600-core fiber trunks and configuring MikroTik/Ruijie routers to shipping
              containerized fullstack dashboards.
            </p>
          </div>

          <div className="about-stats-row">
            {PORTFOLIO_DATA.stats.map((st) => (
              <div key={st.label} className="stat-pill-cloud">
                <div
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.65rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {st.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. WORK EXPERIENCE */}
        <section id="about-experience" className="about-section">
          <div className="identity-stamp" style={{ marginBottom: 8 }}>
            <span>CAREER TIMELINE</span>
          </div>
          <h2 className="display-h2" style={{ marginBottom: 24 }}>
            Work Experience
          </h2>

          <div className="surface-cloud" style={{ padding: 'clamp(20px, 3vw, 32px)' }}>
            <div className="timeline-list" role="group" aria-label="Work Experience">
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
                    onClick={() => setSelectedExpIdx(idx)}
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
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: '1 1 160px' }}>
                          <OrgBadge name={exp.company} role={exp.role} />
                          <span
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.02rem',
                              fontWeight: 600,
                              color: 'var(--text-primary)',
                            }}
                          >
                            {exp.company}
                          </span>
                        </div>
                        <span className="timeline-period-pill tabular-nums">{exp.period}</span>
                      </div>

                      <div
                        style={{
                          marginTop: 8,
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                          {exp.role}
                        </span>
                        <span className="timeline-tag-pill">{tag}</span>
                      </div>

                      {/* Inline expanded bullet points for active role */}
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: FLUID_EASE }}
                            style={{ overflow: 'hidden' }}
                          >
                            <ul
                              style={{
                                listStyle: 'none',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 8,
                                marginTop: 14,
                                paddingTop: 12,
                                borderTop: '1px solid var(--hairline)',
                              }}
                            >
                              {exp.points.map((pt) => (
                                <li
                                  key={pt}
                                  style={{
                                    display: 'flex',
                                    gap: 10,
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.88rem',
                                    lineHeight: 1.6,
                                  }}
                                >
                                  <span style={{ color: 'var(--accent-indigo)' }}>—</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>

                            {activeExp.images && activeExp.images.length > 0 && (
                              <button
                                type="button"
                                className="about-evidence-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenLightbox({
                                    images: activeExp.images!.map(resolveAsset),
                                    index: 0,
                                    title: `${activeExp.role} — ${activeExp.company}`,
                                  });
                                }}
                              >
                                <span>Inspect Field Photo</span>
                                <ArrowUpRightThin size={14} />
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. EDUCATION */}
        <section id="about-education" className="about-section">
          <div className="identity-stamp" style={{ marginBottom: 8 }}>
            <span>ACADEMIC</span>
          </div>
          <h2 className="display-h2" style={{ marginBottom: 24 }}>
            Education
          </h2>

          <div className="surface-cloud" style={{ padding: 'clamp(20px, 3vw, 32px)' }}>
            <div className="timeline-list">
              {PORTFOLIO_DATA.education.map((edu, idx) => {
                const isLast = idx === PORTFOLIO_DATA.education.length - 1;
                return (
                  <div key={edu.institution} className="timeline-step is-active" style={{ cursor: 'default' }}>
                    {!isLast && <div className="timeline-line" aria-hidden="true" />}
                    <div className="timeline-node tabular-nums">{idx + 1}</div>
                    <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: '1 1 200px' }}>
                          <OrgBadge name={edu.institution} />
                          <div>
                            <div
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.02rem',
                                fontWeight: 600,
                              }}
                            >
                              {edu.institution}
                            </div>
                            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                              {edu.degree}
                            </div>
                          </div>
                        </div>
                        <span className="timeline-period-pill tabular-nums">{edu.period}</span>
                      </div>
                      <div
                        className="tabular-nums"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12,
                          color: 'var(--accent-indigo)',
                          marginTop: 8,
                        }}
                      >
                        {edu.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. SKILLS & STACK */}
        <section id="about-skills" className="about-section">
          <div className="identity-stamp" style={{ marginBottom: 8 }}>
            <span>CAPABILITIES</span>
          </div>
          <h2 className="display-h2" style={{ marginBottom: 24 }}>
            Things I work with
          </h2>

          <div className="about-skills-grid">
            {(
              [
                { title: 'Networking & Infrastructure', items: PORTFOLIO_DATA.skills.networking },
                { title: 'FTTH & Optical Systems', items: PORTFOLIO_DATA.skills.ftth },
                { title: 'Server, DevOps & Databases', items: PORTFOLIO_DATA.skills.devops },
                { title: 'Automation & Web Stack', items: PORTFOLIO_DATA.skills.webDev },
              ] as const
            ).map((group, idx) => (
              <div
                key={group.title}
                className={`surface-organic ${idx % 2 === 1 ? 'surface-organic--alt' : ''}`}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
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
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
