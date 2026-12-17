'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@pundit/ui';

import { POINTER_MOTION_QUERY } from '@/lib/gsap';

import {
  DOT_FIELD_GAP,
  DOT_FIELD_MAX_PIXEL_RATIO,
  DOT_FIELD_POINTER_RADIUS,
} from './DotField.constants';
import type { DotFieldProps } from './DotField.interface';

export function DotField({ className }: DotFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !context || !host) return;

    const styles = getComputedStyle(document.documentElement);
    const restColor = styles.getPropertyValue('--color-muted-foreground').trim();
    const activeColor = styles.getPropertyValue('--color-primary').trim();
    const isAnimated = window.matchMedia(POINTER_MOTION_QUERY).matches;
    const pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let isVisible = true;

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (let x = DOT_FIELD_GAP / 2; x < width; x += DOT_FIELD_GAP) {
        for (let y = DOT_FIELD_GAP / 2; y < height; y += DOT_FIELD_GAP) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          const pull = Math.max(0, 1 - distance / DOT_FIELD_POINTER_RADIUS);
          const wave = isAnimated ? (Math.sin(x * 0.018 + y * 0.012 + time * 0.0006) + 1) / 2 : 0;
          context.globalAlpha = 0.16 + wave * 0.08 + pull * 0.45;
          context.fillStyle = pull > 0 ? activeColor : restColor;
          context.beginPath();
          context.arc(x, y, 1 + pull * 1.3, 0, Math.PI * 2);
          context.fill();
        }
      }
      if (isAnimated && isVisible) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, DOT_FIELD_MAX_PIXEL_RATIO);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!isAnimated) draw(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
    };
    const onPointerLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      cancelAnimationFrame(frame);
      if (isAnimated && isVisible) frame = requestAnimationFrame(draw);
    });

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    if (isAnimated) {
      host.addEventListener('pointermove', onPointerMove);
      host.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  );
}
