import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApplicationFormComponent } from './application-form/application-form.component';
import { ApplySuccessComponent } from './apply-success/apply-success.component';

const routes: Routes = [
  {
    path: 'jobs',          // ← '' se 'jobs' karo
    children: [
      { path: ':id/apply',   component: ApplicationFormComponent },
      { path: ':id/apply/success', component: ApplySuccessComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ApplyRoutingModule {}