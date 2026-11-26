import { useEffect, useState, useCallback } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { PORTFOLIO_DATA } from './data/portfolio';
import {
  FLUID_EASE,
  NAV_PAGES,
  resolveAsset,
  useIsDesktop,
  type LightboxState,
  type PageId,
} from './lib/theme';
import { CenteredParallaxHero, OpticalSplitShutter } from './components/HeroStage';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FluidNavbar } from './components/FluidNavbar';
import { Lightbox } from './components/Lightbox';
import { ArrowUpRightThin, SafeImage } from './components/Icons';
import { ContactChapter } from './components/chapters/ContactChapter';
import { AboutPage } from './components/pages/AboutPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { AchievementsPage } from './components/pages/AchievementsPage';

const parseHashToPage = (): PageId => {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'about' || raw === 'field' || raw === 'capabilities') return 'about';
  if (raw === 'projects' || raw === 'project' || raw === 'works') return 'projects';
  if (raw === 'achievements' || raw === 'certificates' || raw === 'credentials') {
    return 'achievements';
  }
  return 'home';
};

export function App() {
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return false;
    const forced = new URLSearchParams(window.location.search).get('intro') === '1';
    if (forced) return false;
    if (import.meta.env.DEV) return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = window.sessionStorage.getItem('introSeen') === '1';
    return prefersReduced || seen;
  });

  const [activePage, setActivePage] = useState<PageId>(parseHashToPage);
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const [selectedCertGroupIdx, setSelectedCertGroupIdx] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashToPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    const target = NAV_PAGES.find((p) => p.id === page)?.hash ?? '#/';
    if (window.location.hash !== target) {
      window.history.pushState(null, '', target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const setLightboxIndex = useCallback(
    (idx: number) =>
      setLightbox((prev) => (prev ? { ...prev, index: idx } : null)),
    []
  );

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem('introSeen', '1');
    } catch {
      // sessionStorage unavailable
    }
    setIntroDone(true);
  }, []);

  const featuredProjects = PORTFOLIO_DATA.projects.slice(0, 2);

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100dvh' }}>
        {/* Optical Pulse & Split-Shutter Opening Animation */}
        <AnimatePresence>
          {!introDone && (
            <OpticalSplitShutter onComplete={handleIntroComplete} />
          )}
        </AnimatePresence>

        {/* Calm Ambient Backdrop & Film Grain */}
        <AmbientBackdrop scrollProgress={smoothProgress} />
        <div className="grain-overlay" aria-hidden="true" />

        {/* 4-Page Top Pill Navbar (Home · About · Projects · Achievements) */}
        <FluidNavbar
          activePage={activePage}
          smoothProgress={smoothProgress}
          onSelectPage={navigateTo}
        />

        {/* Active Page View */}
        <main className="story-main">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: FLUID_EASE }}
              >
                {/* Hero */}
                <section className="chapter-section">
                  <div className="stage-container">
                    <CenteredParallaxHero
                      enabled={isDesktop}
                      ready={introDone}
                      onExploreWorks={() => navigateTo('projects')}
                      onContact={() => navigateTo('about')}
                    />
                  </div>
                </section>

                {/* Home About Teaser */}
                <section className="chapter-section" style={{ minHeight: 'auto', paddingTop: 24 }}>
                  <div className="stage-container">
                    <div className="surface-cloud" style={{ padding: 'clamp(28px, 4vw, 48px)' }}>
                      <div className="identity-stamp" style={{ marginBottom: 10 }}>
                        <span>ABOUT ME</span>
                      </div>
                      <h2 className="display-h2" style={{ maxWidth: '22ch', marginBottom: 14 }}>
                        Fullstack software meets field network engineering.
                      </h2>
                      <p style={{ color: 'var(--text-secondary)', maxWidth: '62ch', fontSize: '0.98rem', lineHeight: 1.7 }}>
                        {PORTFOLIO_DATA.profile.summary}
                      </p>
                      <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                        <button
                          type="button"
                          className="pill-cta"
                          onClick={() => navigateTo('about')}
                        >
                          <span>Read Full About &amp; Experience</span>
                          <span className="pill-cta-icon">
                            <ArrowUpRightThin size={15} />
                          </span>
                        </button>
                        <button
                          type="button"
                          className="pill-cta pill-cta--ghost"
                          onClick={() => navigateTo('achievements')}
                        >
                          <span>View 19+ Certifications</span>
                          <span className="pill-cta-icon">
                            <ArrowUpRightThin size={15} />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Home Featured Projects Preview */}
                <section className="chapter-section" style={{ minHeight: 'auto', paddingTop: 24 }}>
                  <div className="stage-container">
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        gap: 16,
                        marginBottom: 24,
                      }}
                    >
                      <div>
                        <div className="identity-stamp" style={{ marginBottom: 8 }}>
                          <span>SELECTED WORK</span>
                        </div>
                        <h2 className="display-h2">Featured Projects</h2>
                      </div>
                      <button
                        type="button"
                        className="pill-cta pill-cta--ghost"
                        onClick={() => navigateTo('projects')}
                      >
                        <span>All Projects</span>
                        <span className="pill-cta-icon">
                          <ArrowUpRightThin size={15} />
                        </span>
                      </button>
                    </div>

                    <div className="projects-grid">
                      {featuredProjects.map((project) => {
                        const cover = project.images?.[0] ?? '';
                        return (
                          <article key={project.title} className="project-card">
                            {cover && (
                              <button
                                type="button"
                                className="project-card-media"
                                onClick={() =>
                                  setLightbox({
                                    images: project.images ?? [],
                                    index: 0,
                                    title: project.title,
                                  })
                                }
                              >
                                <SafeImage
                                  src={resolveAsset(cover)}
                                  alt={project.title}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                              </button>
                            )}
                            <div className="project-card-body">
                              <span className="timeline-tag-pill" style={{ alignSelf: 'flex-start', marginBottom: 10 }}>
                                {project.category}
                              </span>
                              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, marginBottom: 8 }}>
                                {project.title}
                              </h3>
                              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                {project.description[0]}
                              </p>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* Contact CTA */}
                <ContactChapter
                  isDesktop={isDesktop}
                  copiedEmail={copiedEmail}
                  onCopyEmail={handleCopyEmail}
                  sectionRef={() => {}}
                />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: FLUID_EASE }}
              >
                <AboutPage
                  isDesktop={isDesktop}
                  selectedExpIdx={selectedExpIdx}
                  setSelectedExpIdx={setSelectedExpIdx}
                  copiedEmail={copiedEmail}
                  onCopyEmail={handleCopyEmail}
                  onOpenLightbox={setLightbox}
                />
              </motion.div>
            )}

            {activePage === 'projects' && (
              <motion.div
                key="page-projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: FLUID_EASE }}
              >
                <ProjectsPage onOpenLightbox={setLightbox} />
              </motion.div>
            )}

            {activePage === 'achievements' && (
              <motion.div
                key="page-achievements"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: FLUID_EASE }}
              >
                <AchievementsPage
                  selectedCertGroupIdx={selectedCertGroupIdx}
                  setSelectedCertGroupIdx={setSelectedCertGroupIdx}
                  onOpenLightbox={setLightbox}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Double-Bezel Evidence / Certificate Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <Lightbox
              state={lightbox}
              onClose={closeLightbox}
              onIndex={setLightboxIndex}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
