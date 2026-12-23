import { createProblemSchema, type CreateProblemInput } from '@pundit/contracts';

export interface ProblemRow {
  rowNumber: number;
  problem?: CreateProblemInput;
  errors: string[];
}

interface CsvRecord {
  rowNumber: number;
  values: Record<string, unknown>;
  errors: string[];
}

interface ParsedCsv {
  headers: string[];
  records: CsvRecord[];
}

function parseCsv(content: string): ParsedCsv {
  const rawRows: Array<{ line: number; values: string[] }> = [];

  let values: string[] = [];
  let value = '';
  let inQuotes = false;
  let lineNumber = 1;
  let rowStartLine = 1;

  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];
    const nextCharacter = content[index + 1];

    if (character === '"') {
      if (inQuotes && nextCharacter === '"') {
        value += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (character === ',' && !inQuotes) {
      values.push(value);
      value = '';
      continue;
    }

    if (character === '\r' || character === '\n') {
      if (character === '\r' && nextCharacter === '\n') {
        index += 1;
      }

      if (inQuotes) {
        value += '\n';
        lineNumber += 1;
        continue;
      }

      values.push(value);

      if (values.some((item) => item.trim() !== '')) {
        rawRows.push({ line: rowStartLine, values });
      }

      values = [];
      value = '';
      lineNumber += 1;
      rowStartLine = lineNumber;
      continue;
    }

    value += character;
  }

  if (inQuotes) {
    throw new Error('CSV contains an unclosed quoted value.');
  }

  values.push(value);

  if (values.some((item) => item.trim() !== '')) {
    rawRows.push({ line: rowStartLine, values });
  }

  if (rawRows.length < 2) {
    throw new Error('CSV must contain a header and at least one problem row.');
  }

  const headerRow = rawRows[0];

  if (!headerRow) {
    throw new Error('CSV header row is missing.');
  }

  const headers = headerRow.values.map((header) => header.trim());

  if (headers.some((header) => !header)) {
    throw new Error('CSV contains an empty column header.');
  }

  if (new Set(headers).size !== headers.length) {
    throw new Error('CSV contains duplicate column headers.');
  }

  const records = rawRows.slice(1).map((row) => {
    const errors: string[] = [];

    if (row.values.length > headers.length) {
      errors.push('Row contains more values than the CSV header.');
    }

    const values = Object.fromEntries(
      headers.map((header, index) => [header, row.values[index] ?? '']),
    );

    return {
      rowNumber: row.line,
      values,
      errors,
    };
  });

  return { headers, records };
}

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
        errors: [`${field}: Invalid JSON value.`],
      };
    }
  }

  if (['timeLimitMs', 'memoryLimitKB'].includes(field)) {
    const parsed = Number(trimmed);

    if (!Number.isFinite(parsed)) {
      return {
        value: undefined,
        errors: [`${field}: Must be a valid number.`],
      };
    }

    return { value: parsed, errors: [] };
  }

  return { value: trimmed, errors: [] };
}

function validateProblems(
  records: Array<{
    rowNumber: number;
    values: Record<string, unknown>;
    errors: string[];
  }>,
): ProblemRow[] {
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

    if (!slug) {
      return;
    }

    const indexes = slugRows.get(slug) ?? [];
    indexes.push(index);
    slugRows.set(slug, indexes);
  });

  slugRows.forEach((indexes) => {
    if (indexes.length < 2) {
      return;
    }

    indexes.forEach((index) => {
      const row = rows[index];

      if (!row) {
        return;
      }

      row.errors.push(`Duplicate slug "${row.problem?.slug}" in this file.`);
    });
  });

  return rows;
}

export function parseProblemFile(content: string, fileName: string): ProblemRow[] {
  const extension = fileName.split('.').pop()?.toLowerCase();
  let records: CsvRecord[];

  if (extension === 'json') {
    let parsed: unknown;

    try {
      parsed = JSON.parse(content);
    } catch {
      throw new Error('The selected file contains invalid JSON.');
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
      throw new Error('JSON must contain an array of problems or a "problems" array.');
    }

    records = problems.map((problem, index) => ({
      rowNumber: index + 1,
      values:
        typeof problem === 'object' && problem !== null && !Array.isArray(problem)
          ? (problem as Record<string, unknown>)
          : {},
      errors:
        typeof problem === 'object' && problem !== null && !Array.isArray(problem)
          ? []
          : ['Each JSON row must be a problem object.'],
    }));
  } else if (extension === 'csv') {
    const parsed = parseCsv(content);

    records = parsed.records.map((record) => {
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
  } else {
    throw new Error('Please select a CSV or JSON file.');
  }

  if (records.length === 0) {
    throw new Error('The selected file contains no problem rows.');
  }

  return validateProblems(records);
}
