'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { accountNav, primaryNav } from '@/config';
import { gsap, MOTION_OK_QUERY, useGSAP } from '@/lib/gsap';

import { SiteLogo } from '../SiteLogo';
import type { SiteHeaderProps } from './SiteHeader.interface';

export function SiteHeader({ userName, onLogout, sessionError }: SiteHeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
        },
      );
      const active = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
      gsap.set(indicatorRef.current, {
        x: active?.offsetLeft ?? 0,
        width: active?.offsetWidth ?? 0,
        autoAlpha: active ? 1 : 0,
      });
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      if (!isMenuOpen || !window.matchMedia(MOTION_OK_QUERY).matches) return;
      gsap.from('[data-menu-item]', {
        y: 24,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: 'expo.out',
      });
    },
    { scope: menuRef, dependencies: [isMenuOpen] },
  );

  const moveIndicator = (target: HTMLElement | null | undefined) => {
    gsap.to(indicatorRef.current, {
      x: target?.offsetLeft ?? 0,
      width: target?.offsetWidth ?? 0,
      autoAlpha: target ? 1 : 0,
      duration: window.matchMedia(MOTION_OK_QUERY).matches ? 0.5 : 0,
      ease: 'expo.out',
    });
  };

  const closeMenu = () => setIsMenuOpen(false);
  const handleLogout = async () => {
    if (await onLogout()) setIsMenuOpen(false);
  };
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const isRaised = isScrolled || isMenuOpen;

  return (
    <header ref={ref} className="sticky top-0 z-50 h-20 px-3 pt-3 sm:px-5">
      <div
        ref={progressRef}
        className="from-primary to-gold fixed inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r"
      />

      <div
        className={cn(
          'mx-auto flex h-14 items-center justify-between gap-6 rounded-full border pl-4 pr-2 transition-all duration-700 ease-[var(--ease-out-expo)]',
          isRaised
            ? 'border-border bg-card/75 max-w-5xl shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'max-w-6xl border-transparent bg-transparent',
        )}
      >
        <SiteLogo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul
            ref={navRef}
            className="relative flex items-center"
            onMouseLeave={() =>
              moveIndicator(navRef.current?.querySelector<HTMLElement>('[aria-current="page"]'))
            }
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="bg-secondary absolute left-0 top-0 h-full rounded-full opacity-0"
            />
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onMouseEnter={(event) => moveIndicator(event.currentTarget)}
                  onFocus={(event) => moveIndicator(event.currentTarget)}
                  className={cn(
                    'hover:text-foreground relative block rounded-full px-4 py-2 text-sm transition-colors',
                    isActive(item.href)
                      ? 'text-secondary-foreground font-medium'
                      : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1 md:flex">
          {userName ? (
            <>
              <span className="text-muted-foreground max-w-40 truncate px-3 text-sm">
                {userName}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href={accountNav.login.href}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                {accountNav.login.label}
              </Link>
              <Link
                href={accountNav.signup.href}
                className={cn(buttonVariants({ size: 'sm' }), 'rounded-full')}
              >
                {accountNav.signup.label}
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon' }),
            'rounded-full md:hidden',
          )}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div ref={menuRef}>
        {isMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="border-border bg-card/95 motion-safe:animate-fade-in mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-3xl border p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-menu-item
                onClick={closeMenu}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'font-display rounded-2xl px-4 py-3 text-lg',
                  isActive(item.href)
                    ? 'bg-secondary text-secondary-foreground font-medium'
                    : 'text-foreground/80',
                )}
              >
                {item.label}
              </Link>
            ))}
            <div data-menu-item className="mt-2 grid grid-cols-2 gap-2">
              {userName ? (
                <>
                  <span className="text-muted-foreground flex items-center px-3 text-sm">
                    {userName}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href={accountNav.login.href}
                    onClick={closeMenu}
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    {accountNav.login.label}
                  </Link>
                  <Link
                    href={accountNav.signup.href}
                    onClick={closeMenu}
                    className={buttonVariants()}
                  >
                    {accountNav.signup.label}
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
      {sessionError && (
        <p role="alert" className="text-destructive mx-auto mt-2 max-w-5xl text-right text-xs">
          {sessionError}
        </p>
      )}
    </header>
  );
}
