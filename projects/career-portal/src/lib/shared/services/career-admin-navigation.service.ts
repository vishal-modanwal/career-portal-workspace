import { Inject, Injectable } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../auth/auth-config.token';

@Injectable({ providedIn: 'root' })
export class CareerAdminNavigationService {
  constructor(
    private readonly router: Router,
    @Inject(CAREER_AUTH_CONFIG) private readonly config: CareerAuthConfig,
  ) {}

  adminBase(): string {
    return (this.config.adminPath || '/admin').replace(/\/$/, '');
  }

  navigate(segments: string[], extras?: NavigationExtras): Promise<boolean> {
    const parts = this.adminBase().split('/').filter((p) => p.length > 0);
    return this.router.navigate(['/', ...parts, ...segments], extras);
  }
}
