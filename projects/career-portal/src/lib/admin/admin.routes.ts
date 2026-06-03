import { Routes } from '@angular/router';
import { AdminGuard } from '../shared/guards/admin.guard';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { JobListComponent } from './job-list/job-list.component';
import { JobFormComponent } from './job-form/job-form.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';

export const CAREER_ADMIN_PROTECTED_CHILDREN: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  { path: 'jobs', component: JobListComponent },
  { path: 'jobs/new', component: JobFormComponent },
  { path: 'jobs/:id/edit', component: JobFormComponent },
  { path: 'applications', component: ApplicationsListComponent },
  { path: 'applications/:id', component: ApplicationDetailComponent },
];

export const CAREER_ADMIN_ROUTES_WITH_LOGIN: Routes = [
  { path: 'login', component: AdminLoginComponent },
  { path: '', canActivate: [AdminGuard], children: CAREER_ADMIN_PROTECTED_CHILDREN },
];

export const CAREER_ADMIN_ROUTES_HOST_ONLY: Routes = [
  { path: '', canActivate: [AdminGuard], children: CAREER_ADMIN_PROTECTED_CHILDREN },
];
