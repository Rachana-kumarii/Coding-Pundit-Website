import type { BulkProblemUploadPreviewProps, ProblemRow } from './BulkProblemUpload.interface';

import { BULK_UPLOAD_TEXT } from './BulkProblemUpload.constants';

export function BulkProblemUploadPreview({ rows }: BulkProblemUploadPreviewProps) {
  const validRows = rows.filter((row) => row.problem && row.errors.length === 0);
  const invalidRows = rows.filter((row) => row.errors.length > 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 text-sm">
        <span className="bg-muted text-foreground rounded-md px-3 py-2">
          {BULK_UPLOAD_TEXT.preview.total}: {rows.length}
        </span>

        <span className="bg-primary/10 text-primary rounded-md px-3 py-2">
          {BULK_UPLOAD_TEXT.preview.valid}: {validRows.length}
        </span>

        <span className="bg-destructive/10 text-destructive rounded-md px-3 py-2">
          {BULK_UPLOAD_TEXT.preview.errors}: {invalidRows.length}
        </span>
      </div>

      {validRows.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-foreground text-sm font-semibold">
            {BULK_UPLOAD_TEXT.preview.validProblems(validRows.length)}
          </h3>

          <div className="border-border max-h-64 overflow-auto rounded-lg border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-muted-foreground sticky top-0">
                <tr>
                  <th className="px-3 py-2">{BULK_UPLOAD_TEXT.preview.title}</th>
                  <th className="px-3 py-2">{BULK_UPLOAD_TEXT.preview.slug}</th>
                  <th className="px-3 py-2">{BULK_UPLOAD_TEXT.preview.difficulty}</th>
                </tr>
              </thead>

              <tbody>
                {validRows.map((row) => (
                  <tr key={row.rowNumber} className="border-border border-t">
                    <td className="text-foreground px-3 py-2">{row.problem?.title}</td>
                    <td className="text-muted-foreground px-3 py-2">{row.problem?.slug}</td>
                    <td className="text-muted-foreground px-3 py-2">{row.problem?.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {invalidRows.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-foreground text-sm font-semibold">
            {BULK_UPLOAD_TEXT.preview.rowsWithErrors(invalidRows.length)}
          </h3>

          <div className="border-border max-h-64 space-y-3 overflow-auto rounded-lg border p-3">
            {invalidRows.map((row: ProblemRow) => (
              <div key={row.rowNumber} className="space-y-1">
                <p className="text-foreground text-sm font-medium">
                  {BULK_UPLOAD_TEXT.preview.row(row.rowNumber, row.problem?.title)}
                </p>

                <ul className="text-destructive list-inside list-disc text-sm">
                  {row.errors.map((error, index) => (
                    <li key={`${row.rowNumber}-${index}`}>{error}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
