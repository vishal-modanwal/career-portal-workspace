import { Inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../auth/auth-config.token';
import { CareerAdminNavigationService } from '../services/career-admin-navigation.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(
    private readonly router: Router,
    private readonly careerNav: CareerAdminNavigationService,
    @Inject(CAREER_AUTH_CONFIG) private readonly config: CareerAuthConfig,
  ) {}

  canActivate(): boolean {
    const key = this.config.adminAuthStorageKey || 'admin_token';
    if (localStorage.getItem(key)) {
      return true;
    }
    if (this.config.omitAdminLoginRoute) {
      void this.router.navigateByUrl(this.config.hostAdminFallbackUrl || '/admin');
      return false;
    }
    void this.careerNav.navigate(['login']);
    return false;
  }
}