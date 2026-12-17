import { ArrowUpRight, Mail } from 'lucide-react';
import Link from 'next/link';

import { footerNav, siteConfig } from '@/config';

import { ContentColumn } from '../ContentColumn';
import { FooterSignoff } from '../FooterSignoff';
import { SiteLogo } from '../SiteLogo';

import { SITE_FOOTER_BACK_TO_TOP_LABEL, SITE_FOOTER_CONTACT_HEADING } from './SiteFooter.constants';

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground relative isolate overflow-hidden">
      <div className="bg-primary/30 pointer-events-none absolute -top-40 right-0 -z-10 size-[28rem] rounded-full blur-3xl" />
      <div className="bg-gold/10 pointer-events-none absolute -bottom-40 left-10 -z-10 size-96 rounded-full blur-3xl" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <ContentColumn className="grid gap-12 pb-8 pt-20 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <SiteLogo tone="light" />
          <p className="text-ink-foreground/60 max-w-xs text-sm leading-6">
            {siteConfig.description}
          </p>
        </div>

        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-4">
            <h2 className="text-ink-foreground/40 font-mono text-xs uppercase tracking-[0.2em]">
              {group.title}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-ink-foreground/75 hover:text-ink-foreground group inline-flex items-center gap-1 transition-colors"
                  >
                    <span className="bg-gold h-px w-0 transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-4">
          <h2 className="text-ink-foreground/40 font-mono text-xs uppercase tracking-[0.2em]">
            {SITE_FOOTER_CONTACT_HEADING}
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-ink-foreground/75 hover:text-ink-foreground inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="size-4" />
                {siteConfig.contactEmail}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-foreground/75 hover:text-ink-foreground inline-flex items-center gap-1 transition-colors"
              >
                GitHub
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </ContentColumn>

      <ContentColumn>
        <FooterSignoff wordmark={siteConfig.name} backToTopLabel={SITE_FOOTER_BACK_TO_TOP_LABEL} />
      </ContentColumn>

      <ContentColumn className="border-ink-foreground/10 text-ink-foreground/45 flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p>{siteConfig.institute}</p>
      </ContentColumn>
    </footer>
  );
}
