import type { Metadata } from 'next';
import './style.css';

export const metadata: Metadata = {
  title: 'KhalidTech | Phones & Gadgets',
  description: 'Shop phones, gadgets and accessories across Nigeria.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
