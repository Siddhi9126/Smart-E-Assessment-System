
import { Component, OnInit, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-manage-assessments',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-assessments.html',
  styleUrl: './manage-assessments.css'
})
export class ManageAssessments implements OnInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  assessmentName = '';
  subject = 'Java';
  duration = 30;

  subjects = ['Java', 'Angular', 'ReactJs', 'MongoDB', 'SQL', 'CSS'];

  assessments: any[] = [];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );
    }
  }

  addAssessment() {
    if (!this.assessmentName.trim() || this.duration <= 0) {
      alert('Please fill all fields!');
      return;
    }

    this.assessments.push({
      name: this.assessmentName.trim(),
      subject: this.subject,
      duration: this.duration
    });

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'assessments',
        JSON.stringify(this.assessments)
      );
    }

    alert('Assessment Added Successfully!');

    this.assessmentName = '';
    this.subject = 'Java';
    this.duration = 30;
  }

  deleteAssessment(index: number) {
    this.assessments.splice(index, 1);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'assessments',
        JSON.stringify(this.assessments)
      );
    }
  }
}
