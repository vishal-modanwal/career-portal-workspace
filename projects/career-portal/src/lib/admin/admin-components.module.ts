import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { JobListComponent } from './job-list/job-list.component';
import { JobFormComponent } from './job-form/job-form.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    RouterModule,
    SharedModule,
  ],
  declarations: [
    JobListComponent,
    JobFormComponent,
    ApplicationsListComponent,
    ApplicationDetailComponent,
    AdminLoginComponent,
  ],
})
export class AdminComponentsModule {}
