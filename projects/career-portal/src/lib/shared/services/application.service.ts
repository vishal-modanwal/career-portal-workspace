// projects/career-portal/src/lib/shared/services/application.service.ts

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Application, ApplicationStatus, ApplicationStatusPatchPayload } from '../models/application.model';

@Injectable()
export abstract class ApplicationService {
  abstract submit(payload: any): Observable<any>;
  abstract getAllApplications(): Observable<Application[]>;
  abstract getByJobId(jobId: string): Observable<Application[]>;
  abstract getApplicationById(id: string): Observable<Application>;
  abstract updateStatus(id: string, status: ApplicationStatus, adminNotes?: string): Observable<any>;

  /**
   * PATCH `/api/applications/:id/status` with the full payload (e.g. interview fields).
   * Default implementation only forwards `status` and `adminNotes` via {@link updateStatus}.
   * Override this in your host app (or use `HttpApplicationService` from this package) when the API expects
   * `interviewDate`, `interviewTime`, `interviewMode`, etc.
   */
  patchApplicationStatus(id: string, payload: ApplicationStatusPatchPayload): Observable<any> {
    return this.updateStatus(id, payload.status, payload.adminNotes);
  }

  abstract getStatusCounts(): Observable<Record<ApplicationStatus, number>>;
  abstract getByApplicantEmail(email: string): Observable<Application[]>;
}