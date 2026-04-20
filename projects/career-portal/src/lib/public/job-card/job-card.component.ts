import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Job } from '../../shared/models/job.model';

@Component({
  selector: 'cp-job-card',
  templateUrl: './job-card.component.html',
  styleUrls: ['./job-card.component.css']
})
export class JobCardComponent {
  @Input() job!: Job;

  constructor(private router: Router) {}

  viewDetail(): void {
    if (!this.job?.id) return;   
    this.router.navigate(['jobs', this.job.id]);
  }
}