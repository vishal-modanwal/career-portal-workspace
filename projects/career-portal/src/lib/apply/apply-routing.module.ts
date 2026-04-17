import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResumeUploadComponent } from './resume-upload/resume-upload.component';
import { ApplicationFormComponent } from './application-form/application-form.component';
import { ApplySuccessComponent } from './apply-success/apply-success.component';

const routes: Routes = [
  { path: '', component: ResumeUploadComponent },
  { path: 'form', component: ApplicationFormComponent },
  { path: 'success', component: ApplySuccessComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ApplyRoutingModule {}