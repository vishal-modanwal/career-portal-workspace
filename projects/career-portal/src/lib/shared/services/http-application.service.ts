import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Application, ApplicationStatus, ApplicationStatusPatchPayload } from '../models/application.model';
import { ApplicationService } from './application.service';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../auth/auth-config.token';

@Injectable()
export class HttpApplicationService extends ApplicationService {
  constructor(
    private http: HttpClient,
    @Inject(CAREER_AUTH_CONFIG) private config: CareerAuthConfig,
  ) {
    super();
  }

  private base(): string {
    return `${this.config.apiUrl}/api/applications`;
  }

  private authHeadersJson(): HttpHeaders {
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('admin_token') : null;
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  private mapApp(raw: any): Application {
    return {
      ...raw,
      appliedAt: raw.appliedAt ? new Date(raw.appliedAt) : new Date(),
      updatedAt: raw.updatedAt ? new Date(raw.updatedAt) : new Date(),
    } as Application;
  }

  submit(payload: any): Observable<any> {
    const fd = new FormData();
    fd.append('jobId', payload.jobId);
    if (payload.coverNote != null && payload.coverNote !== '') {
      fd.append('coverNote', payload.coverNote);
    }
    fd.append('applicant', JSON.stringify(payload.applicant));
    if (payload.resumeFile) {
      fd.append('resume', payload.resumeFile, payload.resumeFile.name);
    }
    return this.http.post(`${this.base()}`, fd);
  }

  getAllApplications(): Observable<Application[]> {
    return this.http
      .get<any[]>(`${this.base()}`, { headers: this.authHeadersJson() })
      .pipe(map((rows) => (Array.isArray(rows) ? rows : []).map((r) => this.mapApp(r))));
  }

  getByJobId(jobId: string): Observable<Application[]> {
    return this.http
      .get<any[]>(`${this.base()}`, {
        headers: this.authHeadersJson(),
        params: { jobId },
      })
      .pipe(map((rows) => (Array.isArray(rows) ? rows : []).map((r) => this.mapApp(r))));
  }

  getApplicationById(id: string): Observable<Application> {
    return this.http
      .get<any>(`${this.base()}/${id}`, { headers: this.authHeadersJson() })
      .pipe(map((r) => this.mapApp(r)));
  }

  updateStatus(id: string, status: ApplicationStatus, adminNotes?: string): Observable<any> {
    return this.patchApplicationStatus(id, {
      status,
      adminNotes: adminNotes ?? '',
    });
  }

  private hasInterviewPayload(p: ApplicationStatusPatchPayload): boolean {
    return [p.interviewDate, p.interviewTime, p.interviewMode, p.interviewLink, p.interviewLocation].some(
      (v) => (v ?? '').trim() !== '',
    );
  }

  /**
   * PATCH `/api/applications/:id/status` body.
   * - Status-only updates send `{ status, adminNotes }` so empty strings are not sent on
   *   `interviewLink` (many APIs use `@IsUrl()`, which rejects `""`).
   * - When any interview field is set, send the full interview shape. Omit `interviewLink`
   *   when it is empty so URL validators do not run on an empty string.
   */
  private buildStatusPatchBody(p: ApplicationStatusPatchPayload): Record<string, unknown> {
    const adminNotes = p.adminNotes ?? '';

    if (!this.hasInterviewPayload(p)) {
      return { status: p.status, adminNotes };
    }

    const interviewDate = p.interviewDate ?? '';
    const interviewTime = p.interviewTime ?? '';
    const interviewMode = p.interviewMode ?? '';
    const interviewLocation = p.interviewLocation ?? '';
    const interviewLink = (p.interviewLink ?? '').trim();

    const body: Record<string, unknown> = {
      status: p.status,
      adminNotes,
      interviewDate,
      interviewTime,
      interviewMode,
      interviewLocation,
    };
    if (interviewLink) {
      body['interviewLink'] = interviewLink;
    }
    return body;
  }

  override patchApplicationStatus(id: string, payload: ApplicationStatusPatchPayload): Observable<any> {
    const body = this.buildStatusPatchBody(payload);
    // Temporary debug: verify exact payload from consuming app.
    console.log('[career-portal] PATCH /api/applications/:id/status body', body);
    return this.http.patch(`${this.base()}/${id}/status`, body, {
      headers: this.authHeadersJson(),
    });
  }

  getStatusCounts(): Observable<Record<ApplicationStatus, number>> {
    const empty: Record<ApplicationStatus, number> = {
      submitted: 0,
      under_review: 0,
      shortlisted: 0,
      interview_scheduled: 0,
      rejected: 0,
      hired: 0,
    };
    return this.getAllApplications().pipe(
      map((apps) => {
        const counts = { ...empty };
        for (const a of apps) {
          counts[a.status] = (counts[a.status] ?? 0) + 1;
        }
        return counts;
      }),
    );
  }

  getByApplicantEmail(email: string): Observable<Application[]> {
    const q = email.trim().toLowerCase();
    return this.getAllApplications().pipe(
      map((apps) => apps.filter((a) => a.applicant.email.toLowerCase() === q)),
    );
  }
}
