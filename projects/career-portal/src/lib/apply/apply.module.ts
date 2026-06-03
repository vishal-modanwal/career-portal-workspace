import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { ApplyRoutingModule } from './apply-routing.module';
import { ResumeUploadComponent } from './resume-upload/resume-upload.component';
import { ApplicationFormComponent } from './application-form/application-form.component';
import { ApplySuccessComponent } from './apply-success/apply-success.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [SharedModule, ApplyRoutingModule, FormsModule],
  declarations: [
    ResumeUploadComponent,
    ApplicationFormComponent,
    ApplySuccessComponent,
  ],
})
export class ApplyModule {}
