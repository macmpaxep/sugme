'use client';

import { useEffect } from 'react';

/* The design kit's scripts (nav sheet, forms, hover layer, hero entrance, the pinned-chapters
   moment, diagrams) change the DOM. They load once React has hydrated the page, so React never
   sees their changes as a mismatch. */
const KIT = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
];

export default function KitScripts() {
  useEffect(() => {
    for (const src of KIT) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement('script');
      s.type = 'module';
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
