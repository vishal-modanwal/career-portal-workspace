import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { Application, ApplicationStatus } from '../../shared/models/application.model';
import { ApplicationService } from '../../shared/services/application.service';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../../shared/auth/auth-config.token';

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
    @Inject(CAREER_AUTH_CONFIG) private config: CareerAuthConfig  // ← ADD
  ) {}

  ngOnInit(): void {
    // this.application$ = this.route.paramMap.pipe(
    //   switchMap(params =>
    //     this.appService.getAllApplications().pipe(
    //       map(apps => apps.find(a => a.id === params.get('id')))
    //     )
    //   )
    // );
    this.application$ = this.route.paramMap.pipe(
  switchMap(params =>
    this.appService.getApplicationById(params.get('id')!)
  )
) as Observable<Application | undefined>;

    this.application$.subscribe((app) => {
        console.log('Application data:', app);        // ← dekho resumeUrl hai?
    console.log('Resume URL:', app?.resumeUrl);   // ← null/undefined?
      if (app) this.adminNotes = app.adminNotes ?? '';
      this.getResumeUrl(app?.resumeUrl)
    });
  }

  // ← YEH METHOD ADD KARO
  getResumeUrl(resumeUrl: string | any): string {
    if (!resumeUrl) return '';
    if (resumeUrl.startsWith('http')) return resumeUrl;
    return `${this.config.apiUrl}${resumeUrl}`;
  }

downloadResume(resumeUrl: string | any , fileName: string): void {
  if (!resumeUrl) return;

  // ← Full URL banao
  const fullUrl = resumeUrl.startsWith('http')
    ? resumeUrl
    : `${this.config.apiUrl}${resumeUrl}`;

  fetch(fullUrl, {
    method: 'GET',
    mode: 'cors',
  })
    .then(res => {
      if (!res.ok) throw new Error('Download failed');
      return res.blob();
    })
    .then(blob => {
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = fileName + '.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    })
    .catch(err => {
      console.error('Download failed:', err);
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