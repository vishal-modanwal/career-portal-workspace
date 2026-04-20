import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { PublicRoutingModule } from './public-routing.module';
import { JobBoardComponent } from './job-board/job-board.component';
import { JobCardComponent } from './job-card/job-card.component';
import { JobFilterComponent } from './job-filter/job-filter.component';
import { JobDetailComponent } from './job-details/job-details.component';

@NgModule({
  imports: [SharedModule, PublicRoutingModule],
  declarations: [
    JobBoardComponent,
    JobCardComponent,
    JobFilterComponent,
    JobDetailComponent,
  ],
   exports: [   // 👈 ADD THIS
    JobBoardComponent,
    JobCardComponent,
    JobFilterComponent,
    JobDetailComponent
  ]
})
export class PublicModule {}