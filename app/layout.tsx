import type { Metadata, Viewport } from 'next';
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
*/

export const metadata: Metadata = {
  metadataBase: new URL('https://sugme.com'),
  title: 'sugme: marketing for clinics, law firms and local trades',
  description:
    'A remote marketing team that builds websites, AI assistants, CRM and ad campaigns for local service businesses in the US and Europe. Launch from $1,900.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    title: 'sugme: marketing for clinics, law firms and local trades',
    description: 'Website, AI assistant, CRM and ads run as one system. Launch from $1,900.',
    images: ['/share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  // canonical: https://sugme.com/ once the domain points at this build
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#e8e8e3',
};

const BEFORE_PAINT = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="sharp"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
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
