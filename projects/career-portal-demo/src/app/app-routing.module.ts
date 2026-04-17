import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // redirect root to jobs
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },

  // public job board → /jobs and /jobs/:id
  {
    path: 'jobs',
    loadChildren: () =>
      import('career-portal').then(m => m.PublicModule),
  },

  // apply flow → /jobs/:id/apply
  {
    path: 'jobs/:id/apply',
    loadChildren: () =>
      import('career-portal').then(m => m.ApplyModule),
  },

  // admin panel → /admin/jobs and /admin/applications
  {
    path: 'admin',
    loadChildren: () =>
      import('career-portal').then(m => m.AdminModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}