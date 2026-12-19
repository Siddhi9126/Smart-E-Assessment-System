import {
  Component,
  Inject,
  PLATFORM_ID,
  OnInit
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './result.html',
  styleUrl: './result.css'
})
export class Result implements OnInit {

  score = 0;
  totalQuestions = 10;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      this.score = Number(
        localStorage.getItem('score') || 0
      );

      this.totalQuestions = Number(
        localStorage.getItem('totalQuestions') || 10
      );

    }
  }

  get percentage() {
    return this.totalQuestions > 0
      ? Math.round((this.score / this.totalQuestions) * 100)
      : 0;
  }

  get performance() {
    if (this.percentage >= 80) return 'Excellent Performance!';
    if (this.percentage >= 60) return 'Good Performance!';
    if (this.percentage >= 40) return 'Average Performance!';
    return 'Needs Improvement!';
  }
}