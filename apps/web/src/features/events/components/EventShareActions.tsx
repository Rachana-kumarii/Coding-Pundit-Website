'use client';

import { useState } from 'react';

import { env } from '@/lib/env';

interface EventShareActionsProps {
  title: string;
  slug: string;
}

export function EventShareActions({ title, slug }: EventShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const eventUrl = `${env.siteUrl}/events/${encodeURIComponent(slug)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(eventUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function shareEvent() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `Check out this event: ${title}`, url: eventUrl });
      } catch {
        return;
      }
    } else {
      await copyLink();
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} - ${eventUrl}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyLink}
        className="border-border hover:bg-muted rounded-lg border px-3 py-2 text-sm font-medium"
      >
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="border-border hover:bg-muted rounded-lg border px-3 py-2 text-sm font-medium"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => void shareEvent()}
        className="border-border hover:bg-muted rounded-lg border px-3 py-2 text-sm font-medium"
      >
        Share
      </button>
    </div>
  );
}
