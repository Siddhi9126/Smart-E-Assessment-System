
import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef
} from '@angular/core';

import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalUsers = 0;
  totalAssessments = 0;

  constructor(
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      const token = localStorage.getItem('token');

      if (!token) {
        alert('Please login first!');
        this.router.navigate(['/admin']);
        return;
      }

      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });

      this.http.get<any>(
        ''https://smart-e-assessment-system.onrender.com/api/admin/students'',
        { headers }
      ).subscribe({

        next: (response) => {

          this.totalUsers = response.totalStudents;

          console.log('Students fetched:', response.students);
          console.log('Total Users:', this.totalUsers);

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Students fetch error:', error);
        }

      });

      const assessments = JSON.parse(
        localStorage.getItem('assessments') || '[]'
      );

      this.totalAssessments = assessments.length;

      this.cdr.detectChanges();
    }
  }

  manageQuestions() {
    this.router.navigate(['/manage-questions']);
  }

  manageAssessments() {
    this.router.navigate(['/manage-assessments']);
  }

  viewUsers() {
    this.router.navigate(['/users']);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/admin']);
  }
}
