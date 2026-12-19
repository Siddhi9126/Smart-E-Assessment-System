
import {
  Component,
  OnInit,
  Inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-manage-assessments',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './manage-assessments.html',
  styleUrl: './manage-assessments.css'
})
export class ManageAssessments implements OnInit {

  private apiUrl = 'https://smart-e-assessment-system.onrender.com/api/assessments';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  assessmentName = '';
  subject = 'Java';
  duration = 30;

  subjects = ['Java', 'Angular', 'ReactJs', 'MongoDB', 'SQL', 'CSS'];

  assessments: any[] = [];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadAssessments();
    }
  }

  // Load Assessments from MongoDB
  loadAssessments() {

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login as Admin first!');
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.get<any>(this.apiUrl, { headers }).subscribe({

      next: (response) => {
        this.assessments = response.assessments || [];

        localStorage.setItem(
          'assessments',
          JSON.stringify(this.assessments)
        );
      },

      error: (error) => {
        console.error('Assessment fetch error:', error);
        alert(
          error.error?.message ||
          'Unable to load assessments!'
        );
      }

    });
  }

  // Add Assessment to MongoDB
  addAssessment() {

    if (!this.assessmentName.trim() || !this.duration || this.duration <= 0) {
      alert('Please fill all fields!');
      return;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login as Admin first!');
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    const assessmentData = {
      name: this.assessmentName.trim(),
      subject: this.subject,
      duration: this.duration
    };

    this.http.post<any>(
      this.apiUrl,
      assessmentData,
      { headers }
    ).subscribe({

      next: (response) => {

        alert('Assessment Added Successfully!');

        this.assessmentName = '';
        this.subject = 'Java';
        this.duration = 30;

        this.loadAssessments();
      },

      error: (error) => {
        console.error('Assessment add error:', error);
        alert(
          error.error?.message ||
          'Unable to add assessment!'
        );
      }

    });
  }

  // Delete Assessment from MongoDB
  deleteAssessment(index: number) {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const assessment = this.assessments[index];

    if (!assessment?._id) {
      alert('Assessment ID not found!');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login as Admin first!');
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.delete<any>(
      `${this.apiUrl}/${assessment._id}`,
      { headers }
    ).subscribe({

      next: () => {
        alert('Assessment Deleted Successfully!');
        this.loadAssessments();
      },

      error: (error) => {
        console.error('Assessment delete error:', error);
        alert(
          error.error?.message ||
          'Unable to delete assessment!'
        );
      }

    });
  }
}
