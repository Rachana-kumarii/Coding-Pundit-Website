import { Info } from 'lucide-react';

import { cn } from '@pundit/ui';

interface AuthNoticeProps {
  message: string;
  tone?: 'info' | 'error';
}

export function AuthNotice({ message, tone = 'info' }: AuthNoticeProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'motion-safe:animate-fade-up flex gap-3 rounded-xl border p-4 text-sm leading-6',
        tone === 'error'
          ? 'border-destructive/20 bg-destructive/5 text-destructive'
          : 'border-primary/20 bg-secondary text-secondary-foreground',
      )}
    >
      <Info
        className={cn(
          'mt-0.5 size-4 shrink-0',
          tone === 'error' ? 'text-destructive' : 'text-primary',
        )}
      />
      {message}
    </p>
  );
}
