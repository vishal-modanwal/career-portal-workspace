import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { debounceTime, distinctUntilChanged, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { JobFilter, EmploymentType } from '../../shared/models/job.model';
import { JobService } from '../../shared/services/job.service';

@Component({
  selector: 'cp-job-filter',
  templateUrl: './job-filter.component.html',
})
export class JobFilterComponent implements OnInit {
  @Output() filterChange = new EventEmitter<JobFilter>();

  form!: FormGroup;
  allSkills: string[]    = [];
  designations: string[] = [];

  employmentTypes: { label: string; value: EmploymentType }[] = [
    { label: 'Full Time',  value: 'full-time'  },
    { label: 'Part Time',  value: 'part-time'  },
    { label: 'Contract',   value: 'contract'   },
    { label: 'Internship', value: 'internship' },
  ];

  constructor(
    private fb: FormBuilder,
    private jobService: JobService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      designation:    [''],
      experienceMin:  [null],
      experienceMax:  [null],
      employmentType: [''],
      skills:         [[]],
    });

    // ← catchError add karo — crash nahi hoga
    this.jobService.getAllSkills().pipe(
      catchError(() => of([]))
    ).subscribe(s => this.allSkills = s);

    this.jobService.getDesignations().pipe(
      catchError(() => of([]))
    ).subscribe(d => this.designations = d);

    this.form.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged((a, b) =>
        JSON.stringify(a) === JSON.stringify(b)
      ),
    ).subscribe(val => this.filterChange.emit(this.buildFilter(val)));
  }

  toggleSkill(skill: string): void {
    const current: string[] = this.form.value.skills ?? [];
    const updated = current.includes(skill)
      ? current.filter(s => s !== skill)
      : [...current, skill];
    this.form.patchValue({ skills: updated });
  }

  isSkillSelected(skill: string): boolean {
    return (this.form.value.skills ?? []).includes(skill);
  }

  reset(): void {
    this.form.reset({
      designation:    '',
      experienceMin:  null,
      experienceMax:  null,
      employmentType: '',
      skills:         []
    });
    this.filterChange.emit({});
  }

  private buildFilter(val: any): JobFilter {
    const f: JobFilter = {};
    if (val.keyword)        f.keyword        = val.keyword;
    if (val.designation)    f.designation    = val.designation;
    if (val.employmentType) f.employmentType = val.employmentType;
    if (val.experienceMin)  f.experienceMin  = +val.experienceMin;
    if (val.experienceMax)  f.experienceMax  = +val.experienceMax;
    if (val.skills?.length) f.skills         = val.skills;
    return f;
  }
}