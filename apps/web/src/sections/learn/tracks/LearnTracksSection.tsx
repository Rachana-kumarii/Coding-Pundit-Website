import { ContentColumn, Reveal } from '@/components';
import { getLearnTracks, getLessonSummaries } from '@/features/learn';

import { ContinueLearning } from './ContinueLearning';
import { LEARN_RESOURCES_TILE, LEARN_TRACK_ICONS } from './LearnTracksSection.constants';
import { LearnTile } from './LearnTile';

export async function LearnTracksSection() {
  const [tracks, lessons] = await Promise.all([getLearnTracks(), getLessonSummaries()]);

  return (
    <ContentColumn className="space-y-5 py-10 sm:py-12">
      <ContinueLearning lessons={lessons} />

      <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tracks.map((track) => {
          const count = lessons.filter((lesson) => lesson.trackId === track.id).length;

          return (
            <LearnTile
              key={track.id}
              title={track.title}
              description={track.tagline}
              href={track.href}
              label={count > 0 ? `${count} lessons` : 'See the roadmap'}
              icon={LEARN_TRACK_ICONS[track.id]}
            />
          );
        })}
        <LearnTile {...LEARN_RESOURCES_TILE} />
      </Reveal>
    </ContentColumn>
  );
}
