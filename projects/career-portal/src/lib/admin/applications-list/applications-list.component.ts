import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Application, ApplicationStatus } from '../../shared/models/application.model';
import { ApplicationService } from '../../shared/services/application.service';
import { JobService } from '../../shared/services/job.service';
import { Job } from '../../shared/models/job.model';
import { CareerAdminNavigationService } from '../../shared/services/career-admin-navigation.service';

@Component({
  selector: 'cp-applications-list',
  templateUrl: './applications-list.component.html',
})
export class ApplicationsListComponent implements OnInit {
  applications$!: Observable<Application[]>;
  jobs$!: Observable<Job[]>;
  selectedJobId: string | null = null;

  statuses: ApplicationStatus[] = [
    'submitted', 'under_review', 'shortlisted',
    'interview_scheduled', 'rejected', 'hired',
  ];

  constructor(
    private appService: ApplicationService,
    private jobService: JobService,
    private route: ActivatedRoute,
    private router: Router,
    private careerNav: CareerAdminNavigationService,
  ) {}

  ngOnInit(): void {
    this.jobs$ = this.jobService.getAllJobs();
    this.selectedJobId = this.route.snapshot.queryParamMap.get('jobId');
    this.refreshApplications();
  }

  private refreshApplications(): void {
    this.applications$ = this.selectedJobId
      ? this.appService.getByJobId(this.selectedJobId)
      : this.appService.getAllApplications();
  }

  filterByJob(jobId: string): void {
    this.selectedJobId = jobId || null;
    this.router.navigate([], {
      queryParams: { jobId: jobId || null },
      queryParamsHandling: 'merge',
    });
    this.refreshApplications();
  }

  updateStatus(id: string, status: ApplicationStatus): void {
    this.appService.updateStatus(id, status).subscribe({
      next: () => this.refreshApplications(),
      error: (err) => console.error(err),
    });
  }

  viewDetail(id: string): void {
    void this.careerNav.navigate(['applications', id]);
  }

  statusLabel(s: ApplicationStatus): string {
    return s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
}