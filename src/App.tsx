import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, ArrowUpRight, Award, GraduationCap, Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';

const GithubIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any },
};
const stagger = (i: number) => ({ ...fadeUp, transition: { ...fadeUp.transition, delay: i * 0.08 } });

const G = '#22d472';
const G_DIM = 'rgba(34,212,114,0.12)';
const G_BORDER = 'rgba(34,212,114,0.3)';
const SURF = '#121212';
const SURF2 = '#1a1a1a';
const BDR = '#212121';
const TXT = '#f2f2f2';
const MUTED = '#6b6b6b';
const SEC = '#a1a1aa';

const card: React.CSSProperties = {
  background: SURF, border: `1px solid ${BDR}`, borderRadius: '12px',
  transition: 'border-color 0.18s, box-shadow 0.18s',
};
const secLabel: React.CSSProperties = {
  fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: G,
  letterSpacing: '0.12em', textTransform: 'uppercase' as const, marginBottom: '12px',
};
const h2S: React.CSSProperties = {
  fontFamily: 'var(--font-main)', fontSize: 'clamp(2rem, 4vw, 2.8rem)',
  fontWeight: 800, letterSpacing: '-0.03em', color: TXT, lineHeight: 1.1, marginBottom: '16px',
};

export const App: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'net' | 'ftth'>('all');
  const p = PORTFOLIO_DATA;

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Stack', href: '#skills' },
    { label: 'Certifications', href: '#certifications' },
  ];

  const filteredProjects = p.projects.filter(proj => {
    if (activeTab === 'web') return proj.category.includes('Fullstack');
    if (activeTab === 'net') return proj.category.includes('Networking');
    if (activeTab === 'ftth') return proj.category.includes('FTTH');
    return true;
  });

  const hoverGreen = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderColor = G_BORDER;
    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 32px ${G_DIM}`;
  };
  const unhover = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderColor = BDR;
    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: TXT }}>

      {/* NAVBAR */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(12px)', borderBottom: `1px solid ${BDR}` }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          <a href="#" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '1rem', color: TXT, letterSpacing: '-0.02em' }}>Rudy</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: G }}>Fullstack Dev</div>
          </a>
          <nav className="desktop-nav" style={{ display: 'none', gap: '32px', alignItems: 'center' }}>
            {navLinks.map(l => (
              <a key={l.label} href={l.href}
                style={{ color: SEC, textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, transition: 'color 0.15s' }}
                onMouseOver={e => (e.currentTarget.style.color = TXT)}
                onMouseOut={e => (e.currentTarget.style.color = SEC)}>{l.label}</a>
            ))}
            <a href={`mailto:${p.profile.email}`}
              style={{ padding: '7px 16px', borderRadius: '6px', background: G, color: '#000', fontFamily: 'var(--font-main)', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none' }}
              onMouseOver={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseOut={e => (e.currentTarget.style.opacity = '1')}>Hire me &rarr;</a>
          </nav>
          <button onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: TXT, cursor: 'pointer' }} className="mobile-toggle">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden', background: SURF, borderBottom: `1px solid ${BDR}`, padding: '8px 24px 16px' }}>
              {navLinks.map(l => (
                <a key={l.label} href={l.href} onClick={() => setMobileOpen(false)}
                  style={{ display: 'block', padding: '10px 0', color: TXT, textDecoration: 'none', borderBottom: `1px solid ${BDR}`, fontSize: '0.9rem' }}>{l.label}</a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="about" style={{ padding: '100px 0 80px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '600px', height: '400px', pointerEvents: 'none', background: `radial-gradient(ellipse at center, ${G_DIM} 0%, transparent 70%)`, filter: 'blur(60px)', zIndex: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'center' }}>
          <motion.div {...fadeUp}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: '100px', background: G_DIM, border: `1px solid ${G_BORDER}`, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: G, letterSpacing: '0.1em', marginBottom: '24px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: G, display: 'inline-block' }} />
              AVAILABLE FOR HIRE
            </div>
            <h1 style={{ fontFamily: 'var(--font-main)', fontSize: 'clamp(2.6rem, 6vw, 4.5rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.0, color: TXT, marginBottom: '20px' }}>
              Building apps<br />
              <span style={{ color: G }}>people actually</span> use.
            </h1>
            <p style={{ color: SEC, fontSize: '1rem', lineHeight: 1.75, maxWidth: '460px', marginBottom: '32px' }}>
              Fullstack developer &amp; infrastructure-aware engineer. Laravel, React, Docker on the dev side &mdash; FTTH, OLT, and MikroTik RouterOS on the field side.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
              {p.stats.map((st, i) => (
                <div key={i} style={{ padding: '10px 16px', background: SURF, border: `1px solid ${BDR}`, borderRadius: '8px' }}>
                  <div style={{ fontFamily: 'var(--font-main)', fontWeight: 800, fontSize: '1.2rem', color: G }}>{st.value}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: MUTED, marginTop: '2px' }}>{st.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <motion.a href="#projects" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '11px 22px', borderRadius: '6px', background: G, color: '#000', fontWeight: 700, fontFamily: 'var(--font-main)', fontSize: '0.875rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                View projects <ArrowUpRight size={15} />
              </motion.a>
              <motion.a href={p.profile.github} target="_blank" rel="noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '11px 22px', borderRadius: '6px', background: 'transparent', border: `1px solid ${BDR}`, color: TXT, fontWeight: 600, fontFamily: 'var(--font-main)', fontSize: '0.875rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <GithubIcon size={16} /> GitHub
              </motion.a>
              <motion.a href={p.profile.linkedin} target="_blank" rel="noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '11px 22px', borderRadius: '6px', background: 'transparent', border: `1px solid ${BDR}`, color: TXT, fontWeight: 600, fontFamily: 'var(--font-main)', fontSize: '0.875rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <LinkedinIcon size={16} /> LinkedIn
              </motion.a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.02 }} onClick={() => setLightboxImg(p.profile.photo)}
              style={{ width: '100%', maxWidth: '300px', aspectRatio: '4/5', borderRadius: '12px', overflow: 'hidden', border: `1px solid ${BDR}`, cursor: 'pointer', background: SURF }}>
              <img src={p.profile.photo} alt="Rudy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </motion.div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '100%', maxWidth: '300px', background: SURF, border: `1px solid ${BDR}`, borderRadius: '8px', overflow: 'hidden', boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${G_DIM}` }}>
              <div style={{ padding: '10px 14px', borderBottom: `1px solid ${BDR}`, display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: MUTED }}>rudy.ts</span>
              </div>
              <div style={{ padding: '16px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.6, color: SEC }}>
                <div><span style={{ color: MUTED }}>// building resilient software</span></div>
                <div><span style={{ color: G }}>const</span> <span style={{ color: TXT }}>rudy</span> = {'{'}</div>
                <div style={{ paddingLeft: '12px' }}>role: <span style={{ color: G }}>"Fullstack &amp; Infra"</span>,</div>
                <div style={{ paddingLeft: '12px' }}>stack: [<span style={{ color: G }}>"Laravel"</span>, <span style={{ color: G }}>"React"</span>],</div>
                <div style={{ paddingLeft: '12px' }}>infra: [<span style={{ color: G }}>"FTTH"</span>, <span style={{ color: G }}>"MikroTik"</span>],</div>
                <div style={{ paddingLeft: '12px' }}>sla: <span style={{ color: G }}>"{'>'}99%"</span>,</div>
                <div style={{ paddingLeft: '12px' }}>open: <span style={{ color: G }}>true</span></div>
                <div>{'}'}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: '100px 0', borderTop: `1px solid ${BDR}` }}>
        <div className="container">
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}>
            <div style={secLabel}>Experience</div>
            <h2 style={h2S}>Work history.</h2>
          </motion.div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: '48px', border: `1px solid ${BDR}`, borderRadius: '12px', overflow: 'hidden' }}>
            {p.experience.map((exp, idx) => (
              <motion.div key={idx} {...stagger(idx)} whileInView={stagger(idx).animate} viewport={{ once: true }}
                style={{ padding: '28px 32px', background: idx % 2 === 0 ? SURF : '#111', borderBottom: idx < p.experience.length - 1 ? `1px solid ${BDR}` : 'none', display: 'grid', gridTemplateColumns: '1fr auto', gap: '24px', alignItems: 'start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <Briefcase size={15} style={{ color: G, flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '1rem', color: TXT }}>{exp.role}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: G, marginBottom: '12px' }}>{exp.company}</div>
                  <ul style={{ paddingLeft: '16px', color: SEC, fontSize: '0.875rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {exp.points.map((pt, i) => <li key={i}>{pt}</li>)}
                  </ul>
                  {exp.images && exp.images.length > 0 && (
                    <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
                      {exp.images.map((src, i) => (
                        <motion.div key={i} whileHover={{ scale: 1.03 }} onClick={() => setLightboxImg(src)}
                          style={{ width: '120px', height: '80px', borderRadius: '6px', overflow: 'hidden', border: `1px solid ${BDR}`, cursor: 'pointer', flexShrink: 0 }}>
                          <img src={src} alt="Evidence" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: MUTED }}>{exp.period}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: MUTED, marginTop: '4px' }}>{exp.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: '100px 0', borderTop: `1px solid ${BDR}` }}>
        <div className="container">
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '48px' }}>
            <div>
              <div style={secLabel}>Projects</div>
              <h2 style={{ ...h2S, marginBottom: 0 }}>Selected work.</h2>
            </div>
            <div style={{ display: 'flex', gap: '4px', background: SURF, padding: '3px', borderRadius: '8px', border: `1px solid ${BDR}` }}>
              {([['all', 'All'], ['web', 'Web'], ['net', 'Networking'], ['ftth', 'FTTH']] as const).map(([id, label]) => (
                <button key={id} onClick={() => setActiveTab(id)}
                  style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: activeTab === id ? G : 'transparent', color: activeTab === id ? '#000' : SEC, fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, transition: 'all 0.15s' }}>
                  {label}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="bento-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, index) => {
                const isFeatured = index === 0 || index % 5 === 0;
                return (
                  <motion.div key={proj.title} layout
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={isFeatured ? 'bento-col-8' : 'bento-col-4'}
                    onMouseOver={hoverGreen} onMouseOut={unhover}
                    style={{ ...card, padding: isFeatured ? '28px' : '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: G, marginBottom: '6px', letterSpacing: '0.1em' }}>{proj.category.toUpperCase()}</div>
                        <h3 style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: isFeatured ? '1.2rem' : '1rem', color: TXT, lineHeight: 1.3 }}>{proj.title}</h3>
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: MUTED, flexShrink: 0, paddingTop: '2px' }}>{proj.period}</span>
                    </div>
                    <ul style={{ paddingLeft: '16px', color: SEC, fontSize: '0.875rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '4px', margin: 0 }}>
                      {proj.description.map((d, i) => <li key={i}>{d}</li>)}
                    </ul>
                    {proj.images && proj.images.length > 0 && (
                      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(proj.images.length, isFeatured ? 3 : 2)}, 1fr)`, gap: '8px' }}>
                        {proj.images.map((src, i) => (
                          <motion.div key={i} whileHover={{ scale: 1.02 }} onClick={() => setLightboxImg(src)}
                            style={{ height: isFeatured ? '140px' : '100px', borderRadius: '6px', overflow: 'hidden', border: `1px solid ${BDR}`, cursor: 'pointer' }}>
                            <img src={src} alt="Evidence" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </motion.div>
                        ))}
                      </div>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '12px', borderTop: `1px solid ${BDR}` }}>
                      {proj.tech.map(t => (
                        <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: MUTED, background: SURF2, padding: '3px 8px', borderRadius: '4px' }}>{t}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="skills" style={{ padding: '100px 0', borderTop: `1px solid ${BDR}`, background: SURF }}>
        <div className="container">
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}>
            <div style={secLabel}>Stack</div>
            <h2 style={h2S}>The tools I work with.</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '48px' }}>
            {[
              { title: 'Web Development', items: p.skills.webDev },
              { title: 'DevOps & Server', items: p.skills.devops },
              { title: 'Network & Routing', items: p.skills.networking },
              { title: 'FTTH & Optical', items: p.skills.ftth },
            ].map((cat, ci) => (
              <motion.div key={cat.title} {...stagger(ci)} whileInView={stagger(ci).animate} viewport={{ once: true }}
                onMouseOver={hoverGreen} onMouseOut={unhover}
                style={{ ...card, padding: '24px', background: '#111' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: G, letterSpacing: '0.12em', marginBottom: '16px' }}>{cat.title.toUpperCase()}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {cat.items.map(s => (
                    <span key={s} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: SEC, background: SURF2, border: `1px solid ${BDR}`, padding: '5px 10px', borderRadius: '6px' }}>{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: '100px 0', borderTop: `1px solid ${BDR}` }}>
        <div className="container">
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}>
            <div style={secLabel}>Education</div>
            <h2 style={h2S}>Academic background.</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '48px' }}>
            {p.education.map((edu, idx) => (
              <motion.div key={idx} {...stagger(idx)} whileInView={stagger(idx).animate} viewport={{ once: true }}
                style={{ ...card, padding: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <GraduationCap size={16} style={{ color: G }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: G }}>{edu.period}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '1.1rem', color: TXT, marginBottom: '4px' }}>{edu.institution}</div>
                <div style={{ color: SEC, fontSize: '0.875rem', marginBottom: '12px' }}>{edu.degree}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: MUTED }}>{edu.detail}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding: '100px 0', borderTop: `1px solid ${BDR}`, background: SURF }}>
        <div className="container">
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}>
            <div style={secLabel}>Credentials</div>
            <h2 style={h2S}>Certifications.</h2>
            <p style={{ color: SEC, fontSize: '0.9rem', marginTop: '-8px' }}>
              Verified credentials from Cisco, Telkom Akses, IBM and Universities. Click any certificate to preview.
            </p>
          </motion.div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginTop: '48px' }}>
            {p.groupedCertifications.map((group, gi) => (
              <motion.div key={gi} {...stagger(gi)} whileInView={stagger(gi).animate} viewport={{ once: true }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <Award size={15} style={{ color: G }} />
                  <span style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '0.95rem', color: TXT }}>{group.category}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: MUTED, marginLeft: 'auto' }}>{group.certs.length} items</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }} className="custom-scroll">
                  {group.certs.map((cert, ci) => (
                    <motion.div key={ci} whileHover={{ scale: 1.02 }} onClick={() => setLightboxImg(cert.pdf)}
                      style={{ minWidth: '220px', width: '220px', ...card, background: '#111', cursor: 'pointer', overflow: 'hidden', flexShrink: 0 }}>
                      <div style={{ height: '130px', overflow: 'hidden', background: '#0a0a0a' }}>
                        <img src={cert.pdf.startsWith('/') || cert.pdf.startsWith('http') ? cert.pdf : `./${cert.pdf}`}
                          alt={cert.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      </div>
                      <div style={{ padding: '10px 12px' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: TXT, lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {cert.name}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '120px 0', borderTop: `1px solid ${BDR}`, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '500px', height: '300px', pointerEvents: 'none', background: `radial-gradient(ellipse, ${G_DIM} 0%, transparent 70%)`, filter: 'blur(60px)' }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <motion.div {...fadeUp} whileInView={fadeUp.animate} viewport={{ once: true }}>
            <div style={secLabel}>Contact</div>
            <h2 style={{ ...h2S, fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Let's build something.</h2>
            <p style={{ color: SEC, fontSize: '1rem', marginBottom: '8px' }}>Currently available</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '32px' }}>
              <motion.a href={`mailto:${p.profile.email}`} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '13px 28px', borderRadius: '6px', background: G, color: '#000', fontWeight: 700, fontFamily: 'var(--font-main)', fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={16} /> Start a conversation
              </motion.a>
              <motion.a href={p.profile.linkedin} target="_blank" rel="noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ padding: '13px 28px', borderRadius: '6px', background: 'transparent', border: `1px solid ${BDR}`, color: TXT, fontWeight: 600, fontFamily: 'var(--font-main)', fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <LinkedinIcon size={16} /> LinkedIn
              </motion.a>
            </div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: MUTED, marginTop: '24px' }}>
              Usually replies within 24 hours
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '32px 0', borderTop: `1px solid ${BDR}`, background: '#080808' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '0.95rem', color: TXT }}>Rudy</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: MUTED, marginTop: '2px' }}>Fullstack Developer and Infrastructure Engineer 2026</div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {[
              { href: p.profile.github, icon: <GithubIcon size={18} />, title: 'GitHub' },
              { href: p.profile.linkedin, icon: <LinkedinIcon size={18} />, title: 'LinkedIn' },
              { href: `mailto:${p.profile.email}`, icon: <Mail size={18} />, title: 'Email' },
            ].map(lnk => (
              <a key={lnk.title} href={lnk.href} target="_blank" rel="noreferrer" title={lnk.title}
                style={{ color: MUTED, transition: 'color 0.15s' }}
                onMouseOver={e => (e.currentTarget.style.color = G)}
                onMouseOut={e => (e.currentTarget.style.color = MUTED)}>
                {lnk.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', cursor: 'pointer' }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', maxWidth: '900px', width: '95%', maxHeight: '90vh', background: SURF, border: `1px solid ${BDR}`, borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '12px 16px', borderBottom: `1px solid ${BDR}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: MUTED }}>Document Preview</span>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <a href={lightboxImg.startsWith('/') || lightboxImg.startsWith('http') ? lightboxImg : `./${lightboxImg}`}
                    target="_blank" rel="noreferrer"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: G, textDecoration: 'none' }}>Open file</a>
                  <button onClick={() => setLightboxImg(null)}
                    style={{ background: 'none', border: 'none', color: MUTED, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div style={{ flexGrow: 1, overflow: 'auto', background: '#080808', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                {lightboxImg.toLowerCase().endsWith('.pdf') ? (
                  <object data={`${lightboxImg.startsWith('/') || lightboxImg.startsWith('http') ? lightboxImg : `./${lightboxImg}`}#toolbar=0`}
                    type="application/pdf" style={{ width: '100%', height: '70vh', borderRadius: '6px' }}>
                    <iframe src={lightboxImg.startsWith('/') || lightboxImg.startsWith('http') ? lightboxImg : `./${lightboxImg}`}
                      title="PDF" style={{ width: '100%', height: '70vh', border: 'none', borderRadius: '6px' }} />
                  </object>
                ) : (
                  <img src={lightboxImg.startsWith('/') || lightboxImg.startsWith('http') ? lightboxImg : `./${lightboxImg}`}
                    alt="Preview" style={{ maxHeight: '72vh', maxWidth: '100%', objectFit: 'contain', borderRadius: '6px', display: 'block' }} />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

