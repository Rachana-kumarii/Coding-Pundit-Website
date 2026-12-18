import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { SpotlightCard } from '@/components';

import type { LearnTileProps } from './LearnTracksSection.interface';

export function LearnTile({ title, description, href, label, icon: Icon }: LearnTileProps) {
  return (
    <Link
      href={href}
      className="rounded-card focus-visible:outline-primary group block focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <SpotlightCard className="h-full">
        <div className="flex h-full flex-col p-5">
          <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-10 items-center justify-center rounded-xl transition-colors duration-300">
            <Icon className="size-5" />
          </div>
          <h2 className="mt-4 font-semibold tracking-tight">{title}</h2>
          <p className="text-muted-foreground mt-1 text-sm leading-6">{description}</p>
          <span className="text-primary mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium">
            {label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </SpotlightCard>
    </Link>
  );
}
