import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { FLUID_EASE, resolveAsset, type LightboxState } from '../../lib/theme';
import { ArrowUpRightThin, SafeImage } from '../Icons';

interface ProjectsPageProps {
  onOpenLightbox: (state: LightboxState) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <div className="identity-stamp" style={{ marginBottom: 10 }}>
            <span>SELECTED WORK</span>
          </div>
          <h1 className="display-h2">All Projects</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', maxWidth: '58ch', marginTop: 10 }}>
            {PORTFOLIO_DATA.labels.projSub}
          </p>
        </div>

        <div className="page-filter-bar" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              aria-pressed={activeCategory === cat}
              className="tab-pill-btn"
              onClick={() => setActiveCategory(cat)}
            >
              {activeCategory === cat && (
                <motion.span
                  layoutId="projects-filter-pill"
                  className="tab-pill-bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              )}
              <span className="tab-pill-label">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filtered.map((project) => {
          const images = project.images ?? [];
          const cover = images[0] ?? '';

          return (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: FLUID_EASE }}
              className="project-card"
            >
              {cover && (
                <button
                  type="button"
                  className="project-card-media"
                  onClick={() =>
                    onOpenLightbox({
                      images,
                      index: 0,
                      title: project.title,
                    })
                  }
                  aria-label={`Inspect ${project.title} photos`}
                >
                  <SafeImage
                    src={resolveAsset(cover)}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span className="project-card-media-badge">
                    {images.length > 1 ? `View Gallery (${images.length})` : 'Inspect'}
                    <ArrowUpRightThin size={13} />
                  </span>
                </button>
              )}

              <div className="project-card-body">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <span className="timeline-tag-pill">{project.category}</span>
                  <span
                    className="tabular-nums"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {project.period} · {project.location}
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    lineHeight: 1.25,
                    marginBottom: 12,
                  }}
                >
                  {project.title}
                </h2>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    marginBottom: 18,
                  }}
                >
                  {project.description.map((desc) => (
                    <li
                      key={desc}
                      style={{
                        display: 'flex',
                        gap: 10,
                        color: 'var(--text-secondary)',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ color: 'var(--accent-indigo)' }}>—</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto' }}>
                  {project.tech.map((t, idx) => (
                    <span
                      key={t}
                      className={`skill-chip ${idx < 2 ? 'skill-chip--core' : 'skill-chip--support'}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
