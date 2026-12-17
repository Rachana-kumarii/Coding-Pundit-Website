import { ContentColumn } from '../ContentColumn';

import type { PageHeaderProps } from './PageHeader.interface';

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="border-border relative isolate overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="bg-primary/10 pointer-events-none absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full blur-3xl" />
      <ContentColumn className="py-20 text-center sm:py-24">
        <p className="text-primary motion-safe:animate-fade-up font-mono text-xs font-medium uppercase tracking-[0.2em]">
          {eyebrow}
        </p>
        <h1 className="text-foreground motion-safe:animate-fade-up mx-auto mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        <p className="text-muted-foreground motion-safe:animate-fade-up mx-auto mt-5 max-w-2xl text-pretty text-lg leading-8 [animation-delay:160ms]">
          {description}
        </p>
        {children && (
          <div className="motion-safe:animate-fade-up mt-8 flex justify-center [animation-delay:240ms]">
            {children}
          </div>
        )}
      </ContentColumn>
    </section>
  );
}
