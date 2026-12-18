import { BrainCircuit, Code2, FileText, Globe, Lightbulb } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const RESOURCES_TITLE = 'Learning Resources';

export const RESOURCES_DESCRIPTION = 'Free places to learn, sorted by what you want to do.';

export const RESOURCE_ICONS: Record<string, LucideIcon | undefined> = {
  dsa: Code2,
  'web-development': Globe,
  'ai-ml': BrainCircuit,
  documentation: FileText,
  projects: Lightbulb,
};
