import type { Metadata } from 'next';
import Script from 'next/script';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';

import { PRELOADER_SCRIPT, SiteFooter } from '@/components';
import { siteConfig } from '@/config';
import { AuthAwareSiteHeader } from '@/features/auth';
import { env } from '@/lib/env';

import './globals.css';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: `${siteConfig.name} · NIT Arunachal Pradesh`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    description: siteConfig.description,
    type: 'website',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <Script
          id="preloader-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <AuthAwareSiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
