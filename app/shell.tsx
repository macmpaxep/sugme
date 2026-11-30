import type { ReactNode } from 'react';
import KitScripts from './kit-scripts';

/*
  type: service (an agency hired by clinics, law firms and trades; site-kind other)
  deal: hero split (re-dealt from film: no film), nav nav-split (no panel: no photographs), close close-type,
        footer footer-columns, rhythm dark-band, buttons arrow, mark wordmark, grounds none
  palette paper-grey-brass (newsprint grey, near-black ink, brass accent: dealt for law and consulting,
        chosen after the client asked for a more corporate look and no blue), type schibsted (Schibsted Grotesk),
        radius sharp
  moments: pinned-chapters in #how
  /ru: Schibsted Grotesk has no Cyrillic, so the Russian page sets in Golos Text, a grotesk of the same build.
*/

const BEFORE_PAINT = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`;

const FONTS = {
  en: 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&display=swap',
  ru: 'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..700&family=Schibsted+Grotesk:wght@400..700&display=swap',
};

export default function Shell({ lang, children }: { lang: 'en' | 'ru'; children: ReactNode }) {
  return (
    <html lang={lang} data-type="service" data-radius="sharp" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="alternate" hrefLang="en" href="https://sugme.com/" />
        <link rel="alternate" hrefLang="ru" href="https://sugme.com/ru" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS[lang]} rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        <link rel="stylesheet" href="/assets/ui/chat/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/notify/fragment.css" />
        <link rel="stylesheet" href="/assets/ui/checklist/fragment.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/site.css" />
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#e8e8e3' } as const;
