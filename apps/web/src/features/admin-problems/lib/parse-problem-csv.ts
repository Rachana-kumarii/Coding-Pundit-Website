import { BULK_UPLOAD_TEXT } from '../components/BulkProblemUpload.constants';
import type { CsvRecord } from '../components/BulkProblemUpload.interface';

export function parseProblemCsv(content: string): CsvRecord[] {
  const rawRows: Array<{ line: number; values: string[] }> = [];

  let values: string[] = [];
  let value = '';
  let inQuotes = false;
  let lineNumber = 1;
  let rowStartLine = 1;

  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];
    const nextCharacter = content[index + 1];

    if (character === undefined) continue;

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
      if (character === '\r' && nextCharacter === '\n') index += 1;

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
    throw new Error(BULK_UPLOAD_TEXT.csv.unclosedQuote);
  }

  values.push(value);

  if (values.some((item) => item.trim() !== '')) {
    rawRows.push({ line: rowStartLine, values });
  }

  if (rawRows.length < 2) {
    throw new Error(BULK_UPLOAD_TEXT.csv.missingHeaderAndRows);
  }

  const headerRow = rawRows[0];

  if (!headerRow) {
    throw new Error(BULK_UPLOAD_TEXT.csv.missingHeader);
  }

  const headers = headerRow.values.map((header) => header.trim());

  if (headers.some((header) => !header)) {
    throw new Error(BULK_UPLOAD_TEXT.csv.emptyHeader);
  }

  if (new Set(headers).size !== headers.length) {
    throw new Error(BULK_UPLOAD_TEXT.csv.duplicateHeaders);
  }

  return rawRows.slice(1).map((row) => {
    const errors: string[] = [];

    if (row.values.length > headers.length) {
      errors.push(BULK_UPLOAD_TEXT.csv.tooManyValues);
    }

    const recordValues = Object.fromEntries(
      headers.map((header, index) => [header, row.values[index] ?? '']),
    );

    return {
      rowNumber: row.line,
      values: recordValues,
      errors,
    };
  });
}
