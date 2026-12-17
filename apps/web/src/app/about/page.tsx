import type { Metadata } from 'next';

import { CoreTeamSection } from '@/sections/about/core-team';
import { AboutHeroSection } from '@/sections/about/hero';
import { JoinSection } from '@/sections/about/join';
import { ClubJourneySection } from '@/sections/about/journey';
import { MissionVisionSection } from '@/sections/about/mission-vision';
import { ClubStorySection } from '@/sections/about/story';
import { TestimonialsSection } from '@/sections/about/testimonials';

export const metadata: Metadata = {
  title: 'About',
  description: 'The story, mission and people behind Coding Pundit, NIT Arunachal Pradesh.',
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <MissionVisionSection />
      <ClubStorySection />
      <ClubJourneySection />
      <CoreTeamSection />
      <TestimonialsSection />
      <JoinSection />
    </>
  );
}
