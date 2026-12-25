'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { accountNav, primaryNav } from '@/config';
import { gsap, MOTION_OK_QUERY, useGSAP } from '@/lib/gsap';

import { SiteLogo } from '../SiteLogo';
import type { SiteHeaderProps } from './SiteHeader.interface';

export function SiteHeader({ currentUser, onLogout, sessionError, search }: SiteHeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const profileRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeProfile = () => profileRef.current?.removeAttribute('open');

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (!profileRef.current?.contains(target)) closeProfile();
      if (!ref.current?.contains(target)) setIsMenuOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (profileRef.current?.open) {
        closeProfile();
        profileRef.current.querySelector('summary')?.focus();
      }

      if (menuRef.current?.childElementCount) {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPopState = () => {
      closeProfile();
      setIsMenuOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
    };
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

  const canManageContent =
    currentUser?.isSuperAdmin ||
    currentUser?.permissions.some(
      (permission) => permission === 'content:read' || permission === 'content:write',
    ) ||
    false;

  const roleLabel = currentUser?.isSuperAdmin
    ? 'Super Admin'
    : currentUser?.roles.map((role) => role.name).join(', ') || 'Student';

  const initials =
    currentUser?.fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'U';

  const profileLinks: { href: Route; label: string }[] = [
    { href: '/settings/profile', label: 'My Profile & Settings' },
    { href: '/learn', label: 'My Learning' },
    { href: '/practice', label: 'Practice' },
    { href: '/submissions', label: 'My Submissions' },
    { href: '/events', label: 'Events' },
    ...(canManageContent
      ? [
          { href: '/admin/problems' as Route, label: 'Manage Problems' },
          { href: '/admin/events' as Route, label: 'Manage Events' },
        ]
      : []),
  ];

  const logoutButtonClass = cn(buttonVariants({ size: 'sm' }), 'w-full rounded-full');

  return (
    <header ref={ref} className="sticky top-0 z-50 h-20 w-full min-w-0 px-3 pt-3 sm:px-5">
      <div
        ref={progressRef}
        className="from-primary to-gold fixed inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r"
      />

      <div
        className={cn(
          'mx-auto flex h-14 w-full min-w-0 items-center justify-between gap-2 rounded-full border pl-3 pr-2 transition-all duration-700 ease-[var(--ease-out-expo)] sm:gap-3 sm:pl-4',
          isRaised
            ? 'border-border bg-card/75 max-w-[67rem] shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'max-w-6xl border-transparent bg-transparent',
        )}
      >
        <div className="shrink-0">
          <SiteLogo />
        </div>

        <nav aria-label="Primary" className="hidden min-w-0 flex-1 justify-center xl:flex">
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
                    'hover:text-foreground relative block rounded-full px-2.5 py-2 text-sm transition-colors 2xl:px-3',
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

        <div onClick={closeMenu} className="ml-auto shrink-0 xl:ml-0">
          {search}
        </div>

        <div className="hidden shrink-0 items-center gap-1 xl:flex">
          {currentUser ? (
            <details ref={profileRef} className="group relative">
              <summary className="hover:bg-secondary flex cursor-pointer list-none items-center gap-2 rounded-full px-2 py-1.5">
                <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full text-xs font-semibold">
                  {initials}
                </span>
                <span className="max-w-36 truncate text-sm">{currentUser.fullName}</span>
                <span aria-hidden="true" className="text-muted-foreground text-xs">
                  ▾
                </span>
              </summary>

              <div className="bg-card border-border absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border p-3 shadow-xl">
                <div className="border-border border-b px-3 pb-3">
                  <p className="truncate text-sm font-semibold">{currentUser.fullName}</p>
                  <p className="text-muted-foreground truncate text-xs">{currentUser.email}</p>
                  <p className="text-primary mt-1 text-xs font-medium">{roleLabel}</p>
                </div>

                <div className="py-2">
                  {profileLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeProfile}
                      className="hover:bg-secondary block rounded-lg px-3 py-2 text-sm"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <button type="button" onClick={handleLogout} className={logoutButtonClass}>
                  Log out
                </button>
              </div>
            </details>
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
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon' }),
            'shrink-0 rounded-full xl:hidden',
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
            className="border-border bg-card/95 motion-safe:animate-fade-in mx-auto mt-2 flex max-h-[calc(100dvh-6rem)] w-full max-w-6xl flex-col gap-1 overflow-y-auto rounded-3xl border p-3 shadow-xl backdrop-blur-xl xl:hidden"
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

            {currentUser ? (
              <div data-menu-item className="border-border mt-2 border-t pt-3">
                <div className="flex items-center gap-3 px-3 pb-3">
                  <span className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-full text-sm font-semibold">
                    {initials}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{currentUser.fullName}</p>
                    <p className="text-muted-foreground truncate text-xs">{currentUser.email}</p>
                    <p className="text-primary text-xs font-medium">{roleLabel}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {profileLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="hover:bg-secondary rounded-xl px-3 py-2 text-sm"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className={cn(logoutButtonClass, 'mt-3')}
                >
                  Log out
                </button>
              </div>
            ) : (
              <div data-menu-item className="mt-2 grid grid-cols-2 gap-2">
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
              </div>
            )}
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
