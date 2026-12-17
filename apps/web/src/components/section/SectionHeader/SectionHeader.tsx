import { cn } from '@pundit/ui';

import { ScrambleText, SplitHeading } from '../../motion';

import type { SectionHeaderProps } from './SectionHeader.interface';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'start',
  tone = 'default',
  action,
}: SectionHeaderProps) {
  const centered = align === 'center';
  const inverted = tone === 'inverted';

  return (
    <div
      className={cn(
        'mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between',
        centered && 'items-center text-center sm:flex-col sm:items-center',
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        <p
          className={cn(
            'reveal flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em]',
            inverted ? 'text-gold' : 'text-primary',
            centered && 'justify-center',
          )}
        >
          <span className={cn('h-px w-8', inverted ? 'bg-gold' : 'bg-primary')} />
          <ScrambleText>{eyebrow}</ScrambleText>
        </p>
        <SplitHeading
          className={cn(
            'mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl',
            inverted ? 'text-ink-foreground' : 'text-foreground',
          )}
        >
          {title}
        </SplitHeading>
        {description && (
          <p
            className={cn(
              'reveal mt-5 text-pretty text-lg leading-8',
              inverted ? 'text-ink-foreground/65' : 'text-muted-foreground',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="reveal shrink-0">{action}</div>}
    </div>
  );
}
