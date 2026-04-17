import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, delay } from 'rxjs/operators';
import { Job, JobFilter, JobStatus, EmploymentType } from '../models/job.model';
import { v4 as uuid } from 'uuid';

const MOCK_JOBS: Job[] = [
  {
    id: uuid(),
    title: 'Senior Angular Developer',
    designation: 'Senior Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    employmentType: 'full-time',
    experienceMin: 3,
    experienceMax: 7,
    skills: ['Angular', 'TypeScript', 'RxJS', 'NgRx'],
    description: 'Build scalable SPAs for our enterprise platform. You will work closely with backend engineers and designers to deliver high-quality features.',
    responsibilities: [
      'Lead frontend architecture decisions',
      'Conduct code reviews',
      'Mentor junior developers',
      'Collaborate with UI/UX team',
    ],
    requirements: [
      '3+ years of Angular experience',
      'Strong TypeScript skills',
      'Experience with REST API integration',
      'Familiarity with NgRx or similar state management',
    ],
    salary: { min: 800000, max: 1200000, currency: 'INR' },
    status: 'published',
    postedBy: 'admin-001',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: uuid(),
    title: 'Backend Node.js Engineer',
    designation: 'Software Engineer',
    department: 'Engineering',
    location: 'Bangalore',
    employmentType: 'full-time',
    experienceMin: 2,
    experienceMax: 5,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    description: 'Design and maintain REST APIs powering our career portal and internal tools.',
    responsibilities: [
      'Build and maintain REST APIs',
      'Design database schemas',
      'Set up CI/CD pipelines',
      'Write unit and integration tests',
    ],
    requirements: [
      '2+ years of Node.js experience',
      'SQL proficiency',
      'Docker basics',
      'Knowledge of agile practices',
    ],
    status: 'published',
    postedBy: 'admin-001',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: uuid(),
    title: 'UI/UX Designer',
    designation: 'Product Designer',
    department: 'Design',
    location: 'Mumbai',
    employmentType: 'full-time',
    experienceMin: 1,
    experienceMax: 4,
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    description: 'Own end-to-end design for new product features from discovery to delivery.',
    responsibilities: [
      'Create wireframes and prototypes',
      'Conduct user testing sessions',
      'Maintain design system',
      'Work with developers on implementation',
    ],
    requirements: [
      'Figma proficiency',
      'Strong portfolio required',
      'Experience with design systems',
      'Good communication skills',
    ],
    status: 'published',
    postedBy: 'admin-001',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: uuid(),
    title: 'React Native Developer',
    designation: 'Mobile Developer',
    department: 'Engineering',
    location: 'Hyderabad',
    employmentType: 'contract',
    experienceMin: 2,
    experienceMax: 5,
    skills: ['React Native', 'JavaScript', 'Redux', 'iOS', 'Android'],
    description: 'Build and maintain cross-platform mobile apps for iOS and Android.',
    responsibilities: [
      'Develop mobile features',
      'Optimize app performance',
      'Integrate REST APIs',
      'Work with QA team on testing',
    ],
    requirements: [
      '2+ years React Native',
      'Published app on App Store or Play Store',
      'Redux experience',
      'Strong debugging skills',
    ],
    status: 'draft',
    postedBy: 'admin-001',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18'),
  },
];

@Injectable({ providedIn: 'root' })
export class JobService {
  private jobs$ = new BehaviorSubject<Job[]>(MOCK_JOBS);

  // ── Public (applicant) ──────────────────────────────────────

  getPublishedJobs(filter?: JobFilter): Observable<Job[]> {
    return this.jobs$.pipe(
      map(jobs => jobs.filter(j => j.status === 'published')),
      map(jobs => (filter ? this.applyFilter(jobs, filter) : jobs)),
      delay(150),
    );
  }

  getJobById(id: string): Observable<Job | undefined> {
    return this.jobs$.pipe(
      map(jobs => jobs.find(j => j.id === id)),
      delay(100),
    );
  }

  // ── Admin ───────────────────────────────────────────────────

  getAllJobs(): Observable<Job[]> {
    return this.jobs$.asObservable().pipe(delay(100));
  }

  createJob(
    payload: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>
  ): Observable<Job> {
    const job: Job = {
      ...payload,
      id: uuid(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.jobs$.next([...this.jobs$.value, job]);
    return of(job).pipe(delay(200));
  }

  updateJob(id: string, changes: Partial<Job>): Observable<Job> {
    const updated = this.jobs$.value.map(j =>
      j.id === id ? { ...j, ...changes, updatedAt: new Date() } : j
    );
    this.jobs$.next(updated);
    const job = updated.find(j => j.id === id)!;
    return of(job).pipe(delay(200));
  }

  updateStatus(id: string, status: JobStatus): Observable<Job> {
    return this.updateJob(id, { status });
  }

  deleteJob(id: string): Observable<void> {
    this.jobs$.next(this.jobs$.value.filter(j => j.id !== id));
    return of(void 0).pipe(delay(100));
  }

  // ── Helpers ─────────────────────────────────────────────────

  getDesignations(): Observable<string[]> {
    return this.jobs$.pipe(
      map(jobs => [...new Set(jobs.map(j => j.designation))]),
    );
  }

  getAllSkills(): Observable<string[]> {
    return this.jobs$.pipe(
      map(jobs => [...new Set(jobs.flatMap(j => j.skills))].sort()),
    );
  }

  // ── Private ─────────────────────────────────────────────────

  private applyFilter(jobs: Job[], f: JobFilter): Job[] {
    return jobs.filter(j => {
      if (
        f.designation &&
        !j.designation.toLowerCase().includes(f.designation.toLowerCase())
      )
        return false;
      if (f.experienceMin != null && j.experienceMax < f.experienceMin)
        return false;
      if (f.experienceMax != null && j.experienceMin > f.experienceMax)
        return false;
      if (f.employmentType && j.employmentType !== f.employmentType)
        return false;
      if (
        f.skills?.length &&
        !f.skills.some(s =>
          j.skills.map(x => x.toLowerCase()).includes(s.toLowerCase())
        )
      )
        return false;
      if (f.keyword) {
        const kw = f.keyword.toLowerCase();
        if (
          !j.title.toLowerCase().includes(kw) &&
          !j.description.toLowerCase().includes(kw) &&
          !j.skills.some(s => s.toLowerCase().includes(kw))
        )
          return false;
      }
      return true;
    });
  }
}