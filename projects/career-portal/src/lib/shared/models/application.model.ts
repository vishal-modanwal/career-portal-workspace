export type ApplicationStatus =
  | 'submitted'
  | 'under_review'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'rejected'
  | 'hired';

/**
 * PATCH `/api/applications/:id/status` (camelCase).
 * `HttpApplicationService` sends `{ status, adminNotes }` when no interview fields are set,
 * and a full interview object when scheduling; it omits `interviewLink` when empty so URL validators are not tripped.
 */
export interface ApplicationStatusPatchPayload {
  status: ApplicationStatus;
  adminNotes?: string;
  interviewDate?: string;
  interviewTime?: string;
  interviewMode?: string;
  interviewLink?: string;
  interviewLocation?: string;
}

export interface Education {
  degree: string;
  institution: string;
  yearOfPassing: number;
}

export interface Applicant {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentDesignation?: string;
  totalExperience: number;
  skills: string[];
  education: Education[];
  resumeFile?: File;
  resumeUrl?: string;
}

export interface Application {
  id: string;
  jobId: string;
  applicant: Applicant;
  coverNote?: string;
  status: ApplicationStatus;
  appliedAt: Date;
  updatedAt: Date;
  adminNotes?: string;
  resumeUrl?: string;
  interviewDate?: string;
  interviewTime?: string;
  interviewMode?: string;
  interviewLink?: string;
  interviewLocation?: string;
}