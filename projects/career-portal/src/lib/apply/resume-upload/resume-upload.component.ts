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
    // #region agent log
    fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H1',location:'resume-upload.component.ts:skipUpload',message:'navigate skipUpload',data:{commands:['jobs',this.jobId,'apply','form'],jobId:this.jobId},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    this.router.navigate(['jobs', this.jobId, 'apply', 'form'], {
      state: { jobId: this.jobId, applicant: {} },
    }).then(ok => {
      // #region agent log
      fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H1',location:'resume-upload.component.ts:skipUpload-then',message:'navigate result',data:{navigationSucceeded:ok},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
    });
  }

  private processFile(file: File): void {
    this.parsing = true;
    this.error = '';
    this.resumeParser.parse(file).subscribe({
      next: result => {
        this.parsing = false;
        // #region agent log
        fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H1',location:'resume-upload.component.ts:parse-next',message:'navigate after parse',data:{commands:['jobs',this.jobId,'apply','form'],hasExtracted:!!result?.extracted,fileName:file?.name},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
        this.router.navigate(['jobs', this.jobId, 'apply', 'form'], {
          state: {
            jobId: this.jobId,
            applicant: { ...result.extracted, resumeFile: file },
          },
        }).then(ok => {
          // #region agent log
          fetch('http://127.0.0.1:7733/ingest/0f69e2c1-3d46-4f1c-8202-5fd142567e69',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'064a78'},body:JSON.stringify({sessionId:'064a78',runId:'pre-fix',hypothesisId:'H1',location:'resume-upload.component.ts:parse-next-then',message:'navigate after parse result',data:{navigationSucceeded:ok},timestamp:Date.now()})}).catch(()=>{});
          // #endregion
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