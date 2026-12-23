
import {
  Component,
  OnDestroy,
  OnInit,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
    private cdr: ChangeDetectorRef,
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
      options: [
        'Platform independent',
        'Machine dependent',
        'Markup',
        'Assembly'
      ],
      answer: 'Platform independent'
    },
    {
      question: 'Which package is imported by default in Java?',
      options: [
        'java.util',
        'java.io',
        'java.lang',
        'java.net'
      ],
      answer: 'java.lang'
    }
  ];

  questions: any[] = [];
  selectedAnswers: string[] = [];

  timeLeft = 600;
  timer: ReturnType<typeof setInterval> | undefined;

  submitted = false;
  loading = false;

  private questionsApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/questions';

  private submissionApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/submissions';

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.subject =
      localStorage.getItem('selectedSubject') || 'Java';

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

    this.timeLeft =
      Number.isFinite(duration) && duration > 0
        ? duration * 60
        : 600;

    this.loadQuestions();
  }

  private getHeaders(): HttpHeaders {

    const token = localStorage.getItem('token') || '';

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  loadQuestions(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login again.');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.assessmentName) {
      alert('Assessment name not found. Please select an assessment again.');
      this.router.navigate(['/assessment']);
      return;
    }

    const isJava =
      this.subject.trim().toLowerCase() === 'java';

    // Java default questions immediately display
    if (isJava) {

      this.questions = [...this.defaultQuestions];

      this.selectedAnswers =
        new Array(this.questions.length).fill('');

      this.loading = false;

      this.cdr.detectChanges();

      this.startTimer();

    } else {

      this.loading = true;
      this.cdr.detectChanges();
    }

    this.http.get<any>(this.questionsApiUrl, {
      headers: this.getHeaders(),
      params: {
        assessmentName: this.assessmentName,
        subject: this.subject
      }
    }).subscribe({

      next: (response) => {

        const databaseQuestions = Array.isArray(response)
          ? response
          : response?.questions || [];

        if (isJava) {

          this.questions = [
            ...this.defaultQuestions,
            ...databaseQuestions
          ];

        } else {

          this.questions = databaseQuestions;
        }

        if (this.questions.length === 0) {

          this.loading = false;
          this.cdr.detectChanges();

          alert('No questions available for this assessment.');

          this.router.navigate(['/assessment']);

          return;
        }

        this.selectedAnswers =
          new Array(this.questions.length).fill('');

        this.loading = false;

        if (!this.timer) {
          this.startTimer();
        }

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Questions API Error:', error);

        this.loading = false;

        this.cdr.detectChanges();

        // Java default questions remain available if API fails
        if (isJava) {
          return;
        }

        alert(
          error.error?.message ||
          'Unable to load questions. Please try again.'
        );

        this.router.navigate(['/assessment']);
      }
    });
  }

  startTimer(): void {

    if (this.timer) {
      clearInterval(this.timer);
    }

    this.timer = setInterval(() => {

      if (this.submitted) {
        return;
      }

      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.cdr.detectChanges();
      } else {
        this.submitAssessment();
      }

    }, 1000);
  }

  get formattedTime(): string {

    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  submitAssessment(): void {

    if (this.submitted || this.loading) {
      return;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login again. Student login token not found.');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.assessmentName.trim()) {
      alert('Assessment name not found.');
      return;
    }

    if (this.questions.length === 0) {
      alert('No questions available.');
      return;
    }

    this.submitted = true;
    this.loading = true;

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }

    const score = this.questions.filter(
      (question, index) =>
        question.answer === this.selectedAnswers[index]
    ).length;

    const totalQuestions = this.questions.length;

    const submissionData = {
      assessmentName: this.assessmentName,
      subject: this.subject,
      score: score,
      totalQuestions: totalQuestions
    };

    this.http.post<any>(
      this.submissionApiUrl,
      submissionData,
      {
        headers: this.getHeaders()
      }
    ).subscribe({

      next: () => {

        localStorage.setItem('score', score.toString());

        localStorage.setItem(
          'totalQuestions',
          totalQuestions.toString()
        );

        this.loading = false;

        this.cdr.detectChanges();

        alert('Assessment submitted successfully!');

        this.router.navigate(['/result']);
      },

      error: (error) => {

        console.error('Submission Error:', error);

        this.loading = false;
        this.submitted = false;

        this.cdr.detectChanges();

        alert(
          error.error?.message ||
          'Assessment submission failed. Please try again.'
        );

        this.startTimer();
      }
    });
  }

  ngOnDestroy(): void {

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

}
