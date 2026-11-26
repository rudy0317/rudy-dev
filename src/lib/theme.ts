import { useEffect, useState } from 'react';

export const FLUID_EASE = [0.32, 0.72, 0, 1] as const;
export const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;

export interface LightboxState {
  images: string[];
  index: number;
  title: string;
}

export type PageId = 'home' | 'about' | 'projects' | 'achievements';

export const NAV_PAGES: readonly { id: PageId; label: string; hash: string }[] = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'about', label: 'About', hash: '#/about' },
  { id: 'projects', label: 'Projects', hash: '#/projects' },
  { id: 'achievements', label: 'Achievements', hash: '#/achievements' },
];

export const CHAPTERS = [
  { id: 'intro', index: '01', label: 'Intro' },
  { id: 'works', index: '02', label: 'Works' },
  { id: 'field', index: '03', label: 'Experience' },
  { id: 'capabilities', index: '04', label: 'Capabilities' },
  { id: 'credentials', index: '05', label: 'Credentials' },
  { id: 'contact', index: '06', label: 'Contact' },
] as const;

export const sectionReveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.4, ease: FLUID_EASE },
};

export const tabTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: FLUID_EASE },
};

export const resolveAsset = (path: string): string => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('/')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${path}`;
};

export const getRoleTag = (role: string, company: string): string => {
  const r = role.toLowerCase();
  if (r.includes('intern')) return 'Internship';
  if (r.includes('fullstack') || r.includes('web')) return 'Fullstack & DevOps';
  if (r.includes('quality')) return 'Quality Engineering';
  if (company.toLowerCase().includes('biznet')) return 'Distribution & Access';
  return 'FTTH Operations';
};

export const useIsDesktop = (breakpoint = '(min-width: 1024px)'): boolean => {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(breakpoint).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(breakpoint);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [breakpoint]);

  return isDesktop;
};
