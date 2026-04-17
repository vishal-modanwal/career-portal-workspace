import { Component, OnInit } from '@angular/core';
import { Observable, BehaviorSubject, switchMap } from 'rxjs';
import { Job, JobFilter } from '../../shared/models/job.model';
import { JobService } from '../../shared/services/job.service';

@Component({
  selector: 'cp-job-board',
  templateUrl: './job-board.component.html',
})
export class JobBoardComponent implements OnInit {
  jobs$!: Observable<Job[]>;
  private filter$ = new BehaviorSubject<JobFilter>({});
  totalCount = 0;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobs$ = this.filter$.pipe(
      switchMap(filter => this.jobService.getPublishedJobs(filter)),
    );
    this.jobs$.subscribe(jobs => (this.totalCount = jobs.length));
  }

  onFilterChange(filter: JobFilter): void {
    this.filter$.next(filter);
  }
}