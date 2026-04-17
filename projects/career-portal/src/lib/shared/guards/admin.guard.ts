// shared/guards/admin.guard.ts
import { Injectable, Inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../auth/auth-config.token';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {

  constructor(
    @Inject(CAREER_AUTH_CONFIG) private config: CareerAuthConfig,
    private router: Router
  ) {}

  canActivate(): boolean {
    if (this.config.role === 'admin') {
      return true;
    }
    this.router.navigate(['/jobs']);
    return false;
  }
}