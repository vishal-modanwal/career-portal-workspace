import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Job, JobStatus } from '../../shared/models/job.model';
import { JobService } from '../../shared/services/job.service';
import { CareerAdminNavigationService } from '../../shared/services/career-admin-navigation.service';

@Component({
  selector: 'cp-job-list',
  templateUrl: './job-list.component.html',
})
export class JobListComponent implements OnInit {
  jobs$!: Observable<Job[]>;
  private readonly jobsReloadSeq = new BehaviorSubject(0);

  constructor(
    private jobService: JobService,
    private careerNav: CareerAdminNavigationService,
  ) {}

  ngOnInit(): void {
    this.jobs$ = this.jobsReloadSeq.pipe(
      switchMap(() => this.jobService.getAllJobs()),
    );
  }

  createJob(): void {
    void this.careerNav.navigate(['jobs', 'new']);
  }

  editJob(id: string): void {
    void this.careerNav.navigate(['jobs', id, 'edit']);
  }

  updateStatus(id: string, status: JobStatus): void {
    this.jobService.updateStatus(id, status).subscribe({
      next: () => this.jobsReloadSeq.next(this.jobsReloadSeq.value + 1),
      error: (err) => console.error(err),
    });
  }

  deleteJob(id: string): void {
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobService.deleteJob(id).subscribe({
        next: () => this.jobsReloadSeq.next(this.jobsReloadSeq.value + 1),
        error: (err) => console.error(err),
      });
    }
  }

  viewApplications(id: string): void {
    void this.careerNav.navigate(['applications'], {
      queryParams: { jobId: id },
    });
  }
}