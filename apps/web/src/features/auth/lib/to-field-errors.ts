import type { ValidationIssue } from '../interfaces/validation-issue.interface';
import type { FieldErrors } from '../types/field-errors.types';

export function toFieldErrors(issues: ValidationIssue[]): FieldErrors {
  return Object.fromEntries(issues.map((issue) => [String(issue.path[0]), issue.message]));
}
