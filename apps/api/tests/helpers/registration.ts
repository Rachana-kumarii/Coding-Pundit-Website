import { randomUUID } from 'node:crypto';

export function createTestStudentDetails() {
  const id = randomUUID().replaceAll('-', '');
  const classYear = (Number.parseInt(id.slice(0, 4), 16) % 100).toString().padStart(2, '0');
  const rollLetter = String.fromCharCode(65 + (Number.parseInt(id.slice(4, 6), 16) % 26));
  const rollSuffix = (Number.parseInt(id.slice(6, 10), 16) % 1000).toString().padStart(3, '0');

  return {
    rollNumber: `CS${classYear}${rollLetter}${rollSuffix}`,
    branch: 'CS' as const,
    year: '2' as const,
  };
}
