import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { Applicant, Education } from '../models/application.model';

export interface ParsedResume {
  rawText: string;
  extracted: Partial<Applicant>;
}

@Injectable({ providedIn: 'root' })
export class ResumeParserService {

  parseFile(file: File): Observable<ParsedResume> {
    return from(this.readFile(file));
  }

  private async readFile(file: File): Promise<ParsedResume> {
    const rawText = await this.extractText(file);
    return {
      rawText,
      extracted: this.extractFields(rawText),
    };
  }

  private extractText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      if (file.type === 'text/plain') {
        // .txt resume — read directly
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(file);
      } else {
        // .pdf — we can't parse without pdfjs
        // return filename + type as placeholder text
        // swap this out when backend API is ready
        resolve(`Resume file: ${file.name}\nType: ${file.type}\nSize: ${file.size} bytes`);
      }
    });
  }

  private extractFields(text: string): Partial<Applicant> {
    return {
      firstName:       this.extractFirstName(text),
      lastName:        this.extractLastName(text),
      email:           this.extractEmail(text),
      phone:           this.extractPhone(text),
      skills:          this.extractSkills(text),
      totalExperience: this.extractExperience(text),
      education:       this.extractEducation(text),
    };
  }

  private extractEmail(text: string): string {
    const match = text.match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/);
    return match?.[0] ?? '';
  }

  private extractPhone(text: string): string {
    const match = text.match(
      /(\+91[\-\s]?)?[6-9]\d{9}|(\+\d{1,3}[\-\s]?)?\(?\d{3}\)?[\-\s]?\d{3}[\-\s]?\d{4}/
    );
    return match?.[0]?.trim() ?? '';
  }

  private extractFirstName(text: string): string {
    const line = text.split('\n').map(l => l.trim()).find(Boolean) ?? '';
    return line.split(/\s+/)[0] ?? '';
  }

  private extractLastName(text: string): string {
    const line = text.split('\n').map(l => l.trim()).find(Boolean) ?? '';
    const parts = line.split(/\s+/);
    return parts.length > 1 ? parts[parts.length - 1] : '';
  }

  private extractSkills(text: string): string[] {
    const KNOWN_SKILLS = [
      'Angular', 'React', 'Vue', 'TypeScript', 'JavaScript',
      'Node.js', 'Express', 'Python', 'Django', 'Java', 'Spring',
      'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'Kubernetes',
      'AWS', 'Azure', 'GCP', 'Git', 'RxJS', 'NgRx', 'Redux',
      'Figma', 'Tailwind', 'SCSS', 'HTML', 'CSS', 'REST', 'GraphQL',
    ];
    return KNOWN_SKILLS.filter(skill =>
      new RegExp(`\\b${skill}\\b`, 'i').test(text)
    );
  }

  private extractExperience(text: string): number {
    const match = text.match(/(\d+)\+?\s*years?\s*(of\s+)?(experience)?/i);
    return match ? parseInt(match[1], 10) : 0;
  }

  private extractEducation(text: string): Education[] {
    const education: Education[] = [];
    const patterns = [
      /\b(B\.?Tech|Bachelor of Technology)\b/i,
      /\b(M\.?Tech|Master of Technology)\b/i,
      /\b(B\.?E|Bachelor of Engineering)\b/i,
      /\b(MCA|Master of Computer Applications)\b/i,
      /\b(BCA|Bachelor of Computer Applications)\b/i,
      /\b(B\.?Sc|Bachelor of Science)\b/i,
      /\b(MBA|Master of Business Administration)\b/i,
    ];
    patterns.forEach(pattern => {
      if (pattern.test(text)) {
        const yearMatch = text.match(/20\d{2}/);
        education.push({
          degree: text.match(pattern)?.[0] ?? '',
          institution: '',
          yearOfPassing: yearMatch ? parseInt(yearMatch[0], 10) : 0,
        });
      }
    });
    return education;
  }

  
}