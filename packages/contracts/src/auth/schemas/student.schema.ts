import { z } from 'zod';

import {
  BRANCH_CODES,
  MAX_FULL_NAME_LENGTH,
  MIN_FULL_NAME_LENGTH,
  ROLL_NUMBER_EXAMPLE,
  ROLL_NUMBER_PATTERN,
  STUDY_YEARS,
} from '../constants/auth.constants';

export const fullNameSchema = z
  .string()
  .trim()
  .min(MIN_FULL_NAME_LENGTH, 'Enter your full name')
  .max(MAX_FULL_NAME_LENGTH);

export const branchCodeSchema = z.enum(BRANCH_CODES, 'Select your branch');

export const studyYearSchema = z.enum(STUDY_YEARS, 'Select your year');

export const rollNumberSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(ROLL_NUMBER_PATTERN, `Use your institute roll number, e.g. ${ROLL_NUMBER_EXAMPLE}`);

export const studentDetailsFieldsSchema = z.object({
  rollNumber: rollNumberSchema,
  branch: branchCodeSchema,
  year: studyYearSchema,
});

export const studentDetailsSchema = studentDetailsFieldsSchema.refine(
  (details) => details.rollNumber.startsWith(details.branch),
  {
    path: ['rollNumber'],
    message: 'This roll number belongs to a different branch',
  },
);
