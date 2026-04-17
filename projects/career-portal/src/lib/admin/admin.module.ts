import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { JobListComponent } from './job-list/job-list.component';
import { JobFormComponent } from './job-form/job-form.component';
import { ApplicationsListComponent } from './applications-list/applications-list.component';
import { ApplicationDetailComponent } from './application-detail/application-detail.component';
import { FormsModule } from '@angular/forms';
@NgModule({
  imports: [SharedModule, AdminRoutingModule, FormsModule],
  declarations: [
    JobListComponent,
    JobFormComponent,
    ApplicationsListComponent,
    ApplicationDetailComponent,
  ],
})
export class AdminModule {}