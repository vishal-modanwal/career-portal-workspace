// projects/career-portal/src/lib/shared/services/application.service.ts

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Application, ApplicationStatus } from '../models/application.model';

@Injectable()
export abstract class ApplicationService {
  abstract submit(payload: any): Observable<any>;
  abstract getAllApplications(): Observable<Application[]>;
  abstract getByJobId(jobId: string): Observable<Application[]>;
  abstract getApplicationById(id: string): Observable<Application>;
  abstract updateStatus(id: string, status: ApplicationStatus, adminNotes?: string): Observable<any>;
  abstract getStatusCounts(): Observable<Record<ApplicationStatus, number>>;
  abstract getByApplicantEmail(email: string): Observable<Application[]>;
}