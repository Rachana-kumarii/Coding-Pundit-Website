import { Suspense } from 'react';

import { Preloader } from '@/components';
import { ClubHighlightsSection } from '@/sections/home/club-highlights';
import { DailyChallengeSection } from '@/sections/home/daily-challenge';
import { EventsGallerySection } from '@/sections/home/events-gallery';
import { ExploreClubSection } from '@/sections/home/explore-club';
import { HeroSection } from '@/sections/home/hero';
import { LatestNewsSection, LatestNewsSkeleton } from '@/sections/home/latest-news';
import { PastEventsSection } from '@/sections/home/past-events';
import { StreakSection } from '@/sections/home/streak';
import { HomeStatsSection } from '@/sections/home/stats';
import { UpcomingEventsSection } from '@/sections/home/upcoming-events';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <HomeStatsSection />
      <DailyChallengeSection />
      <Suspense fallback={<LatestNewsSkeleton />}>
        <LatestNewsSection />
      </Suspense>
      <StreakSection />
      <ExploreClubSection />
      <UpcomingEventsSection />
      <ClubHighlightsSection />
      <EventsGallerySection />
      <PastEventsSection />
    </>
  );
}
