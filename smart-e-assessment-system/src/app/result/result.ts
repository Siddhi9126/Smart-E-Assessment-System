
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './result.html',
  styleUrl: './result.css'
})
export class Result {

  score = Number(localStorage.getItem('score') || 0);
  totalQuestions = Number(localStorage.getItem('totalQuestions') || 10);

  get percentage() {
    return Math.round((this.score / this.totalQuestions) * 100);
  }

  get performance() {
    if (this.percentage >= 80) return 'Excellent Performance!';
    if (this.percentage >= 60) return 'Good Performance!';
    if (this.percentage >= 40) return 'Average Performance!';
    return 'Needs Improvement!';
  }
}
