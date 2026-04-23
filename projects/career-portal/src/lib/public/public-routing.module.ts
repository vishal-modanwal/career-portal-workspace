import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobBoardComponent } from './job-board/job-board.component';
import { JobDetailComponent } from './job-details/job-details.component';

const routes: Routes = [
  {
    path: 'jobs',          // ← '' se 'jobs' karo
    children: [
      { path: '',    component: JobBoardComponent },
      { path: ':id', component: JobDetailComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PublicRoutingModule {}