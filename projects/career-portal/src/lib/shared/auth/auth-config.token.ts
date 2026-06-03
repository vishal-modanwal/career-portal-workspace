import { InjectionToken } from '@angular/core';

export interface CareerAuthConfig {
  apiUrl: string;
  /** Absolute URL prefix for career admin, no trailing slash. */
  adminPath?: string;
  /** When true, no library admin login route (host already authenticated). */
  omitAdminLoginRoute?: boolean;
  /** localStorage key for admin JWT on career APIs (default `admin_token`). */
  adminAuthStorageKey?: string;
  /** If session missing and `omitAdminLoginRoute`, redirect here. */
  hostAdminFallbackUrl?: string;
}

export const CAREER_AUTH_CONFIG =
  new InjectionToken<CareerAuthConfig>('CAREER_AUTH_CONFIG', {
    providedIn: 'root',
    factory: () => ({
      apiUrl: 'http://localhost:3000',
      adminPath: '/admin',
      omitAdminLoginRoute: false,
      adminAuthStorageKey: 'admin_token',
      hostAdminFallbackUrl: '/admin',
    }),
  });