import { InjectionToken } from '@angular/core';

export interface CareerAuthConfig {
  apiUrl: string;
  adminPath?: string;
}

export const CAREER_AUTH_CONFIG =
  new InjectionToken<CareerAuthConfig>('CAREER_AUTH_CONFIG', {
    providedIn: 'root',
    factory: () => ({
      apiUrl: 'http://localhost:3000',
      adminPath: '/admin'
    }),
  });