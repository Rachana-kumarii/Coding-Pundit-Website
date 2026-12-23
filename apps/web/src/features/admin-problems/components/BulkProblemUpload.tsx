'use client';

import { useState } from 'react';
import {
  MAX_BULK_PROBLEMS,
  MAX_BULK_UPLOAD_SIZE_BYTES,
  type CreateProblemInput,
} from '@pundit/contracts';
import { Button } from '@pundit/ui';

import { bulkCreateProblems, describeApiError } from '@/features/problems';

import { BulkProblemUploadPreview } from './BulkProblemUploadPreview';
import { parseProblemFile, type ProblemRow } from './bulk-problem-upload.utils';

interface BulkProblemUploadProps {
  onUploaded: (count: number) => void;
  onCancel: () => void;
}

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

    if (!file) {
      return;
    }

    setLoading(true);
    setFileName(file.name);

    try {
      if (file.size > MAX_BULK_UPLOAD_SIZE_BYTES) {
        throw new Error('File size must not exceed 5 MB.');
      }

      const content = await file.text();
      const parsedRows = parseProblemFile(content, file.name);

      if (parsedRows.length > MAX_BULK_PROBLEMS) {
        throw new Error(`Maximum ${MAX_BULK_PROBLEMS} problems can be uploaded at once.`);
      }

      setRows(parsedRows);
    } catch (err) {
      setFileName('');
      setError(
        err instanceof Error ? err.message : 'Unable to read this file. Please check its format.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    const problems = validRows
      .map((row) => row.problem)
      .filter((problem): problem is CreateProblemInput => Boolean(problem));

    if (problems.length === 0) {
      return;
    }

    setUploading(true);
    setError('');

    try {
      const created = await bulkCreateProblems(problems);
      onUploaded(created.length);
    } catch (err) {
      setError(describeApiError(err, 'Upload failed. Please check the problems and try again.'));
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="border-border space-y-6 rounded-xl border p-6">
      <div>
        <h2 className="text-foreground text-xl font-semibold">Bulk Upload Problems</h2>

        <p className="text-muted-foreground mt-1 text-sm">
          Upload multiple coding problems using a CSV or JSON file. Maximum {MAX_BULK_PROBLEMS}{' '}
          problems per upload.
        </p>
      </div>

      <div className="border-border rounded-lg border border-dashed p-6 text-center">
        <label className="block cursor-pointer">
          <span className="text-foreground font-medium">Choose a CSV or JSON file</span>

          <span className="text-muted-foreground mt-1 block text-sm">Maximum file size: 5 MB</span>

          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            className="text-foreground mt-4 block w-full text-sm"
            disabled={loading || uploading}
            onChange={(event) => handleFileChange(event.target.files?.[0])}
          />
        </label>

        {fileName && <p className="text-foreground mt-3 text-sm font-medium">{fileName}</p>}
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
              {uploading ? 'Uploading...' : `Upload ${validRows.length} Valid Problems`}
            </Button>

            <Button variant="outline" size="md" onClick={onCancel} disabled={uploading}>
              Cancel
            </Button>
          </div>

          <p className="text-muted-foreground text-xs">
            Only valid problems will be uploaded. Invalid rows will be skipped.
          </p>
        </>
      )}

      {rows.length === 0 && !loading && (
        <Button variant="outline" size="md" onClick={onCancel}>
          Cancel
        </Button>
      )}
    </section>
  );
}
