import type { SearchResultGroup } from '../../interfaces/search.interface';

export interface SearchResultsProps {
  id: string;
  groups: SearchResultGroup[];
  activeId: string | undefined;
  isSearching: boolean;
  onHover: (optionId: string) => void;
  onSelect: () => void;
}
