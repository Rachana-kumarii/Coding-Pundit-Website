import type { Metadata } from 'next';

import {
  RESOURCES_DESCRIPTION,
  RESOURCES_TITLE,
  ResourcesSection,
} from '@/sections/learn/resources';

export const metadata: Metadata = {
  title: RESOURCES_TITLE,
  description: RESOURCES_DESCRIPTION,
};

export default function ResourcesPage() {
  return <ResourcesSection />;
}
