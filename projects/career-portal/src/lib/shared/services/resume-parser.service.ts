

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export abstract class ResumeParserService {
  abstract parse(file: File): Observable<any>;
}