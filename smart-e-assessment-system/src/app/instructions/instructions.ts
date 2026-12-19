
import { Component, OnInit, Inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-instructions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './instructions.html',
  styleUrl: './instructions.css'
})
export class Instructions implements OnInit {

  duration = 10;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {

      const subject = localStorage.getItem('selectedSubject');

      const assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );

      const selectedAssessment = assessments.find(
        (a: any) => a.subject === subject
      );

      if (selectedAssessment) {
        this.duration = selectedAssessment.duration;
      }
    }
  }
}
