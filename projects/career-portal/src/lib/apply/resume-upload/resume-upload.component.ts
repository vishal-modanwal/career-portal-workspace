import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResumeParserService } from '../../shared/services/resume-parser.service';
import { Applicant } from '../../shared/models/application.model';

@Component({
  selector: 'cp-resume-upload',
  templateUrl: './resume-upload.component.html',
})
export class ResumeUploadComponent implements OnInit {
  jobId!: string;
  dragOver = false;
  parsing = false;
  error = '';
  acceptedTypes = ['.pdf', '.txt', 'application/pdf', 'text/plain'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private resumeParser: ResumeParserService,
  ) {}

  ngOnInit(): void {
    this.jobId = this.route.snapshot.paramMap.get('id')!;
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = true;
  }

  onDragLeave(): void {
    this.dragOver = false;
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.processFile(file);
  }

  onFileSelect(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.processFile(file);
  }

  skipUpload(): void {
    this.router.navigate(['jobs', this.jobId, 'apply', 'form'], {
      state: { jobId: this.jobId, applicant: {} },
    });
  }

  private processFile(file: File): void {
    this.parsing = true;
    this.error = '';
    this.resumeParser.parseFile(file).subscribe({
      next: result => {
        this.parsing = false;
        this.router.navigate(['jobs', this.jobId, 'apply', 'form'], {
          state: {
            jobId: this.jobId,
            applicant: { ...result.extracted, resumeFile: file },
          },
        });
      },
      error: () => {
        this.parsing = false;
        this.error = 'Could not parse resume. Please fill in details manually.';
        this.skipUpload();
      },
    });
  }
}