import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Binca International SPC | Frozen Dim Sum, Gyoza & B2B Food Supply in Oman',
  description: 'Authentic frozen Gyoza, Shumai, Hargao, Momos, and Prawn Tempura with certified cold-chain distribution in Oman.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
