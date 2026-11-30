import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Shell, { viewport as vp } from '../shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://sugme.com'),
  title: 'sugme: маркетинг для клиник, юристов и сферы услуг',
  description:
    'Удалённая маркетинговая команда из Казахстана: сайты, ИИ-ассистенты, amoCRM и Битрикс24, Яндекс Директ и таргет для бизнеса в сфере услуг. Запуск от 105 000 ₸.',
  icons: { icon: '/favicon.svg' },
  alternates: { languages: { en: '/' } },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    title: 'sugme: маркетинг для клиник, юристов и сферы услуг',
    description: 'Сайт, ИИ-ассистент, CRM и реклама в одной системе. Запуск от 105 000 ₸.',
    images: ['/share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = vp;

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="ru">{children}</Shell>;
}
