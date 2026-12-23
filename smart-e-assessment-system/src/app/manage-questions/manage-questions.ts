
import { Component, OnInit, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-manage-questions',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-questions.html',
  styleUrl: './manage-questions.css'
})
export class ManageQuestions implements OnInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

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
      q => q.assessmentName === this.assessmentName &&
           q.subject === this.subject
    );
  }

  changeSubject() {
    this.assessmentName = '';
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {

      this.assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );

      this.questions = JSON.parse(
        localStorage.getItem('questions') || '[]'
      );
    }
  }

  addQuestion() {

    if (!this.assessmentName || !this.question ||
        !this.option1 || !this.option2 ||
        !this.option3 || !this.option4 || !this.answer) {

      alert('Please fill all fields!');
      return;
    }

    const selectedAssessment = this.assessments.find(
      a => a.name === this.assessmentName &&
           a.subject === this.subject
    );

    if (!selectedAssessment) {
      alert('Please select a valid assessment!');
      return;
    }

    const existingQuestions = this.selectedAssessmentQuestions;

    if (existingQuestions.length >= 10) {
      alert('This assessment already has 10 questions!');
      return;
    }

    this.questions.push({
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
    });

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'questions',
        JSON.stringify(this.questions)
      );
    }

    alert('Question Added Successfully!');

    this.question = '';
    this.option1 = '';
    this.option2 = '';
    this.option3 = '';
    this.option4 = '';
    this.answer = '';
  }

  deleteQuestion(index: number) {

    const selectedQuestion = this.selectedAssessmentQuestions[index];

    if (!selectedQuestion) {
      return;
    }

    const actualIndex = this.questions.indexOf(selectedQuestion);

    if (actualIndex !== -1) {
      this.questions.splice(actualIndex, 1);
    }

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'questions',
        JSON.stringify(this.questions)
      );
    }
  }
}
