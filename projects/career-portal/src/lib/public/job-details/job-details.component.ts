import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Job } from '../../shared/models/job.model';
import { JobService } from '../../shared/services/job.service';

@Component({
  selector: 'cp-job-detail',
  templateUrl: './job-details.component.html',
})
export class JobDetailComponent implements OnInit {
  job$!: Observable<Job | undefined>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService,
  ) {}

  ngOnInit(): void {
    this.job$ = this.route.paramMap.pipe(
      switchMap((params) => this.jobService.getJobById(params.get('id')!)),
    );
  }

  applyNow(jobId: string): void {
    this.router.navigate(['jobs', jobId, 'apply']);
  }

  goBack(): void {
    this.router.navigate(['jobs']);
  }
}
