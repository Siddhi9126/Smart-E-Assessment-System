
import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef
} from '@angular/core';

import { Router } from '@angular/router';
import { isPlatformBrowser, DatePipe } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalUsers = 0;
  totalAssessments = 0;

  // Registered Students Data
  students: any[] = [];

  // Reports visibility
  showReports = false;
  selectedReport = '';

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
        'https://smart-e-assessment-system.onrender.com/api/admin/students',
        { headers }
      ).subscribe({

        next: (response) => {

          this.students = response.students || [];
          this.totalUsers = response.totalStudents;

          console.log('Students fetched:', this.students);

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

  // Main Reports Button
  toggleReports() {
    this.showReports = !this.showReports;
    this.selectedReport = '';
  }

  // Open Selected Report
  openReport(reportName: string) {
    this.selectedReport = reportName;
  }

  // Back to Reports
  closeReport() {
    this.selectedReport = '';
  }

  // Existing Functions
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
