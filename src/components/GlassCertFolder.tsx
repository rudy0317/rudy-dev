import React, { useEffect, useRef, useState } from 'react';
import { resolveAsset } from '../lib/theme';

const FOLDER_BACK_PATH =
  'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
const FOLDER_FRONT_PATH =
  'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z';

const buildSvgMask = (w: number, h: number, d: string): React.CSSProperties => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><path fill="#000" d="${d}"/></svg>`;
  const uri = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    WebkitMaskImage: uri,
    maskImage: uri,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
  };
};

const FOLDER_BACK_MASK = buildSvgMask(340, 272, FOLDER_BACK_PATH);
const FOLDER_FRONT_MASK = buildSvgMask(340, 198, FOLDER_FRONT_PATH);

export const GlassCertFolder: React.FC<{
  label: string;
  count: number;
  certs: { name: string; pdf: string }[];
  isActiveCategory: boolean;
  width?: number;
  onSelectCategory: () => void;
  onInspectCert: (cert: { name: string; pdf: string }) => void;
}> = ({
  label,
  count,
  certs,
  isActiveCategory,
  width = 258,
  onSelectCategory,
  onInspectCert,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const scale = width / 340;
  const visibleSheets = certs.slice(0, 4);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--gf-px', px.toFixed(3));
        el.style.setProperty('--gf-py', py.toFixed(3));
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--gf-px', '0');
        el.style.setProperty('--gf-py', '0');
      });
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="gf-root"
      data-open={open ? 'true' : undefined}
      style={{
        width,
        height: 318 * scale,
      }}
    >
      <div
        className="gf-stage"
        style={{
          transform: `translateY(${46 * scale}px) scale(${scale})`,
        }}
      >
        <div className="gf-tilt">
          <div className="gf-shadow" aria-hidden="true" />

          <div className="gf-back" style={FOLDER_BACK_MASK} aria-hidden="true">
            <div className="gf-back-sheen" />
          </div>

          <svg className="gf-rim gf-back-rim" viewBox="0 0 340 272" aria-hidden="true">
            <path
              d={FOLDER_BACK_PATH}
              style={{
                stroke: isActiveCategory ? 'rgba(212, 163, 115, 0.55)' : undefined,
              }}
            />
          </svg>

          <div className="gf-files" role="list" aria-label={`${label} previews`}>
            {visibleSheets.map((c, idx) => {
              const total = visibleSheets.length;
              const slot = total <= 1 ? 0 : (idx / (total - 1)) * 2 - 1;
              const depth = total - 1 - idx;
              const jx = ((idx % 2 === 0 ? 1 : -1) * 3.5).toFixed(1) + 'px';
              const jr = ((idx % 2 === 0 ? -1 : 1) * 1.4).toFixed(1) + 'deg';

              return (
                <button
                  key={c.name}
                  type="button"
                  className="gf-sheet"
                  style={
                    {
                      '--gf-slot': slot,
                      '--gf-depth': depth,
                      '--gf-jx': jx,
                      '--gf-jr': jr,
                      zIndex: idx + 1,
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    onSelectCategory();
                    onInspectCert(c);
                  }}
                  title={`Inspect ${c.name}`}
                >
                  <img
                    src={resolveAsset(c.pdf)}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="gf-sheet-img"
                  />
                  <span className="gf-sheet-caption">{c.name}</span>
                </button>
              );
            })}
          </div>

          <div className="gf-front" style={FOLDER_FRONT_MASK}>
            <div className="gf-tint" aria-hidden="true" />
            <div className="gf-spec" aria-hidden="true" />
            <svg className="gf-rim gf-front-rim" viewBox="0 0 340 198" aria-hidden="true">
              <path
                d={FOLDER_FRONT_PATH}
                stroke={
                  isActiveCategory
                    ? 'rgba(212, 163, 115, 0.72)'
                    : 'rgba(243, 239, 232, 0.38)'
                }
              />
            </svg>
            <button
              type="button"
              className="gf-hit"
              aria-expanded={open}
              aria-label={`${open ? 'Collapse' : 'Expand'} ${label} folder (${count} certificates)`}
              onClick={() => {
                setOpen((o) => !o);
                onSelectCategory();
              }}
            />
            <div className="gf-label">
              <span className="gf-meta tabular-nums">{String(count).padStart(2, '0')}</span>
              <span className="gf-title">{label}</span>
            </div>
          </div>

          <button
            type="button"
            className="gf-key"
            aria-label={`View all ${label} certificates`}
            onClick={() => {
              setOpen((o) => !o);
              onSelectCategory();
            }}
            style={
              isActiveCategory
                ? {
                    borderColor: 'rgba(212, 163, 115, 0.6)',
                    boxShadow: '0 0 14px rgba(212, 163, 115, 0.22)',
                  }
                : undefined
            }
          >
            <svg width="24" height="12" viewBox="0 0 30 12" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="1" y="1.5" width="8" height="9" rx="3.2" />
              <rect x="11" y="1.5" width="8" height="9" rx="3.2" />
              <rect x="21" y="1.5" width="8" height="9" rx="3.2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
