import type { ReactNode } from 'react';

import { ContentColumn } from '@/components';
import { siteConfig } from '@/config';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <ContentColumn className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
      <div className="bg-ink text-ink-foreground relative isolate hidden overflow-hidden rounded-[2rem] p-12 shadow-2xl lg:flex lg:min-h-[36rem] lg:flex-col lg:justify-end">
        <div className="bg-primary/50 motion-safe:animate-float absolute -right-24 -top-24 -z-10 size-96 rounded-full blur-3xl" />
        <div className="bg-gold/20 absolute -bottom-32 -left-16 -z-10 size-80 rounded-full blur-3xl" />
        <p className="text-gold font-mono text-xs uppercase tracking-[0.2em]">{siteConfig.name}</p>
        <p className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight">
          {siteConfig.tagline}
        </p>
        <p className="text-ink-foreground/60 mt-5 max-w-sm leading-7">{siteConfig.description}</p>
      </div>
      <div className="motion-safe:animate-fade-up mx-auto w-full max-w-md">{children}</div>
    </ContentColumn>
  );
}
