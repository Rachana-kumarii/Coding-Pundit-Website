'use client';

import { useState } from 'react';
import { createProblemSchema, type CreateProblemInput } from '@pundit/contracts';

import { bulkCreateProblems } from '@/features/problems';

interface ProblemRow {
  rowNumber: number;
  problem?: CreateProblemInput;
  errors: string[];
}

interface BulkProblemUploadProps {
  onUploaded: () => void;
  onCancel: () => void;
}

function parseCsv(content: string): Record<string, unknown>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let insideQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];

    if (char === '"') {
      if (insideQuotes && content[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === ',' && !insideQuotes) {
      row.push(cell);
      cell = '';
    } else if ((char === '\n' || char === '\r') && !insideQuotes) {
      if (char === '\r' && content[i + 1] === '\n') i++;

      row.push(cell);

      if (row.some((value) => value.trim() !== '')) {
        rows.push(row);
      }

      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  if (insideQuotes) {
    throw new Error('CSV file contains an unclosed quotation mark.');
  }

  row.push(cell);

  if (row.some((value) => value.trim() !== '')) {
    rows.push(row);
  }

  const headerRow = rows[0];

  if (!headerRow || rows.length < 2) {
    throw new Error('CSV must contain a header row and at least one problem.');
  }

  const headers = headerRow.map((header) => header.trim());

  if (headers.some((header) => !header)) {
    throw new Error('CSV contains an empty column name.');
  }

  if (new Set(headers).size !== headers.length) {
    throw new Error('CSV contains duplicate column names.');
  }

  return rows
    .slice(1)
    .map((values) =>
      Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])),
    );
}

function parseCsvValue(value: unknown, field: string): unknown {
  if (typeof value !== 'string') return value;

  const trimmed = value.trim();

  if (!trimmed) return undefined;

  if (['examples', 'testCases', 'tags'].includes(field)) {
    try {
      return JSON.parse(trimmed);
    } catch {
      throw new Error(`${field} must contain valid JSON.`);
    }
  }

  if (['timeLimitMs', 'memoryLimitKB'].includes(field)) {
    const number = Number(trimmed);

    if (!Number.isFinite(number)) {
      throw new Error(`${field} must be a valid number.`);
    }

    return number;
  }

  return trimmed;
}

function validateProblems(rawProblems: unknown[]): ProblemRow[] {
  const parsedRows = rawProblems.map((raw, index) => {
    const rowNumber = index + 1;
    const errors: string[] = [];

    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return {
        rowNumber,
        errors: ['Problem must be a JSON object.'],
      };
    }

    const result = createProblemSchema.safeParse(raw);

    if (!result.success) {
      errors.push(
        ...result.error.issues.map((issue) => {
          const field = issue.path.join('.') || 'problem';
          return `${field}: ${issue.message}`;
        }),
      );

      return { rowNumber, errors };
    }

    return {
      rowNumber,
      problem: result.data,
      errors,
    };
  });

  const slugIndexes = new Map<string, number[]>();

  parsedRows.forEach((row, index) => {
    if (!row.problem) return;

    const slug = row.problem.slug;
    const indexes = slugIndexes.get(slug) ?? [];

    indexes.push(index);
    slugIndexes.set(slug, indexes);
  });

  slugIndexes.forEach((indexes) => {
    if (indexes.length < 2) return;

    indexes.forEach((index) => {
      const duplicateRow = parsedRows[index];

      if (!duplicateRow) return;

      duplicateRow.errors.push(`Duplicate slug "${duplicateRow.problem?.slug}" in uploaded file.`);
    });
  });

  return parsedRows;
}

