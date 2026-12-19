import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CircleHelp,
  FolderKanban,
  GitBranch,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Users,
  UserRound,
} from 'lucide-react';

import { siteConfig } from '@/config/site.config';

const communityTiles = [
  {
    title: 'Discussions',
    description: 'Share ideas, exchange knowledge and connect with fellow developers.',
    icon: MessageSquare,
    href: '/community/discussions',
    available: true,
  },
  {
    title: 'Doubt Corner',
    description: 'Get help with programming concepts, errors and tricky problems.',
    icon: CircleHelp,
    href: '/community/discussions',
    available: true,
  },
  {
    title: 'Announcements',
    description: 'Stay updated with important community news and club updates.',
    icon: Megaphone,
    href: '/news',
    available: true,
  },
  {
    title: 'Find a Team',
    description: 'Meet developers and find teammates for your next big idea.',
    icon: Users,
    available: false,
  },
  {
    title: 'Projects',
    description: 'Discover projects, share what you build and get inspired.',
    icon: FolderKanban,
    available: false,
  },
  {
    title: 'Members',
    description: 'Meet the people building and growing the Coding Pundit community.',
    icon: UserRound,
    href: '/core-team',
    available: true,
  },
  {
    title: 'Events',
    description: 'Explore workshops, coding contests, talks and club activities.',
    icon: CalendarDays,
    href: '/events',
    available: true,
  },
];

export function CommunityLandingSection() {
  return (
    <main>
      <section className="border-border relative overflow-hidden border-b">
        <div className="bg-primary/10 pointer-events-none absolute -right-32 -top-32 size-96 rounded-full blur-3xl" />
        <div className="bg-primary/5 pointer-events-none absolute -bottom-40 -left-32 size-96 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="border-primary/20 bg-primary/5 text-primary mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
              <MessageCircle className="size-4" />
              Coding Pundit Community
            </span>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Learn together.
              <span className="text-primary"> Build together.</span>
            </h1>

            <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-base leading-7 sm:text-lg">
              A place for curious minds, passionate developers and creative builders. Ask questions,
              share knowledge and grow with the Coding Pundit community.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/community/discussions"
                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
              >
                Explore discussions
                <ArrowRight className="size-4" />
              </Link>

              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-background hover:bg-muted inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-semibold transition-colors"
              >
                <GitBranch className="size-4" />
                GitHub
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <p className="text-primary mb-3 text-sm font-semibold uppercase tracking-wider">
              Explore the community
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your place here.</h2>
            <p className="text-muted-foreground mt-4 leading-7">
              Whether you want to ask a question, find collaborators or join an event, there is
              something for everyone.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communityTiles.map((tile) => {
              const Icon = tile.icon;

              const content = (
                <>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl">
                      <Icon className="size-6" />
                    </div>

                    {tile.available ? (
                      <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    ) : (
                      <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-xs font-medium">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold">{tile.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">{tile.description}</p>
                </>
              );

              return tile.available && tile.href ? (
                <Link
                  key={tile.title}
                  href={tile.href}
                  className="border-border bg-card hover:border-primary/40 group rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={tile.title}
                  className="border-border bg-card rounded-2xl border p-6 opacity-80"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-border bg-muted/40 border-t py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">Let&apos;s grow together.</h2>
            <p className="text-muted-foreground mt-3 leading-7">
              Connect with Coding Pundit and be part of a community that learns, creates and
              supports each other.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-background hover:bg-muted inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors"
              >
                <GitBranch className="size-4" />
                GitHub
              </a>

              <span
                title="Official Discord invite link is pending team confirmation"
                className="border-border bg-background text-muted-foreground inline-flex cursor-not-allowed items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium opacity-60"
              >
                <MessageCircle className="size-4" />
                Discord
              </span>

              <span
                title="Official WhatsApp link is pending team confirmation"
                className="border-border bg-background text-muted-foreground inline-flex cursor-not-allowed items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium opacity-60"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
