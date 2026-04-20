import { InjectionToken } from '@angular/core';

export interface CareerAuthConfig {
  role: 'admin' | 'applicant' | 'guest';
  userId?: string;
  token?: string;
  apiUrl?: string;   // ← ADD KARO
}

export const CAREER_AUTH_CONFIG =
  new InjectionToken<CareerAuthConfig>('CAREER_AUTH_CONFIG', {
    providedIn: 'root',
    factory: () => ({ role: 'guest' }),
  });