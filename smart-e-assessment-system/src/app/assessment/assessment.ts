
import { Component, OnInit, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-assessment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './assessment.html',
  styleUrl: './assessment.css'
})
export class Assessment implements OnInit {

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  assessments: any[] = [];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );
    }
  }

  selectAssessment(assessment: any) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'selectedAssessmentName',
        assessment.name
      );

      localStorage.setItem(
        'selectedSubject',
        assessment.subject
      );
    }

    this.router.navigate(['/instructions']);
  }
}
