// projects/career-portal/src/lib/shared/services/job.service.ts

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Job, JobFilter, JobStatus } from '../models/job.model';

@Injectable()
export abstract class JobService {
  abstract getPublishedJobs(filter?: JobFilter): Observable<Job[]>;
  abstract getJobById(id: string): Observable<Job | undefined>;
  abstract getAllJobs(): Observable<Job[]>;
  abstract createJob(payload: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>): Observable<any>;
  abstract updateJob(id: string, changes: Partial<Job>): Observable<any>;
  abstract updateStatus(id: string, status: JobStatus): Observable<any>;
  abstract deleteJob(id: string): Observable<any>;
  abstract getDesignations(): Observable<string[]>;
  abstract getAllSkills(): Observable<string[]>;
}