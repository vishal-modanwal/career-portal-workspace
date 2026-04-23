import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { JobListComponent } from './job-list/job-list.component';
import { JobFormComponent } from './job-form/job-form.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@NgModule({
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule , AdminRoutingModule , SharedModule, AdminRoutingModule, FormsModule],
  declarations: [
    JobListComponent,
    JobFormComponent,
    ApplicationsListComponent,
    ApplicationDetailComponent,
    AdminLoginComponent,
  ],
})
export class AdminModule {}