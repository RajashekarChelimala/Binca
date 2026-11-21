import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Binca International | Raw Meat & Food Import Supply in Oman',
  description: 'Premium raw meat, food imports, and certified cold-chain supply in Oman.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
