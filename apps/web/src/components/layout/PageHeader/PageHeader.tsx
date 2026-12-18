import { cn } from '@pundit/ui';

import { ContentColumn } from '../ContentColumn';

import type { PageHeaderProps } from './PageHeader.interface';

export function PageHeader({
  eyebrow,
  title,
  description,
  size = 'default',
  children,
}: PageHeaderProps) {
  const compact = size === 'compact';

  return (
    <section className="border-border relative isolate overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="bg-primary/10 pointer-events-none absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full blur-3xl" />
      <ContentColumn className={cn('text-center', compact ? 'py-10 sm:py-12' : 'py-20 sm:py-24')}>
        <p className="text-primary motion-safe:animate-fade-up font-mono text-xs font-medium uppercase tracking-[0.2em]">
          {eyebrow}
        </p>
        <h1
          className={cn(
            'text-foreground motion-safe:animate-fade-up mx-auto max-w-3xl text-balance font-semibold tracking-tight [animation-delay:80ms]',
            compact ? 'mt-3 text-3xl sm:text-4xl' : 'mt-5 text-4xl sm:text-5xl',
          )}
        >
          {title}
        </h1>
        <p
          className={cn(
            'text-muted-foreground motion-safe:animate-fade-up mx-auto max-w-2xl text-pretty [animation-delay:160ms]',
            compact ? 'mt-3 leading-7' : 'mt-5 text-lg leading-8',
          )}
        >
          {description}
        </p>
        {children && (
          <div
            className={cn(
              'motion-safe:animate-fade-up flex justify-center [animation-delay:240ms]',
              compact ? 'mt-5' : 'mt-8',
            )}
          >
            {children}
          </div>
        )}
      </ContentColumn>
    </section>
  );
}
