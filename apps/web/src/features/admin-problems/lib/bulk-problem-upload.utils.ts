import { createProblemSchema } from '@pundit/contracts';

import { BULK_UPLOAD_TEXT } from '../components/BulkProblemUpload.constants';
import type { CsvRecord, ProblemRow } from '../components/BulkProblemUpload.interface';
import { parseProblemCsv } from './parse-problem-csv';

function parseCsvValue(value: unknown, field: string): { value: unknown; errors: string[] } {
  if (typeof value !== 'string') {
    return { value, errors: [] };
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return { value: undefined, errors: [] };
  }

  if (['examples', 'testCases', 'tags'].includes(field)) {
    try {
      return { value: JSON.parse(trimmed), errors: [] };
    } catch {
      return {
        value: undefined,
        errors: [BULK_UPLOAD_TEXT.csv.invalidJsonValue(field)],
      };
    }
  }

  if (['timeLimitMs', 'memoryLimitKB'].includes(field)) {
    const parsed = Number(trimmed);

    if (!Number.isFinite(parsed)) {
      return {
        value: undefined,
        errors: [BULK_UPLOAD_TEXT.csv.invalidNumber(field)],
      };
    }

    return { value: parsed, errors: [] };
  }

  return { value: trimmed, errors: [] };
}

function validateProblems(records: CsvRecord[]): ProblemRow[] {
  const rows = records.map((record) => {
    const result = createProblemSchema.safeParse(record.values);
    const errors = [...record.errors];

    if (!result.success) {
      errors.push(
        ...result.error.issues.map((issue) => {
          const field = issue.path.join('.');
          return field ? `${field}: ${issue.message}` : issue.message;
        }),
      );
    }

    return {
      rowNumber: record.rowNumber,
      problem: result.success ? result.data : undefined,
      errors,
    };
  });

  const slugRows = new Map<string, number[]>();

  rows.forEach((row, index) => {
    const slug = row.problem?.slug;

    if (!slug) return;

    const indexes = slugRows.get(slug) ?? [];
    indexes.push(index);
    slugRows.set(slug, indexes);
  });

  slugRows.forEach((indexes, slug) => {
    if (indexes.length < 2) return;

    indexes.forEach((index) => {
      const row = rows[index];

      if (row) {
        row.errors.push(BULK_UPLOAD_TEXT.csv.duplicateSlug(slug));
      }
    });
  });

  return rows;
}

function parseJsonRecords(content: string): CsvRecord[] {
  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error(BULK_UPLOAD_TEXT.invalidJson);
  }

  const problems = Array.isArray(parsed)
    ? parsed
    : typeof parsed === 'object' &&
        parsed !== null &&
        'problems' in parsed &&
        Array.isArray(parsed.problems)
      ? parsed.problems
      : null;

  if (!problems) {
    throw new Error(BULK_UPLOAD_TEXT.invalidJsonStructure);
  }

  return problems.map((problem, index) => ({
    rowNumber: index + 1,
    values:
      typeof problem === 'object' && problem !== null && !Array.isArray(problem)
        ? (problem as Record<string, unknown>)
        : {},
    errors:
      typeof problem === 'object' && problem !== null && !Array.isArray(problem)
        ? []
        : [BULK_UPLOAD_TEXT.invalidJsonRow],
  }));
}

function parseCsvRecords(content: string): CsvRecord[] {
  return parseProblemCsv(content).map((record) => {
    const values: Record<string, unknown> = {};
    const errors = [...record.errors];

    Object.entries(record.values).forEach(([field, rawValue]) => {
      const result = parseCsvValue(rawValue, field);
      values[field] = result.value;
      errors.push(...result.errors);
    });

    return {
      rowNumber: record.rowNumber,
      values,
      errors,
    };
  });
}

export function parseProblemFile(content: string, fileName: string): ProblemRow[] {
  const extension = fileName.split('.').pop()?.toLowerCase();
  let records: CsvRecord[];

  if (extension === 'json') {
    records = parseJsonRecords(content);
  } else if (extension === 'csv') {
    records = parseCsvRecords(content);
  } else {
    throw new Error(BULK_UPLOAD_TEXT.unsupportedFile);
  }

  if (records.length === 0) {
    throw new Error(BULK_UPLOAD_TEXT.noRows);
  }

  return validateProblems(records);
}
