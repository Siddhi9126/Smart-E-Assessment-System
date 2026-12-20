
import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser, DatePipe } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-report-details',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './report-details.html',
  styleUrl: './report-details.css'
})
export class ReportDetails implements OnInit {

  reportName = '';
  reportTitle = '';

  students: any[] = [];
  filteredStudents: any[] = [];

  assessments: any[] = [];
  filteredAssessments: any[] = [];

  studentData: any[] = [];
  filteredStudentData: any[] = [];

  // Score Reports Data
  scoreReports: any[] = [];
  filteredScoreReports: any[] = [];

  loading = false;
  errorMessage = '';
  searchTerm = '';

  // Correct Backend API URLs
  private studentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/admin/students';

  private assessmentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/assessments';

  private studentDataApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/student-data';

  private scoreReportsApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/submissions';

  private reportTitles: { [key: string]: string } = {
    'registered-users': 'Registered Users',
    'contact-details': 'Contact Details of Users',
    'assessment-details': 'Assessment Details',
    'student-data': 'Student Data',
    'score-reports': 'Score Reports Data',
    'certificate-details': 'Certificate Details',
    'feedback-details': 'Feedback Details'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {

      this.reportName = params.get('reportName') || '';

      this.reportTitle =
        this.reportTitles[this.reportName] || 'Report Not Found';

      this.searchTerm = '';
      this.errorMessage = '';

      if (
        this.reportName === 'registered-users' ||
        this.reportName === 'contact-details'
      ) {
        this.loadRegisteredUsers();
      }

      if (this.reportName === 'assessment-details') {
        this.loadAssessments();
      }

      if (this.reportName === 'student-data') {
        this.loadStudentData();
      }

      if (this.reportName === 'score-reports') {
        this.loadScoreReports();
      }

      this.cdr.detectChanges();
    });
  }

  loadRegisteredUsers(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.studentApiUrl, { headers }).subscribe({

      next: (response) => {

        const actualStudents = Array.isArray(response)
          ? response
          : response?.students || [];

        this.students = [...actualStudents];

        this.students.sort((a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        );

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Registered Users API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load student records. Check backend deployment and API routes.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadAssessments(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.assessmentApiUrl, { headers }).subscribe({

      next: (response) => {

        this.assessments = response?.assessments || [];

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Assessment API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load assessment records.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadStudentData(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.studentDataApiUrl, { headers }).subscribe({

      next: (response) => {

        this.studentData = response?.students || [];

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Student Data API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load Student Data records. Check backend deployment and API routes.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Score Reports Data
  loadScoreReports(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.scoreReportsApiUrl, { headers }).subscribe({

      next: (response) => {

        this.scoreReports = response?.submissions || [];

        this.scoreReports.sort((a, b) =>
          new Date(b.submittedAt || 0).getTime() -
          new Date(a.submittedAt || 0).getTime()
        );

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Score Reports API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load Score Reports. Check backend deployment and API routes.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applySearch();
  }

  applySearch(): void {

    const search = this.searchTerm.toLowerCase().trim();

    if (this.reportName === 'assessment-details') {

      if (!search) {
        this.filteredAssessments = [...this.assessments];
        return;
      }

      this.filteredAssessments = this.assessments.filter(assessment =>
        (assessment.name || '').toLowerCase().includes(search) ||
        (assessment.subject || '').toLowerCase().includes(search) ||
        String(assessment.duration || '').includes(search)
      );

      return;
    }

    if (this.reportName === 'student-data') {

      if (!search) {
        this.filteredStudentData = [...this.studentData];
        return;
      }

      this.filteredStudentData = this.studentData.filter(student =>
        (student.name || '').toLowerCase().includes(search) ||
        (student.email || '').toLowerCase().includes(search) ||
        (student.assessmentName || '').toLowerCase().includes(search) ||
        (student.assessmentStatus || '').toLowerCase().includes(search)
      );

      return;
    }

    if (this.reportName === 'score-reports') {

      if (!search) {
        this.filteredScoreReports = [...this.scoreReports];
        return;
      }

      this.filteredScoreReports = this.scoreReports.filter(report =>
        (report.studentName || '').toLowerCase().includes(search) ||
        (report.studentEmail || '').toLowerCase().includes(search) ||
        (report.assessmentName || '').toLowerCase().includes(search) ||
        (report.subject || '').toLowerCase().includes(search) ||
        String(report.score ?? '').includes(search) ||
        String(report.percentage ?? '').includes(search)
      );

      return;
    }

    if (!search) {
      this.filteredStudents = [...this.students];
      return;
    }

    this.filteredStudents = this.students.filter(student =>
      (student.name || '').toLowerCase().includes(search) ||
      (student.email || '').toLowerCase().includes(search) ||
      (student.mobile || '').toLowerCase().includes(search)
    );
  }

  goBack(): void {
    this.router.navigate(['/reports-dashboard']);
  }
}
