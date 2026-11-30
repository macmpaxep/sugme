import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Shell, { viewport as vp } from '../shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://sugme.com'),
  title: 'sugme: marketing for clinics, law firms and local trades',
  description:
    'A remote marketing team that builds websites, AI assistants, CRM and ad campaigns for local service businesses in the US and Europe. Launch from $1,900.',
  icons: { icon: '/favicon.svg' },
  alternates: { languages: { ru: '/ru' } },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'sugme: marketing for clinics, law firms and local trades',
    description: 'Website, AI assistant, CRM and ads run as one system. Launch from $1,900.',
    images: ['/share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = vp;

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
