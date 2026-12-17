import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium [&_svg]:size-3.5',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border border-border text-muted-foreground',
        glass: 'border border-white/15 bg-white/10 text-ink-foreground backdrop-blur',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  },
);
