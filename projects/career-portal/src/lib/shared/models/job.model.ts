export type JobStatus = 'draft' | 'published' | 'closed';

export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'internship';

export interface Job {
  id: string;
  title: string;
  designation: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  experienceMin: number;
  experienceMax: number;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  salary?: { min: number; max: number; currency: string };
  status: JobStatus;
  postedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobFilter {
  designation?: string;
  experienceMin?: number;
  experienceMax?: number;
  skills?: string[];
  employmentType?: EmploymentType;
  keyword?: string;
}