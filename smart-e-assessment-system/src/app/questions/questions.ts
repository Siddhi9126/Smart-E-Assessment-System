
import { Component, OnDestroy, OnInit, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-questions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './questions.html',
  styleUrl: './questions.css'
})
export class Questions implements OnInit, OnDestroy {

  constructor(
    private router: Router,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  subject = 'Java';
  assessmentName = '';

  defaultQuestions = [
    {
      question: 'Which of the following is a programming language?',
      options: ['HTML', 'Java', 'CSS', 'XML'],
      answer: 'Java'
    },
    {
      question: 'Who developed Java?',
      options: ['Microsoft', 'Google', 'James Gosling', 'Apple'],
      answer: 'James Gosling'
    },
    {
      question: 'Which keyword is used to create a class in Java?',
      options: ['class', 'define', 'struct', 'new'],
      answer: 'class'
    },
    {
      question: 'Which method is the entry point of Java?',
      options: ['start()', 'main()', 'run()', 'init()'],
      answer: 'main()'
    },
    {
      question: 'Which data type stores true or false?',
      options: ['int', 'char', 'boolean', 'float'],
      answer: 'boolean'
    },
    {
      question: 'Which symbol ends a Java statement?',
      options: [':', '.', ';', ','],
      answer: ';'
    },
    {
      question: 'Which operator is used for addition?',
      options: ['-', '*', '+', '/'],
      answer: '+'
    },
    {
      question: 'Which keyword creates an object?',
      options: ['class', 'new', 'this', 'void'],
      answer: 'new'
    },
    {
      question: 'Java is a ______ language.',
      options: ['Platform independent', 'Machine dependent', 'Markup', 'Assembly'],
      answer: 'Platform independent'
    },
    {
      question: 'Which package is imported by default in Java?',
      options: ['java.util', 'java.io', 'java.lang', 'java.net'],
      answer: 'java.lang'
    }
  ];

  questions: any[] = [];
  selectedAnswers: string[] = [];
  timeLeft = 600;
  timer: ReturnType<typeof setInterval> | undefined;
  submitted = false;

  private submissionApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/submissions';

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {

      this.subject = localStorage.getItem('selectedSubject') || 'Java';

      this.assessmentName =
        localStorage.getItem('selectedAssessmentName') || '';

      const assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );

      const selectedAssessment = assessments.find(
        (a: any) => a.name === this.assessmentName
      );

      const duration = selectedAssessment
        ? Number(selectedAssessment.duration)
        : 10;

      this.timeLeft = duration * 60;

      const adminQuestions = JSON.parse(
        localStorage.getItem('questions') || '[]'
      );

      const assessmentQuestions = adminQuestions.filter(
        (q: any) =>
          q.assessmentName === this.assessmentName &&
          q.subject === this.subject
      );

      // Default Java Questions + Admin Questions
      if (this.subject === 'Java') {
        this.questions = [
          ...this.defaultQuestions,
          ...assessmentQuestions
        ];
      } else {
        this.questions = assessmentQuestions;
      }

      this.selectedAnswers = new Array(this.questions.length).fill('');

      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
        } else {
          this.submitAssessment();
        }
      }, 1000);
    }
  }

  get formattedTime() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  submitAssessment() {
    if (this.submitted) return;

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login again. Student login token not found.');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.assessmentName.trim()) {
      alert('Assessment name not found. Please select an assessment again.');
      return;
    }

    if (this.questions.length === 0) {
      alert('No questions available for this assessment.');
      return;
    }

    this.submitted = true;

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }

    const score = this.questions.filter(
      (q, i) => q.answer === this.selectedAnswers[i]
    ).length;

    const totalQuestions = this.questions.length;

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const submissionData = {
      assessmentName: this.assessmentName,
      subject: this.subject,
      score: score,
      totalQuestions: totalQuestions
    };

    this.http.post<any>(
      this.submissionApiUrl,
      submissionData,
      { headers }
    ).subscribe({

      next: (response) => {

        localStorage.setItem('score', score.toString());

        localStorage.setItem(
          'totalQuestions',
          totalQuestions.toString()
        );

        alert('Assessment submitted successfully!');

        this.router.navigate(['/result']);
      },

      error: (error) => {

        console.error('Submission Error:', error);

        this.submitted = false;

        alert(
          error.error?.message ||
          'Assessment submission failed. Please try again.'
        );

        // Restart timer if submission failed
        if (!this.timer) {
          this.timer = setInterval(() => {
            if (this.timeLeft > 0) {
              this.timeLeft--;
            } else {
              this.submitAssessment();
            }
          }, 1000);
        }
      }
    });
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}
