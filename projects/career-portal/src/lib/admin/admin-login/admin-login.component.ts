import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Inject } from '@angular/core';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../../shared/auth/auth-config.token';
import { CareerAdminNavigationService } from '../../shared/services/career-admin-navigation.service';

@Component({
  selector: 'cp-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  form: FormGroup;
  error = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private careerNav: CareerAdminNavigationService,
    @Inject(CAREER_AUTH_CONFIG) private config: CareerAuthConfig
  ) {
    this.form = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';

    this.http.post<{ token: string }>(
      `${this.config.apiUrl}/api/auth/login`,
      this.form.value
    ).subscribe({
      next: (res) => {
        const key = this.config.adminAuthStorageKey || 'admin_token';
        localStorage.setItem(key, res.token);
        void this.careerNav.navigate(['jobs']);
      },
      error: () => {
        this.error = 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}