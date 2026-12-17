import { describe, expect, it } from 'vitest';

import { loginSchema, registerSchema } from './auth.schema';

describe('registerSchema', () => {
  const valid = {
    email: 'member@nitap.ac.in',
    password: 'a-reasonably-long-passphrase',
    fullName: 'Test Member',
    rollNumber: 'CS24B029',
    branch: 'CS',
    year: '2',
  };

  it('accepts an institute email with a long enough password', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an email outside the institute domain', () => {
    expect(registerSchema.safeParse({ ...valid, email: 'someone@gmail.com' }).success).toBe(false);
  });

  it('rejects a lookalike domain that merely ends with the institute name', () => {
    expect(registerSchema.safeParse({ ...valid, email: 'attacker@evil-nitap.ac.in' }).success).toBe(
      false,
    );
  });

  it('rejects a password shorter than the policy', () => {
    expect(registerSchema.safeParse({ ...valid, password: 'short' }).success).toBe(false);
  });

  it('normalizes the roll number to uppercase', () => {
    const result = registerSchema.safeParse({ ...valid, rollNumber: 'cs24b029' });

    expect(result.success && result.data.rollNumber).toBe('CS24B029');
  });

  it('rejects a roll number that does not match the selected branch', () => {
    expect(registerSchema.safeParse({ ...valid, branch: 'EC' }).success).toBe(false);
  });

  it('requires student details during registration', () => {
    const withoutStudentDetails = {
      email: valid.email,
      password: valid.password,
      fullName: valid.fullName,
    };

    expect(registerSchema.safeParse(withoutStudentDetails).success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('accepts a password that would fail the registration policy', () => {
    const result = loginSchema.safeParse({ email: 'member@nitap.ac.in', password: 'old' });

    expect(result.success).toBe(true);
  });
});
