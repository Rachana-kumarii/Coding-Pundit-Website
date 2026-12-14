import Script from 'next/script';

import type { InlineScriptProps } from './InlineScript.interface';

export function InlineScript({ html }: InlineScriptProps) {
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      id="pundit-preloader-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
