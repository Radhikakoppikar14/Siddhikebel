import { useEffect, useState } from 'react';

/**
 * Height (px) that is left on screen below the sticky header (and, optionally, the thin orange
 * contact bar above it) on laptop and desktop screens (>= 1024 px wide). Used to make the home
 * screen and each brand section fit inside ONE view (100vh) without cutting anything off.
 * Returns undefined on phones/tablets, where sections simply grow with their content.
 */
export const useFitHeight = (includeTopBar: boolean): number | undefined => {
  const [h, setH] = useState<number | undefined>(undefined);

  useEffect(() => {
    const measure = () => {
      if (window.innerWidth < 1024) {
        setH(undefined);
        return;
      }
      const header = document.querySelector('header') as HTMLElement | null;
      const headerH = header ? header.offsetHeight : 0;
      const bar = includeTopBar ? (header?.previousElementSibling as HTMLElement | null) : null;
      const barH = bar ? bar.offsetHeight : 0;
      setH(Math.max(420, window.innerHeight - headerH - barH));
    };
    measure();
    window.addEventListener('resize', measure);
    // header height can change after fonts load
    const t = window.setTimeout(measure, 400);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(t);
    };
  }, [includeTopBar]);

  return h;
};