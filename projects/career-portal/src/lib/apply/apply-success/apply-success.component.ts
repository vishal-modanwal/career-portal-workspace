import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'cp-apply-success',
  templateUrl: './apply-success.component.html',
})
export class ApplySuccessComponent implements OnInit {
  jobId!: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.jobId = this.route.snapshot.paramMap.get('id')!;
  }

  browseMoreJobs(): void {
    this.router.navigate(['jobs']);
  }
}
