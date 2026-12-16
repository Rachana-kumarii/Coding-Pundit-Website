'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  description: string;
  category: string;
  tag: string;
  icon: string;
  color: string;
  comments: number;
  likes: number;
  time: string;
};

const categories = [
  { name: 'All Discussions', icon: '☰' },
  { name: 'DSA & Problem Solving', icon: '</>' },
  { name: 'Web Development', icon: '▣' },
  { name: 'Competitive Programming', icon: '🏆' },
  { name: 'Announcements', icon: '✦' },
  { name: 'Project Showcase', icon: '⊞' },
  { name: 'Guidance & Mentorship', icon: '♙' },
  { name: 'Resources & Notes', icon: '▤' },
  { name: 'General', icon: '☏' },
];

const initialPosts: Post[] = [
  {
    id: 1,
    title: 'LeetCode 75 : Best Approach to Solve Array Problems',
    description:
      "Let's discuss the most optimal approach for solving array-based problems in LeetCode 75.",
    category: 'DSA & Problem Solving',
    tag: 'LeetCode',
    icon: '</>',
    color: 'blue',
    comments: 12,
    likes: 48,
    time: '2h ago',
  },
  {
    id: 2,
    title: 'How to deploy a React App on Vercel?',
    description:
      "Hey everyone! I'm new to deployment. Can anyone share a step-by-step guide for deploying...",
    category: 'Web Development',
    tag: 'React',
    icon: '▣',
    color: 'purple',
    comments: 8,
    likes: 32,
    time: '5h ago',
  },
  {
    id: 3,
    title: 'Project Idea: AI Study Buddy',
    description:
      'Thinking of building an AI-powered study assistant. Need suggestions and tech stack recommendations...',
    category: 'Project Showcase',
    tag: 'AI/ML',
    icon: '♙',
    color: 'green',
    comments: 15,
    likes: 67,
    time: '8h ago',
  },
  {
    id: 4,
    title: 'NIT AP Coding Club Hackathon 2025 - Registrations Open!',
    description:
      'Registrations for our annual hackathon are now open. Hurry up and grab your spot!',
    category: 'Announcements',
    tag: 'Events',
    icon: '🏆',
    color: 'yellow',
    comments: 20,
    likes: 91,
    time: '12h ago',
  },
];

const highlights = [
  {
    title: 'Contests of the Month',
    description: 'Solve • Compete • Win',
    detail: '24 participants • Ends in 5 days',
    icon: '🏆',
    color: 'yellow',
  },
  {
    title: 'Upcoming Events',
    description: 'Hackathons • Workshops • Webinars',
    detail: '3 upcoming events',
    icon: '▣',
    color: 'purple',
  },
  {
    title: 'Top Resources',
    description: 'Curated learning resources.',
    detail: '15 resources',
    icon: '▤',
    color: 'green',
  },
  {
    title: 'Active Members',
    description: 'Join and be a part of our community',
    detail: '1,248 members',
    icon: '♧',
    color: 'blue',
  },
];

const colors: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600 border-blue-200',
  purple: 'bg-violet-50 text-violet-600 border-violet-200',
  green: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  yellow: 'bg-amber-50 text-amber-600 border-amber-200',
};

function ProfileIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="9" r="3" />
      <path d="M6.5 19a6 6 0 0 1 11 0" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </svg>
  );
}

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState('All Discussions');
  const [activeSort, setActiveSort] = useState('Recent');
  const [search, setSearch] = useState('');
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [joined, setJoined] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  const posts = useMemo(() => {
    let result = initialPosts.filter((post) => {
      const matchesCategory =
        activeCategory === 'All Discussions' || post.category === activeCategory;

      const matchesSearch = `${post.title} ${post.description} ${post.category} ${post.tag}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (activeSort === 'Popular') {
      result = [...result].sort((a, b) => b.likes + b.comments - a.likes - a.comments);
    }

    if (activeSort === 'Most Commented') {
      result = [...result].sort((a, b) => b.comments - a.comments);
    }

    if (activeSort === 'Most Liked') {
      result = [...result].sort(
        (a, b) =>
          b.likes + Number(likedPosts.includes(b.id)) - a.likes - Number(likedPosts.includes(a.id)),
      );
    }

    return result;
  }, [activeCategory, activeSort, search, likedPosts]);

  function toggleLike(id: number) {
    setLikedPosts((previous) =>
      previous.includes(id) ? previous.filter((postId) => postId !== id) : [...previous, id],
    );
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  }

  function goToCommunity(category = 'All Discussions') {
    setActiveCategory(category);
    scrollToSection('community');
  }

  function handleNavigation(item: string) {
    setActiveTab(item);

    if (item === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item === 'Discussions') {
      goToCommunity();
    } else if (item === 'Resources') {
      goToCommunity('Resources & Notes');
    } else {
      scrollToSection('highlights');
    }
  }

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#123524]">
      {/* COMMUNITY NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-[#D5E8DA] bg-[#F0F7F1] shadow-sm">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-5 px-6 py-4 lg:px-12">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#075B2D] text-lg font-bold text-white">
              &lt;/&gt;
            </div>

            <div>
              <h2 className="text-base font-bold text-[#075B2D]">NIT AP Coding Club</h2>
              <p className="text-xs text-[#658474]">Community Hub</p>
            </div>
          </Link>

          {/* NAVIGATION */}
          <nav
            aria-label="Community navigation"
            className="flex flex-wrap items-center gap-1 text-sm"
          >
            {['Home', 'Discussions', 'Events', 'Resources', 'Members'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleNavigation(item)}
                className={`rounded-lg px-4 py-2 font-medium transition ${
                  activeTab === item
                    ? 'bg-[#DCEEDF] text-[#075B2D]'
                    : 'text-[#426451] hover:bg-[#E4F1E7]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* SEARCH + PROFILE */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-[#D5E8DA] bg-white px-4 py-2">
              <span className="text-[#075B2D]">⌕</span>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search discussions..."
                aria-label="Search discussions"
                className="w-36 bg-transparent text-xs text-[#123524] outline-none placeholder:text-slate-400 sm:w-48"
              />
            </div>

            {/* NOTIFICATION ICON */}
            <span
              title="Notifications"
              role="img"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#075B2D]"
            >
              <BellIcon />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F2B632]" />
            </span>

            {/* PROFILE ICON */}
            <Link
              href="/login"
              title="Login / My Profile"
              aria-label="Login or My Profile"
              className="flex items-center gap-2 rounded-full border border-[#BBDCC5] bg-white px-4 py-2 text-[#075B2D] transition hover:bg-[#DCEEDF]"
            >
              <ProfileIcon />
              <span className="text-xs font-semibold">My Profile</span>
            </Link>
          </div>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <div className="mx-auto max-w-[1500px] px-5 lg:px-12">
        {/* HERO SECTION */}
        <section className="border-b border-[#DCE8DE] py-10 text-center">
          <p className="mb-3 text-xs font-bold tracking-widest text-[#16804A]">
            ✦ WELCOME TO NIT AP CODING CLUB
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-[#123524] md:text-4xl">
            Learn Together. Solve Together. Build Together.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#658474]">
            Connect with fellow developers, ask doubts, find resources, share projects, and grow
            together.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setJoined(!joined)}
              className="rounded-lg bg-[#075B2D] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#064622]"
            >
              {joined ? '✓ Joined' : '+ Join Community'}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('Members');
                scrollToSection('highlights');
              }}
              className="rounded-lg border border-[#BBDCC5] bg-[#EAF5ED] px-8 py-3 text-sm font-medium text-[#075B2D] hover:bg-[#DCEEDF]"
            >
              Members
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('highlights')}
              className="rounded-lg border border-[#D5E8DA] bg-white px-8 py-3 text-sm font-medium text-[#123524] hover:bg-[#F0F7F1]"
            >
              Groups
            </button>
          </div>
        </section>

        {/* COMMUNITY CATEGORIES */}
        <section id="community" className="scroll-mt-28 py-7">
          <h2 className="text-xl font-bold">Community</h2>

          <p className="mt-1 text-sm text-[#658474]">
            Find discussions, events, and resources from the coding community.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`flex min-h-[52px] flex-1 basis-[215px] items-center justify-center gap-3 rounded-lg border px-5 py-3 text-xs font-medium transition ${
                  activeCategory === category.name
                    ? 'border-[#16804A] bg-[#E1F2E6] text-[#075B2D]'
                    : 'border-[#DCE8DE] bg-white text-[#426451] hover:border-[#16804A] hover:bg-[#F0F7F1]'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2.3fr_1fr]">
          {/* COMMUNITY FEED */}
          <section className="rounded-xl border border-[#DCE8DE] bg-white p-4 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Community Feed</h2>

              <div className="flex flex-wrap gap-2">
                {['Recent', 'Popular', 'Most Liked', 'Most Commented'].map((sort) => (
                  <button
                    key={sort}
                    type="button"
                    onClick={() => setActiveSort(sort)}
                    className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
                      activeSort === sort
                        ? 'border-[#16804A] bg-[#E1F2E6] text-[#075B2D]'
                        : 'border-[#DCE8DE] bg-white text-[#658474] hover:bg-[#F0F7F1]'
                    }`}
                  >
                    {sort}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {posts.length === 0 && (
                <div className="rounded-lg border border-[#DCE8DE] p-10 text-center text-sm text-[#658474]">
                  No discussions found in this category.
                </div>
              )}

              {posts.map((post) => (
                <article
                  key={post.id}
                  className="flex gap-4 rounded-lg border border-[#E2EBE4] bg-white p-4 transition hover:border-[#BBDCC5] hover:shadow-sm"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-xl font-semibold ${colors[post.color]}`}
                  >
                    {post.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-[#123524]">{post.title}</h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#658474]">
                      {post.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded bg-[#EAF5ED] px-2 py-1 text-[11px] text-[#075B2D]">
                          {post.category}
                        </span>

                        <span className="rounded bg-amber-50 px-2 py-1 text-[11px] text-amber-700">
                          {post.tag}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-[#658474]">
                        <span>☏ {post.comments}</span>

                        <button
                          type="button"
                          onClick={() => toggleLike(post.id)}
                          aria-label={`Like ${post.title}`}
                          aria-pressed={likedPosts.includes(post.id)}
                          className={`transition hover:text-rose-500 ${
                            likedPosts.includes(post.id) ? 'text-rose-500' : ''
                          }`}
                        >
                          {likedPosts.includes(post.id) ? '♥' : '♡'}{' '}
                          {post.likes + Number(likedPosts.includes(post.id))}
                        </button>

                        <span>{post.time}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* COMMUNITY HIGHLIGHTS */}
          <aside
            id="highlights"
            className="scroll-mt-28 rounded-xl border border-[#DCE8DE] bg-white p-4 shadow-sm"
          >
            <h2 className="mb-5 text-lg font-bold">Community Highlights</h2>

            <div className="space-y-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-lg border border-[#E2EBE4] bg-white p-4 transition hover:border-[#16804A]"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-2xl ${colors[item.color]}`}
                  >
                    {item.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold">{item.title}</h3>

                    <p className="mt-1 text-xs text-[#658474]">{item.description}</p>

                    <p className="mt-2 text-[11px] text-[#81998A]">{item.detail}</p>
                  </div>

                  <span className="text-xl text-[#658474]">›</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* JOIN COMMUNITY BANNER */}
        <section className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#BBDCC5] bg-[#EAF5ED] px-6 py-5">
          <div className="flex items-center gap-4">
            <span className="text-3xl text-[#075B2D]">✦</span>

            <div>
              <h3 className="text-sm font-bold">Be a part of our growing community</h3>

              <p className="mt-1 text-xs text-[#658474]">
                Connect, collaborate and create amazing things with NIT AP Coding Club.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setJoined(!joined)}
            className="rounded-lg bg-[#075B2D] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#064622]"
          >
            {joined ? '✓ Joined Community' : '+ Join Community'}
          </button>
        </section>

        {/* FOOTER */}
        <footer className="mt-5 grid grid-cols-2 gap-6 border-t border-[#DCE8DE] py-7 text-xs text-[#658474] md:grid-cols-4">
          <div>
            <h4 className="font-semibold text-[#075B2D]">Discord</h4>
            <p className="mt-1">Join our server</p>
          </div>

          <div>
            <h4 className="font-semibold text-[#075B2D]">Github</h4>
            <p className="mt-1">View our repositories</p>
          </div>

          <div>
            <h4 className="font-semibold text-[#075B2D]">Email</h4>
            <p className="mt-1">codingclub@nitap.ac.in</p>
          </div>

          <div>
            <h4 className="font-semibold text-[#075B2D]">Club</h4>
            <p className="mt-1">About | Team | Contact</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