export function BulkProblemUpload({ onUploaded, onCancel }: BulkProblemUploadProps) {
  const [rows, setRows] = useState<ProblemRow[]>([]);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState('');

  const validRows = rows.filter((row) => row.problem && row.errors.length === 0);
  const invalidRows = rows.filter((row) => row.errors.length > 0);

  async function handleFileChange(file?: File) {
    setRows([]);
    setError('');
    setSuccess('');
    setFileName('');

    if (!file) return;

    setLoading(true);
    setFileName(file.name);

    try {
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File size must be less than 5 MB.');
      }

      const content = await file.text();
      let rawProblems: unknown[];

      if (file.name.toLowerCase().endsWith('.json')) {
        const parsed: unknown = JSON.parse(content);

        if (Array.isArray(parsed)) {
          rawProblems = parsed;
        } else if (
          parsed &&
          typeof parsed === 'object' &&
          'problems' in parsed &&
          Array.isArray(parsed.problems)
        ) {
          rawProblems = parsed.problems;
        } else {
          throw new Error(
            'JSON must contain an array of problems or an object with a problems array.',
          );
        }
      } else if (file.name.toLowerCase().endsWith('.csv')) {
        const csvRows = parseCsv(content);

        rawProblems = csvRows.map((problem) => {
          const converted: Record<string, unknown> = {};

          Object.entries(problem).forEach(([key, value]) => {
            const parsedValue = parseCsvValue(value, key);

            if (parsedValue !== undefined) {
              converted[key] = parsedValue;
            }
          });

          return converted;
        });
      } else {
        throw new Error('Only CSV and JSON files are supported.');
      }

      if (rawProblems.length === 0) {
        throw new Error('The uploaded file contains no problems.');
      }

      if (rawProblems.length > 100) {
        throw new Error('Maximum 100 problems can be uploaded at once.');
      }

      setRows(validateProblems(rawProblems));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read this file.');
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    const problems = validRows
      .map((row) => row.problem)
      .filter((problem): problem is CreateProblemInput => Boolean(problem));

    if (problems.length === 0) return;

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const created = await bulkCreateProblems(problems);

      setSuccess(`${created.length} problems uploaded successfully.`);
      setRows([]);
      setFileName('');
      onUploaded();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="space-y-6 rounded-xl border p-6">
      <div>
        <h2 className="text-xl font-semibold">Bulk Upload Problems</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Upload multiple coding problems using a CSV or JSON file. Maximum 100 problems per upload.
        </p>
      </div>

      <div className="rounded-lg border border-dashed p-6 text-center">
        <label className="block cursor-pointer">
          <span className="font-medium">Choose a CSV or JSON file</span>
          <span className="text-muted-foreground mt-1 block text-sm">Maximum file size: 5 MB</span>
          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            className="mt-4 block w-full text-sm"
            disabled={loading || uploading}
            onChange={(event) => handleFileChange(event.target.files?.[0])}
          />
        </label>

        {fileName && <p className="mt-3 text-sm font-medium">{fileName}</p>}
      </div>

      {loading && (
        <p className="text-muted-foreground text-sm">Reading and validating problems...</p>
      )}

      {error && (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-4 text-sm"
        >
          {error}
        </div>
      )}

      {success && (
        <p role="status" className="text-sm text-green-600">
          {success}
        </p>
      )}

      {rows.length > 0 && (
        <>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="bg-muted rounded-lg px-3 py-2">Total: {rows.length}</span>
            <span className="rounded-lg bg-green-500/10 px-3 py-2 text-green-700">
              Valid: {validRows.length}
            </span>
            <span className="bg-destructive/10 text-destructive rounded-lg px-3 py-2">
              Errors: {invalidRows.length}
            </span>
          </div>

          {validRows.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold">Valid Problems Preview</h3>

              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="p-3">Title</th>
                      <th className="p-3">Slug</th>
                      <th className="p-3">Difficulty</th>
                      <th className="p-3">Test Cases</th>
                    </tr>
                  </thead>
                  <tbody>
                    {validRows.map((row) => (
                      <tr key={row.rowNumber} className="border-t">
                        <td className="p-3 font-medium">{row.problem?.title}</td>
                        <td className="p-3">{row.problem?.slug}</td>
                        <td className="p-3">{row.problem?.difficulty}</td>
                        <td className="p-3">{row.problem?.testCases.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {invalidRows.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-destructive font-semibold">Problems with Errors</h3>

              <div className="space-y-3">
                {invalidRows.map((row) => (
                  <div
                    key={row.rowNumber}
                    className="border-destructive/30 bg-destructive/5 rounded-lg border p-4"
                  >
                    <p className="text-sm font-medium">
                      Row {row.rowNumber}
                      {row.problem?.title ? ` — ${row.problem.title}` : ''}
                    </p>

                    <ul className="text-destructive mt-2 list-disc space-y-1 pl-5 text-sm">
                      {row.errors.map((message, index) => (
                        <li key={index}>{message}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleUpload}
              disabled={validRows.length === 0 || uploading || loading}
              className="bg-primary text-primary-foreground rounded-lg px-5 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : `Upload ${validRows.length} Valid Problems`}
            </button>

            <button
              type="button"
              onClick={onCancel}
              disabled={uploading}
              className="rounded-lg border px-5 py-2.5 text-sm font-medium disabled:opacity-50"
            >
              Cancel
            </button>
          </div>

          <p className="text-muted-foreground text-xs">
            Only valid problems will be uploaded. Invalid rows will be skipped.
          </p>
        </>
      )}

      {rows.length === 0 && !loading && (
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border px-5 py-2 text-sm font-medium"
        >
          Cancel
        </button>
      )}
    </section>
  );
}
