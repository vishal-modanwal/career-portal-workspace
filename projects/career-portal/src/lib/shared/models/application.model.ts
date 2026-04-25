export type ApplicationStatus =
  | 'submitted'
  | 'under_review'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'rejected'
  | 'hired';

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
}