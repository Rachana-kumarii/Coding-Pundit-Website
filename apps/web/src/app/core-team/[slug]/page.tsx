import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getCoreTeamMemberBySlug, getCoreTeamMembers } from '@/features/core-team';
import { CoreTeamProfileSection } from '@/sections/core-team/profile';

export async function generateStaticParams() {
  const members = await getCoreTeamMembers();
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/core-team/[slug]'>): Promise<Metadata> {
  const member = await getCoreTeamMemberBySlug((await params).slug);
  return { title: member?.name };
}

export default async function CoreTeamProfilePage({ params }: PageProps<'/core-team/[slug]'>) {
  const member = await getCoreTeamMemberBySlug((await params).slug);

  if (!member) notFound();

  return <CoreTeamProfileSection member={member} />;
}
