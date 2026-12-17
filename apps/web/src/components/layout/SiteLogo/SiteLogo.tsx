import Link from 'next/link';

import { cn } from '@pundit/ui';

import { siteConfig } from '@/config';

import { LogoMark } from '../LogoMark';

import type { SiteLogoProps } from './SiteLogo.interface';

export function SiteLogo({ tone = 'dark' }: SiteLogoProps) {
  const isLight = tone === 'light';

  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={siteConfig.name}>
      <LogoMark
        tone={tone}
        className="h-8 w-auto transition-transform duration-500 group-hover:-translate-y-0.5"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[0.95rem] font-semibold uppercase tracking-[0.06em]',
            isLight ? 'text-ink-foreground' : 'text-brand-ink',
          )}
        >
          {siteConfig.shortName}
        </span>
        <span className="text-brand mt-1 font-mono text-[0.6rem] uppercase tracking-[0.3em]">
          {siteConfig.motto}
        </span>
      </span>
    </Link>
  );
}
