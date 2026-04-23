import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from '../shared/guards/admin.guard';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { JobListComponent } from './job-list/job-list.component';
import { JobFormComponent } from './job-form/job-form.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';

const routes: Routes = [
  {
    path: 'admin',         // ← '' se 'admin' karo
    children: [
      // Login — no guard
      { path: 'login', component: AdminLoginComponent },

      // Protected routes
      {
        path: '',
        canActivate: [AdminGuard],
        children: [
          { path: '',                 redirectTo: 'jobs', pathMatch: 'full' },
          { path: 'jobs',             component: JobListComponent },
          { path: 'jobs/new',         component: JobFormComponent },
          { path: 'jobs/:id/edit',    component: JobFormComponent },
          { path: 'applications',     component: ApplicationsListComponent },
          { path: 'applications/:id', component: ApplicationDetailComponent },
        ],
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}