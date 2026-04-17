import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Application, ApplicationStatus } from '../models/application.model';
import { v4 as uuid } from 'uuid';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private applications$ = new BehaviorSubject<Application[]>([]);

  // ── Applicant ───────────────────────────────────────────────

  submit(
    payload: Omit<Application, 'id' | 'appliedAt' | 'updatedAt' | 'status'>
  ): Observable<Application> {
    const app: Application = {
      ...payload,
      id: uuid(),
      status: 'submitted',
      appliedAt: new Date(),
      updatedAt: new Date(),
    };
    this.applications$.next([...this.applications$.value, app]);
    return of(app).pipe(delay(300));
  }

  getByApplicantEmail(email: string): Observable<Application[]> {
    return this.applications$.pipe(
      map(apps => apps.filter(a => a.applicant.email === email)),
      delay(100),
    );
  }

  // ── Admin ───────────────────────────────────────────────────

  getByJobId(jobId: string): Observable<Application[]> {
    return this.applications$.pipe(
      map(apps => apps.filter(a => a.jobId === jobId)),
      delay(100),
    );
  }

  getAllApplications(): Observable<Application[]> {
    return this.applications$.asObservable().pipe(delay(100));
  }

  updateStatus(
    id: string,
    status: ApplicationStatus,
    adminNotes?: string
  ): Observable<Application> {
    const updated = this.applications$.value.map(a =>
      a.id === id
        ? { ...a, status, adminNotes: adminNotes ?? a.adminNotes, updatedAt: new Date() }
        : a
    );
    this.applications$.next(updated);
    const app = updated.find(a => a.id === id)!;
    return of(app).pipe(delay(150));
  }

  getStatusCounts(): Observable<Record<ApplicationStatus, number>> {
    return this.applications$.pipe(
      map(apps => {
        const counts = {
          submitted: 0,
          under_review: 0,
          shortlisted: 0,
          interview_scheduled: 0,
          rejected: 0,
          hired: 0,
        } as Record<ApplicationStatus, number>;
        apps.forEach(a => counts[a.status]++);
        return counts;
      }),
    );
  }
}