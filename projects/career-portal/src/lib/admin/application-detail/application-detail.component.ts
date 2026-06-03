import { Component, OnDestroy, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subject, merge } from 'rxjs';
import { distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs/operators';
import {
  Application,
  ApplicationStatus,
  ApplicationStatusPatchPayload,
} from '../../shared/models/application.model';
import { ApplicationService } from '../../shared/services/application.service';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from '../../shared/auth/auth-config.token';
import { CareerAdminNavigationService } from '../../shared/services/career-admin-navigation.service';

@Component({
  selector: 'cp-application-detail',
  templateUrl: './application-detail.component.html',
})
export class ApplicationDetailComponent implements OnInit, OnDestroy {
  application$!: Observable<Application | undefined>;
  saving = false;
  /** Server message when PATCH /status fails (e.g. validation). */
  statusPatchError = '';
  statusPatchSuccess = '';
  adminNotes = '';
  showScheduleModal = false;
  scheduleSaving = false;
  scheduleError = '';
  scheduleForm!: FormGroup;

  private refetchApp = new Subject<string>();
  private successRedirectTimer: ReturnType<typeof setTimeout> | null = null;

  statuses: ApplicationStatus[] = [
    'submitted', 'under_review', 'shortlisted',
    'interview_scheduled', 'rejected', 'hired',
  ];

  interviewModes: string[] = ['Online', 'In-person'];

  constructor(
    private appService: ApplicationService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private careerNav: CareerAdminNavigationService,
    @Inject(CAREER_AUTH_CONFIG) private config: CareerAuthConfig,
  ) {
    this.scheduleForm = this.fb.group({
      interviewDate: ['', Validators.required],
      interviewTime: ['', Validators.required],
      interviewMode: ['Online', Validators.required],
      interviewLink: [''],
      interviewLocation: [''],
    });
  }

  ngOnInit(): void {
    const id$ = merge(
      this.route.paramMap.pipe(
        map((p) => p.get('id')),
        filter((id): id is string => !!id),
      ),
      this.refetchApp,
    ).pipe(distinctUntilChanged());

    this.application$ = id$.pipe(
      switchMap((id) => this.appService.getApplicationById(id)),
      tap((app) => {
        if (app) {
          this.adminNotes = app.adminNotes ?? '';
        }
      }),
    );
  }

  ngOnDestroy(): void {
    if (this.successRedirectTimer) {
      clearTimeout(this.successRedirectTimer);
      this.successRedirectTimer = null;
    }
  }

  getResumeUrl(resumeUrl: string | undefined): string {
    if (!resumeUrl) return '';
    if (resumeUrl.startsWith('http')) return resumeUrl;
    return `${this.config.apiUrl}${resumeUrl}`;
  }

  downloadResume(resumeUrl: string | undefined, fileName: string): void {
    if (!resumeUrl) return;

    const fullUrl = resumeUrl.startsWith('http')
      ? resumeUrl
      : `${this.config.apiUrl}${resumeUrl}`;

    fetch(fullUrl, {
      method: 'GET',
      mode: 'cors',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Download failed');
        return res.blob();
      })
      .then((blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = fileName + '.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch((err) => {
        console.error('Download failed:', err);
      });
  }

  updateStatus(id: string, status: ApplicationStatus): void {
    this.saving = true;
    this.statusPatchError = '';
    this.statusPatchSuccess = '';
    this.appService.updateStatus(id, status, this.adminNotes).subscribe({
      next: () => {
        this.saving = false;
        this.refetchApp.next(id);
      },
      error: (err: unknown) => {
        this.saving = false;
        this.statusPatchError = this.extractHttpErrorMessage(err);
        console.error('PATCH /api/applications/.../status failed', err);
        this.refetchApp.next(id);
      },
    });
  }

  private extractHttpErrorMessage(err: unknown): string {
    if (err && typeof err === 'object' && 'error' in err) {
      const inner = (err as { error?: unknown }).error;
      if (typeof inner === 'string' && inner.trim()) {
        return inner.length > 200 ? inner.slice(0, 200) + '…' : inner;
      }
      if (inner && typeof inner === 'object') {
        const o = inner as Record<string, unknown>;
        if (Array.isArray(o['message'])) {
          return (o['message'] as unknown[]).map(String).join(' ');
        }
        if (typeof o['message'] === 'string') {
          return o['message'];
        }
        if (typeof o['error'] === 'string') {
          return o['error'];
        }
      }
    }
    return 'Update failed. Open DevTools → Network → the failed PATCH → Response for details.';
  }

  openScheduleModal(app: Application): void {
    this.scheduleError = '';
    this.scheduleForm.reset({
      interviewDate: app.interviewDate ?? '',
      interviewTime: this.apiTimeToInputValue(app.interviewTime),
      interviewMode: app.interviewMode ?? 'Online',
      interviewLink: app.interviewLink ?? '',
      interviewLocation: app.interviewLocation ?? '',
    });
    this.applyModeValidators(this.scheduleForm.value.interviewMode);
    this.showScheduleModal = true;
  }

  closeScheduleModal(): void {
    this.showScheduleModal = false;
    this.scheduleError = '';
  }

  onInterviewModeChange(): void {
    this.applyModeValidators(this.scheduleForm.value.interviewMode);
  }

  private applyModeValidators(mode: string): void {
    const link = this.scheduleForm.get('interviewLink');
    const loc = this.scheduleForm.get('interviewLocation');
    if (!link || !loc) return;
    link.clearValidators();
    loc.clearValidators();
    if (mode === 'Online') {
      link.setValidators([Validators.required]);
    } else {
      loc.setValidators([Validators.required]);
    }
    link.updateValueAndValidity({ emitEvent: false });
    loc.updateValueAndValidity({ emitEvent: false });
  }

  submitScheduleInterview(appId: string): void {
    this.scheduleForm.markAllAsTouched();
    this.applyModeValidators(this.scheduleForm.value.interviewMode);
    if (this.scheduleForm.invalid) return;

    this.scheduleSaving = true;
    this.scheduleError = '';
    this.statusPatchSuccess = '';

    const v = this.scheduleForm.value;
    const mode = v.interviewMode as string;
    const body: ApplicationStatusPatchPayload = {
      status: 'interview_scheduled',
      interviewDate: v.interviewDate,
      interviewTime: this.formatTime12h(v.interviewTime),
      interviewMode: mode,
      interviewLink: mode === 'Online' ? (v.interviewLink ?? '').trim() : '',
      interviewLocation: mode === 'In-person' ? (v.interviewLocation ?? '').trim() : '',
    };
    if (this.adminNotes.trim()) {
      body.adminNotes = this.adminNotes.trim();
    }

    this.appService.patchApplicationStatus(appId, body).subscribe({
      next: () => {
        this.scheduleSaving = false;
        this.closeScheduleModal();
        this.showSuccessThenBack();
      },
      error: (err: unknown) => {
        this.scheduleSaving = false;
        this.scheduleError = this.extractHttpErrorMessage(err);
      },
    });
  }

  private showSuccessThenBack(): void {
    this.statusPatchSuccess = 'Interview scheduled. Email sent successfully.';
    if (this.successRedirectTimer) {
      clearTimeout(this.successRedirectTimer);
    }
    this.successRedirectTimer = setTimeout(() => {
      this.statusPatchSuccess = '';
      this.goBack();
    }, 1400);
  }

  /** Converts HTML time value (HH:mm) to e.g. "3:00 PM" for the API */
  formatTime12h(time24: string): string {
    if (!time24) return '';
    const parts = time24.split(':');
    const h = Number(parts[0]);
    const m = Number(parts[1] ?? 0);
    if (Number.isNaN(h)) return time24;
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  }

  /**
   * Best-effort: map stored API time string to input[type=time] (HH:mm).
   * If parsing fails, leaves empty so admin can re-enter.
   */
  private apiTimeToInputValue(apiTime: string | undefined): string {
    if (!apiTime) return '';
    const trimmed = apiTime.trim();
    const m = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    if (m && m[3]) {
      let hour = parseInt(m[1], 10);
      const minute = parseInt(m[2], 10);
      const ap = m[3].toUpperCase();
      if (ap === 'PM' && hour < 12) hour += 12;
      if (ap === 'AM' && hour === 12) hour = 0;
      return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    }
    if (/^\d{2}:\d{2}$/.test(trimmed)) return trimmed;
    return '';
  }

  goBack(): void {
    void this.careerNav.navigate(['applications']);
  }

  statusLabel(s: ApplicationStatus): string {
    return s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }
}
