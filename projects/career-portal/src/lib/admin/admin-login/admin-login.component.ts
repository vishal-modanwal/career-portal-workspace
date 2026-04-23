import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Inject } from '@angular/core';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../../shared/auth/auth-config.token';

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
    private router: Router,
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
        localStorage.setItem('admin_token', res.token);
        this.router.navigate(['/admin/jobs']);
      },
      error: () => {
        this.error = 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}