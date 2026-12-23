
import { Component, OnInit, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-manage-questions',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-questions.html',
  styleUrl: './manage-questions.css'
})
export class ManageQuestions implements OnInit {

  private apiUrl =
    'https://smart-e-assessment-system.onrender.com/api/questions';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  assessments: any[] = [];
  assessmentName = '';

  subjects = ['Java', 'Angular', 'ReactJs', 'MongoDB', 'SQL', 'CSS'];

  subject = 'Java';

  question = '';
  option1 = '';
  option2 = '';
  option3 = '';
  option4 = '';
  answer = '';

  questions: any[] = [];

  get filteredAssessments() {
    return this.assessments.filter(
      a => a.subject === this.subject
    );
  }

  get selectedAssessmentQuestions() {
    return this.questions.filter(
      q =>
        q.assessmentName === this.assessmentName &&
        q.subject === this.subject
    );
  }

  private getHeaders() {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {

      this.assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );

      this.loadQuestions();
    }
  }

  loadQuestions() {
    this.http.get<any>(
      this.apiUrl,
      { headers: this.getHeaders() }
    ).subscribe({

      next: (response) => {
        this.questions = response.questions || [];
        console.log('Questions Loaded:', this.questions.length);
      },

      error: (error) => {
        console.error('Questions Loading Error:', error);
        alert(
          error.error?.message ||
          'Unable to load questions!'
        );
      }
    });
  }

  changeSubject() {
    this.assessmentName = '';
  }

  addQuestion() {

    if (!this.assessmentName || !this.question ||
        !this.option1 || !this.option2 ||
        !this.option3 || !this.option4 || !this.answer) {

      alert('Please fill all fields!');
      return;
    }

    const selectedAssessment = this.assessments.find(
      a =>
        a.name === this.assessmentName &&
        a.subject === this.subject
    );

    if (!selectedAssessment) {
      alert('Please select a valid assessment!');
      return;
    }

    if (this.selectedAssessmentQuestions.length >= 10) {
      alert('This assessment already has 10 questions!');
      return;
    }

    const newQuestion = {
      assessmentName: this.assessmentName,
      subject: this.subject,
      question: this.question,
      options: [
        this.option1,
        this.option2,
        this.option3,
        this.option4
      ],
      answer: this.answer
    };

    this.http.post<any>(
      this.apiUrl,
      newQuestion,
      { headers: this.getHeaders() }
    ).subscribe({

      next: (response) => {

        this.questions.push(response.question);

        alert('Question Added Successfully!');

        this.question = '';
        this.option1 = '';
        this.option2 = '';
        this.option3 = '';
        this.option4 = '';
        this.answer = '';
      },

      error: (error) => {
        alert(
          error.error?.message ||
          'Unable to add question!'
        );
      }
    });
  }

  deleteQuestion(index: number) {

    const selectedQuestion =
      this.selectedAssessmentQuestions[index];

    if (!selectedQuestion) {
      return;
    }

    if (!selectedQuestion._id) {
      alert('Question ID not found!');
      return;
    }

    if (!confirm('Are you sure you want to delete this question?')) {
      return;
    }

    this.http.delete<any>(
      `${this.apiUrl}/${selectedQuestion._id}`,
      { headers: this.getHeaders() }
    ).subscribe({

      next: () => {

        this.questions = this.questions.filter(
          q => q._id !== selectedQuestion._id
        );

        alert('Question Deleted Successfully!');
      },

      error: (error) => {
        alert(
          error.error?.message ||
          'Unable to delete question!'
        );
      }
    });
  }
}
