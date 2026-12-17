import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn } from '@/components';

export default function NotFound() {
  return (
    <ContentColumn className="flex flex-col items-center py-32 text-center">
      <p className="from-primary to-primary/30 bg-gradient-to-b bg-clip-text font-mono text-8xl font-semibold text-transparent">
        404
      </p>
      <h1 className="text-foreground mt-6 text-3xl font-semibold tracking-tight">
        This page does not exist
      </h1>
      <p className="text-muted-foreground mt-3 max-w-md">
        The link may be broken, or the page may have moved.
      </p>
      <Link href="/" className={cn(buttonVariants(), 'mt-10')}>
        <ArrowLeft />
        Back to home
      </Link>
    </ContentColumn>
  );
}
