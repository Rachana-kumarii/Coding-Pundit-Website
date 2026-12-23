import type { CreateProblemInput } from '@pundit/contracts';

export interface CsvRecord {
  rowNumber: number;
  values: Record<string, unknown>;
  errors: string[];
}

export interface ProblemRow {
  rowNumber: number;
  problem?: CreateProblemInput;
  errors: string[];
}

export interface BulkProblemUploadProps {
  onUploaded: (count: number) => void;
  onCancel: () => void;
}

export interface BulkProblemUploadPreviewProps {
  rows: ProblemRow[];
}
