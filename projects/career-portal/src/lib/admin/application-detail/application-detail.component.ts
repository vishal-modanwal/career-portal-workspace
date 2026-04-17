import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { map } from 'rxjs/operators';
import { Application, ApplicationStatus } from '../../shared/models/application.model';
import { ApplicationService } from '../../shared/services/application.service';

@Component({
  selector: 'cp-application-detail',
  templateUrl: './application-detail.component.html',
})
export class ApplicationDetailComponent implements OnInit {
  application$!: Observable<Application | undefined>;
  saving = false;
  adminNotes = '';

  statuses: ApplicationStatus[] = [
    'submitted', 'under_review', 'shortlisted',
    'interview_scheduled', 'rejected', 'hired',
  ];

  constructor(
    private appService: ApplicationService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.application$ = this.route.paramMap.pipe(
      switchMap(params =>
        this.appService.getAllApplications().pipe(
          map(apps => apps.find(a => a.id === params.get('id')))
        )
      )
    );

    this.application$.subscribe(app => {
      if (app) this.adminNotes = app.adminNotes ?? '';
    });
  }

  updateStatus(id: string, status: ApplicationStatus): void {
    this.saving = true;
    this.appService.updateStatus(id, status, this.adminNotes).subscribe({
      next: () => (this.saving = false),
    });
  }

  scheduleInterview(id: string): void {
    this.updateStatus(id, 'interview_scheduled');
  }

  goBack(): void {
    this.router.navigate(['admin', 'applications']);
  }

  statusLabel(s: ApplicationStatus): string {
    return s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
}