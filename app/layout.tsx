import { Inter } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { Provider } from '@/components/provider';
import { PwaRegister } from '@/components/pwa-register';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NETLIFY === 'true'
    ? process.env.URL || 'https://graphic-design-kb.netlify.app'
    : `https://hillel-k.github.io${basePath}`);

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'Graphic Design KB',
    template: '%s · Graphic Design KB',
  },
  description:
    'Modular Graphic Design Knowledge Base — Print, Packaging, InDesign & Multi-Channel Workflows',
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Design KB',
  },
  icons: {
    icon: [
      { url: `${basePath}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { url: `${basePath}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>
          {children}
          <PwaRegister />
        </Provider>
      </body>
    </html>
  );
}
