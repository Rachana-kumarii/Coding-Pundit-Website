'use client';

import { useEffect, useRef } from 'react';

import { completeTopic } from '@/features/learn';

import type { TopicTrackerProps } from './LessonSection.interface';

const READ_DELAY = 800;

export function TopicTracker({ lessonSlug, topicId }: TopicTrackerProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = ref.current;
    if (!marker) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (!entry?.isIntersecting) return;

      timer = window.setTimeout(() => {
        completeTopic(lessonSlug, topicId);
        observer.disconnect();
      }, READ_DELAY);
    });

    observer.observe(marker);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [lessonSlug, topicId]);

  return <span ref={ref} aria-hidden="true" className="block h-px" />;
}
