const isProduction = process.env.NODE_ENV === 'production';

function withDevDefault(name: string, value: string | undefined, devDefault: string): string {
  if (value) return value;

  if (isProduction) {
    throw new Error(`Missing environment variable ${name}. It is required in production.`);
  }

  return devDefault;
}

export const env = {
  get apiBaseUrl(): string {
    return withDevDefault('API_BASE_URL', process.env.API_BASE_URL, 'http://localhost:4000');
  },
  get siteUrl(): string {
    return withDevDefault(
      'NEXT_PUBLIC_SITE_URL',
      process.env.NEXT_PUBLIC_SITE_URL,
      'http://localhost:3000',
    );
  },
  get isGoogleAuthEnabled(): boolean {
    return process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === 'true';
  },
};
