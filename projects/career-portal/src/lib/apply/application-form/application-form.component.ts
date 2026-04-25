import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApplicationService } from '../../shared/services/application.service';
import { Applicant } from '../../shared/models/application.model';

@Component({
  selector: 'cp-application-form',
  templateUrl: './application-form.component.html',
})
export class ApplicationFormComponent implements OnInit {
  form!: FormGroup;
  jobId!: string;
  submitting = false;
  prefilled: Partial<Applicant> = {};

  // Resume state
  selectedFile: File | null = null;   // file chosen but not uploaded
  resumeFile: File | null = null;     // file actually uploaded
  resumeUploaded = false;
  resumeError = false;

  constructor(
    private fb: FormBuilder,
    private appService: ApplicationService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    const nav = this.router.getCurrentNavigation();
    this.prefilled = nav?.extras?.state?.['applicant'] ?? {};
    this.jobId = nav?.extras?.state?.['jobId'] ?? '';
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H3',location:'application-form.component.ts:constructor',message:'navigation state at construct',data:{hasCurrentNavigation:!!nav,stateJobIdPresent:!!nav?.extras?.state?.['jobId'],stateApplicantKeys:nav?.extras?.state?.['applicant']&&typeof nav.extras.state['applicant']==='object'?Object.keys(nav.extras.state['applicant'] as object):[]},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  }

  ngOnInit(): void {
    if (!this.jobId) {
      this.jobId = this.route.snapshot.paramMap.get('id')!;
    }
    // #region agent log
    const pfKeys = this.prefilled && typeof this.prefilled === 'object' ? Object.keys(this.prefilled as object) : [];
    const hasPrefilledResumeFile = !!(this.prefilled as { resumeFile?: unknown })?.resumeFile;
    fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H3',location:'application-form.component.ts:ngOnInit',message:'form init state',data:{jobId:this.jobId,prefilledKeys:pfKeys,hasPrefilledResumeFile,componentResumeFileSet:!!this.resumeFile},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    this.buildForm();
  }

  get education(): FormArray {
    return this.form.get('education') as FormArray;
  }

  get skillsArray(): string[] {
    return this.form.value.skills ?? [];
  }

  addEducation(): void {
    this.education.push(this.fb.group({
      degree:        ['', Validators.required],
      institution:   [''],
      yearOfPassing: [null],
    }));
  }

  removeEducation(i: number): void {
    this.education.removeAt(i);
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

  // Step 1 — file explorer se file choose hogi, sirf selectedFile set hoga
  onResumeSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.selectedFile = file;
    this.resumeUploaded = false;
    this.resumeFile = null;
  }

  // Step 2 — Upload Resume button click hone pr resumeFile set hoga
  uploadResume(): void {
    if (!this.selectedFile) return;
    this.resumeFile = this.selectedFile;
    this.resumeUploaded = true;
    this.resumeError = false;
  }

  // Remove — sab reset
  removeResume(): void {
    this.selectedFile = null;
    this.resumeFile = null;
    this.resumeUploaded = false;
  }

 submit(): void {
  this.form.markAllAsTouched();

  if (!this.resumeFile) {
    this.resumeError = true;
  }

  if (this.form.invalid || !this.resumeFile) return;

  this.submitting = true;
  const val = this.form.value;

  this.appService.submit({
    jobId:      this.jobId,
    coverNote:  val.coverNote,
    resumeFile: this.resumeFile,    // ← YEH ADD KARO
    applicant: {
      firstName:          val.firstName,
      lastName:           val.lastName,
      email:              val.email,
      phone:              val.phone,
      currentDesignation: val.currentDesignation,
      totalExperience:    val.totalExperience,
      skills:             val.skills,
      education:          val.education,
    },
  }).subscribe({
    next: () => {
      this.submitting = false;
      this.router.navigate(['jobs', this.jobId, 'apply', 'success']);
    },
    error: (err) => {
      console.error('Submit error:', err);
      this.submitting = false;
    },
  });
}

  private buildForm(): void {
    const p = this.prefilled;
    this.form = this.fb.group({
      firstName:          [p.firstName ?? '',  Validators.required],
      lastName:           [p.lastName ?? '',   Validators.required],
      email:              [p.email ?? '',      [Validators.required, Validators.email]],
      phone:              [p.phone ?? '',      Validators.required],
      currentDesignation: [p.currentDesignation ?? ''],
      totalExperience:    [p.totalExperience ?? 0, Validators.required],
      skills:             [p.skills ?? []],
      coverNote:          [''],
      education: this.fb.array(
        p.education?.map(e =>
          this.fb.group({
            degree:        [e.degree],
            institution:   [e.institution],
            yearOfPassing: [e.yearOfPassing],
          })
        ) ?? []
      ),
    });
  }
}