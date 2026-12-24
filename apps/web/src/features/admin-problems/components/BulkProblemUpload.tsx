'use client';

import { useState } from 'react';
import {
  BYTES_PER_MEGABYTE,
  MAX_BULK_PROBLEMS,
  MAX_BULK_REQUEST_SIZE_BYTES,
  MAX_BULK_UPLOAD_SIZE_BYTES,
  type CreateProblemInput,
} from '@pundit/contracts';
import { Button } from '@pundit/ui';

import { bulkCreateProblems, describeApiError } from '@/features/problems';

import { BULK_UPLOAD_SAMPLE_CSV, BULK_UPLOAD_TEXT } from './BulkProblemUpload.constants';
import type { BulkProblemUploadProps, ProblemRow } from './BulkProblemUpload.interface';
import { BulkProblemUploadPreview } from './BulkProblemUploadPreview';
import { parseProblemFile } from '../lib/bulk-problem-upload.utils';

const MAX_FILE_SIZE_MB = MAX_BULK_UPLOAD_SIZE_BYTES / BYTES_PER_MEGABYTE;

export function BulkProblemUpload({ onUploaded, onCancel }: BulkProblemUploadProps) {
  const [rows, setRows] = useState<ProblemRow[]>([]);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const validRows = rows.filter((row) => row.problem && row.errors.length === 0);

  async function handleFileChange(file?: File) {
    setRows([]);
    setError('');
    setFileName('');

    if (!file) return;

    setLoading(true);
    setFileName(file.name);

    try {
      if (file.size > MAX_BULK_UPLOAD_SIZE_BYTES) {
        throw new Error(BULK_UPLOAD_TEXT.fileSizeError(MAX_FILE_SIZE_MB));
      }

      const content = await file.text();
      const parsedRows = parseProblemFile(content, file.name);

      if (parsedRows.length > MAX_BULK_PROBLEMS) {
        throw new Error(BULK_UPLOAD_TEXT.maxProblemsError(MAX_BULK_PROBLEMS));
      }

      setRows(parsedRows);
    } catch (err) {
      setFileName('');
      setError(err instanceof Error ? err.message : BULK_UPLOAD_TEXT.invalidFile);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    const problems = validRows
      .map((row) => row.problem)
      .filter((problem): problem is CreateProblemInput => Boolean(problem));

    if (problems.length === 0) return;

    if (new Blob([JSON.stringify(problems)]).size > MAX_BULK_REQUEST_SIZE_BYTES) {
      setError(BULK_UPLOAD_TEXT.requestTooLarge);
      return;
    }

    setUploading(true);
    setError('');

    try {
      const created = await bulkCreateProblems(problems);
      onUploaded(BULK_UPLOAD_TEXT.uploaded(created.length));
    } catch (err) {
      setError(describeApiError(err, BULK_UPLOAD_TEXT.uploadFailed));
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="border-border space-y-6 rounded-xl border p-6">
      <div>
        <h2 className="text-foreground text-xl font-semibold">{BULK_UPLOAD_TEXT.title}</h2>

        <p className="text-muted-foreground mt-1 text-sm">
          {BULK_UPLOAD_TEXT.description(MAX_BULK_PROBLEMS)}
        </p>
      </div>

      <div className="border-border rounded-lg border border-dashed p-6 text-center">
        <label className="block cursor-pointer">
          <span className="text-foreground font-medium">{BULK_UPLOAD_TEXT.chooseFile}</span>

          <span className="text-muted-foreground mt-1 block text-sm">
            {BULK_UPLOAD_TEXT.maxFileSize(MAX_FILE_SIZE_MB)}
          </span>

          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            className="text-foreground mt-4 block w-full text-sm"
            disabled={loading || uploading}
            onChange={(event) => handleFileChange(event.target.files?.[0])}
          />
        </label>

        <a
          href={`data:text/csv;charset=utf-8,${encodeURIComponent(BULK_UPLOAD_SAMPLE_CSV)}`}
          download="sample-problems.csv"
          className="text-primary mt-4 inline-block text-sm font-medium underline underline-offset-4 hover:opacity-80"
        >
          {BULK_UPLOAD_TEXT.downloadSampleCsv}
        </a>

        {fileName && <p className="text-foreground mt-3 text-sm font-medium">{fileName}</p>}
      </div>

      {loading && <p className="text-muted-foreground text-sm">{BULK_UPLOAD_TEXT.reading}</p>}

      {error && (
        <div
          role="alert"
          className="border-destructive/30 bg-destructive/5 text-destructive rounded-lg border p-4 text-sm"
        >
          {error}
        </div>
      )}

      {rows.length > 0 && (
        <>
          <BulkProblemUploadPreview rows={rows} />

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={handleUpload}
              disabled={validRows.length === 0 || uploading || loading}
            >
              {uploading
                ? BULK_UPLOAD_TEXT.uploading
                : BULK_UPLOAD_TEXT.uploadButton(validRows.length)}
            </Button>

            <Button variant="outline" size="md" onClick={onCancel} disabled={uploading}>
              {BULK_UPLOAD_TEXT.cancel}
            </Button>
          </div>

          <p className="text-muted-foreground text-xs">{BULK_UPLOAD_TEXT.uploadNote}</p>
        </>
      )}

      {rows.length === 0 && !loading && (
        <Button variant="outline" size="md" onClick={onCancel}>
          {BULK_UPLOAD_TEXT.cancel}
        </Button>
      )}
    </section>
  );
}
