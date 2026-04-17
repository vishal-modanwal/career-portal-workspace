import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Job, JobStatus } from '../../shared/models/job.model';
import { JobService } from '../../shared/services/job.service';

@Component({
  selector: 'cp-job-list',
  templateUrl: './job-list.component.html',
})
export class JobListComponent implements OnInit {
  jobs$!: Observable<Job[]>;

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit(): void {
    this.jobs$ = this.jobService.getAllJobs();
  }

  createJob(): void {
    this.router.navigate(['admin', 'jobs', 'new']);
  }

  editJob(id: string): void {
    this.router.navigate(['admin', 'jobs', id, 'edit']);
  }

  updateStatus(id: string, status: JobStatus): void {
    this.jobService.updateStatus(id, status).subscribe();
  }

  deleteJob(id: string): void {
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobService.deleteJob(id).subscribe();
    }
  }

  viewApplications(id: string): void {
    this.router.navigate(['admin', 'applications'], {
      queryParams: { jobId: id },
    });
  }
}