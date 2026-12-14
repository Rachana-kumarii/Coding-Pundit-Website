import { randomUUID } from 'node:crypto';

import { prisma } from '@pundit/db';
import { expect, test, type Page } from '@playwright/test';

const testEmails: string[] = [];
const password = 'StrongPassword123';

function createStudentDetails() {
  const id = randomUUID().replaceAll('-', '');
  const classYear = (Number.parseInt(id.slice(0, 4), 16) % 100).toString().padStart(2, '0');
  const rollLetter = String.fromCharCode(65 + (Number.parseInt(id.slice(4, 6), 16) % 26));
  const rollSuffix = (Number.parseInt(id.slice(6, 10), 16) % 1000).toString().padStart(3, '0');

  return {
    rollNumber: `CS${classYear}${rollLetter}${rollSuffix}`,
    branch: 'CS',
    year: '2',
  };
}

async function submitSignup(page: Page, email: string, rollNumber: string): Promise<void> {
  await page.goto('/signup');
  await page.getByLabel('Full name').fill('E2E Member');
  await page.getByLabel('Roll number').fill(rollNumber);
  await page.getByLabel('Year').selectOption('2');
  await page.getByLabel('Branch').selectOption('CS');
  await page.getByLabel('Institute email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Confirm password').fill(password);

  const registrationResponsePromise = page.waitForResponse(
    (response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/v1/auth/register' && response.request().method() === 'POST';
    },
    { timeout: 10_000 },
  );
  await page.getByRole('button', { name: 'Create account' }).click();

  const registrationResponse = await registrationResponsePromise;
  if (registrationResponse.status() !== 201) {
    throw new Error(
      `Signup API returned HTTP ${registrationResponse.status()}: ${await registrationResponse.text()}`,
    );
  }
}

async function expectSignupSuccessNotice(page: Page): Promise<void> {
  await expect(page.getByRole('status')).toContainText('administrator must approve your account');
}

test.afterEach(async () => {
  if (testEmails.length > 0) {
    await prisma.user.deleteMany({ where: { email: { in: testEmails } } });
    testEmails.length = 0;
  }
});

test.afterAll(async () => {
  await prisma.$disconnect();
});

test('registers a pending member and blocks sign-in until approval', async ({ page }) => {
  const email = `auth-e2e-${randomUUID()}@nitap.ac.in`;
  const studentDetails = createStudentDetails();
  testEmails.push(email);

  await submitSignup(page, email, studentDetails.rollNumber);

  await expectSignupSuccessNotice(page);

  const user = await prisma.user.findUnique({ where: { email } });
  expect(user).toMatchObject({
    rollNumber: studentDetails.rollNumber,
    branch: studentDetails.branch,
    year: 2,
    status: 'PENDING',
  });

  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page.locator('p[role="alert"]')).toContainText('awaiting admin approval');
});

test('refreshes an approved session and logs out across the website', async ({ page, context }) => {
  const email = `auth-e2e-${randomUUID()}@nitap.ac.in`;
  const studentDetails = createStudentDetails();
  testEmails.push(email);

  await submitSignup(page, email, studentDetails.rollNumber);
  await expectSignupSuccessNotice(page);
  await prisma.user.update({ where: { email }, data: { status: 'ACTIVE' } });

  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('summary').getByText('E2E Member', { exact: true })).toBeVisible();

  await context.clearCookies({ name: 'pundit_access' });
  await page.reload();
  await expect(page.locator('summary').getByText('E2E Member', { exact: true })).toBeVisible();

  await page.locator('summary').getByText('E2E Member', { exact: true }).click();
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('banner').getByRole('link', { name: 'Log in' })).toBeVisible();

  const refreshStatus = await page.evaluate(async () => {
    const response = await fetch('/api/v1/auth/refresh', { method: 'POST' });
    return response.status;
  });

  expect(refreshStatus).toBe(401);
});
