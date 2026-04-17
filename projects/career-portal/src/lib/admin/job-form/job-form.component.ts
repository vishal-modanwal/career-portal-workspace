import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobService } from '../../shared/services/job.service';
import { Job, EmploymentType } from '../../shared/models/job.model';

@Component({
  selector: 'cp-job-form',
  templateUrl: './job-form.component.html',
})
export class JobFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  jobId: string | null = null;
  saving = false;

  employmentTypes: { label: string; value: EmploymentType }[] = [
    { label: 'Full Time',  value: 'full-time'  },
    { label: 'Part Time',  value: 'part-time'  },
    { label: 'Contract',   value: 'contract'   },
    { label: 'Internship', value: 'internship' },
  ];

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.jobId = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!this.jobId;
    this.buildForm();

    if (this.isEdit && this.jobId) {
      this.jobService.getJobById(this.jobId).subscribe(job => {
        if (job) this.patchForm(job);
      });
    }
  }

  get responsibilities(): FormArray {
    return this.form.get('responsibilities') as FormArray;
  }

  get requirements(): FormArray {
    return this.form.get('requirements') as FormArray;
  }

  get skillsArray(): string[] {
    return this.form.value.skills ?? [];
  }

  addResponsibility(): void {
    this.responsibilities.push(this.fb.control('', Validators.required));
  }

  removeResponsibility(i: number): void {
    this.responsibilities.removeAt(i);
  }

  addRequirement(): void {
    this.requirements.push(this.fb.control('', Validators.required));
  }

  removeRequirement(i: number): void {
    this.requirements.removeAt(i);
  }

  addSkill(event: Event): void {
    const input = event.target as HTMLInputElement;
    const val = input.value.trim();
    if (val && !this.skillsArray.includes(val)) {
      this.form.patchValue({ skills: [...this.skillsArray, val] });
    }
    input.value = '';
  }

  removeSkill(skill: string): void {
    this.form.patchValue({
      skills: this.skillsArray.filter(s => s !== skill),
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    const payload = this.form.value;

    const obs = this.isEdit && this.jobId
      ? this.jobService.updateJob(this.jobId, payload)
      : this.jobService.createJob({ ...payload, postedBy: 'admin-001' });

    obs.subscribe({
      next: () => this.router.navigate(['admin', 'jobs']),
      error: () => (this.saving = false),
    });
  }

  cancel(): void {
    this.router.navigate(['admin', 'jobs']);
  }

  private buildForm(): void {
    this.form = this.fb.group({
      title:          ['', Validators.required],
      designation:    ['', Validators.required],
      department:     ['', Validators.required],
      location:       ['', Validators.required],
      employmentType: ['full-time', Validators.required],
      experienceMin:  [0, [Validators.required, Validators.min(0)]],
      experienceMax:  [5, [Validators.required, Validators.min(0)]],
      description:    ['', Validators.required],
      skills:         [[]],
      responsibilities: this.fb.array([this.fb.control('', Validators.required)]),
      requirements:     this.fb.array([this.fb.control('', Validators.required)]),
      status:         ['draft'],
      salary: this.fb.group({
        min:      [0],
        max:      [0],
        currency: ['INR'],
      }),
    });
  }

  private patchForm(job: Job): void {
    this.form.patchValue({
      title:          job.title,
      designation:    job.designation,
      department:     job.department,
      location:       job.location,
      employmentType: job.employmentType,
      experienceMin:  job.experienceMin,
      experienceMax:  job.experienceMax,
      description:    job.description,
      skills:         job.skills,
      status:         job.status,
      salary:         job.salary ?? { min: 0, max: 0, currency: 'INR' },
    });

    this.responsibilities.clear();
    job.responsibilities.forEach(r =>
      this.responsibilities.push(this.fb.control(r, Validators.required))
    );

    this.requirements.clear();
    job.requirements.forEach(r =>
      this.requirements.push(this.fb.control(r, Validators.required))
    );
  }
}