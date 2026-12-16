import Link from 'next/link';

import { primaryNav } from '@/config/navigation.config';
import { siteConfig } from '@/config/site.config';

export function SiteHeader() {
  return (
    <header className="border-b border-[#06663A] bg-[#087443] shadow-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <Link href="/" className="font-semibold text-white transition hover:text-[#F2B632]">
          {siteConfig.shortName}
        </Link>

        <ul className="flex items-center gap-6">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-white transition hover:text-[#F2B632]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
