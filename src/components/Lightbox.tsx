import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FLUID_EASE, type LightboxState } from '../lib/theme';
import { CloseThin, SafeImage } from './Icons';

interface LightboxProps {
  state: LightboxState;
  onClose: () => void;
  onIndex: (idx: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ state, onClose, onIndex }) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const lastFocused = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(timer);
      lastFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (state.images.length > 1) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          onIndex((state.index + 1) % state.images.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          onIndex((state.index - 1 + state.images.length) % state.images.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state, onClose, onIndex]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview: ${state.title}`}
      className="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: FLUID_EASE }}
      onClick={onClose}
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
        <div
          className="bezel-inner"
          style={{
            padding: 20,
            maxHeight: 'calc(100dvh - 32px)',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                {state.title}
              </span>
              {state.images.length > 1 && (
                <span
                  className="tabular-nums"
                  style={{
                    marginLeft: 12,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                  }}
                >
                  {state.index + 1} / {state.images.length}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              {state.images.length > 1 &&
                state.images.map((_, imgIdx) => (
                  <button
                    key={imgIdx}
                    type="button"
                    aria-pressed={imgIdx === state.index}
                    className={`gallery-pill tabular-nums ${imgIdx === state.index ? 'is-active' : ''}`}
                    onClick={() => onIndex(imgIdx)}
                  >
                    0{imgIdx + 1}
                  </button>
                ))}
              <button
                ref={closeRef}
                type="button"
                aria-label="Close Preview"
                onClick={onClose}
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
              key={`${state.title}-${state.index}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.32, ease: FLUID_EASE }}
            >
              <SafeImage
                src={state.images[state.index]}
                alt={`${state.title} — image ${state.index + 1}`}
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
  );
};
