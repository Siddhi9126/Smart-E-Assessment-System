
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

  scoreReports: any[] = [];
  filteredScoreReports: any[] = [];

  certificates: any[] = [];
  filteredCertificates: any[] = [];

  feedbacks: any[] = [];
  filteredFeedbacks: any[] = [];

  loading = false;
  errorMessage = '';
  searchTerm = '';

  private studentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/admin/students';

  private assessmentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/assessments';

  // Student Data API - Live Backend
  private studentDataApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/student-data';

  private scoreReportsApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/submissions';

  private certificateApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/admin/certificates';

  // Feedback API - Live Backend
  private feedbackApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/feedback';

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

      if (this.reportName === 'certificate-details') {
        this.loadCertificates();
      }

      if (this.reportName === 'feedback-details') {
        this.loadFeedback();
      }

      this.cdr.detectChanges();
    });
  }

  // Load Registered Users
  loadRegisteredUsers(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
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
            : 'Unable to load student records.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Assessments
  loadAssessments(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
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

        this.errorMessage = 'Unable to load assessment records.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Student Data
  loadStudentData(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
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
            : 'Unable to load Student Data records.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Score Reports
  loadScoreReports(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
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

        this.errorMessage = 'Unable to load Score Reports.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Certificate Details
  loadCertificates(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.certificateApiUrl, { headers }).subscribe({

      next: (response) => {

        this.certificates = response?.certificates || [];

        this.certificates.sort((a, b) =>
          new Date(b.issueDate || 0).getTime() -
          new Date(a.issueDate || 0).getTime()
        );

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Certificate API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load Certificate Details.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Load Feedback Details
  loadFeedback(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      this.errorMessage = 'Please login as Admin first.';
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.feedbackApiUrl, { headers }).subscribe({

      next: (response) => {

        this.feedbacks = response?.feedbacks || [];

        this.applySearch();

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Feedback API Error:', error);

        this.errorMessage =
          error.status === 401 || error.status === 403
            ? 'Admin login expired. Please login again.'
            : 'Unable to load Feedback Details.';

        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Search
  onSearch(event: Event): void {

    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;

    this.applySearch();
  }

  applySearch(): void {

    const search = this.searchTerm.toLowerCase().trim();

    if (this.reportName === 'assessment-details') {

      this.filteredAssessments = !search
        ? [...this.assessments]
        : this.assessments.filter(assessment =>
            (assessment.name || '').toLowerCase().includes(search) ||
            (assessment.subject || '').toLowerCase().includes(search) ||
            String(assessment.duration || '').includes(search)
          );

      return;
    }

    if (this.reportName === 'student-data') {

      this.filteredStudentData = !search
        ? [...this.studentData]
        : this.studentData.filter(student =>
            (student.name || '').toLowerCase().includes(search) ||
            (student.email || '').toLowerCase().includes(search) ||
            (student.assessmentName || '').toLowerCase().includes(search) ||
            (student.assessmentStatus || '').toLowerCase().includes(search)
          );

      return;
    }

    if (this.reportName === 'score-reports') {

      this.filteredScoreReports = !search
        ? [...this.scoreReports]
        : this.scoreReports.filter(report =>
            (report.studentName || '').toLowerCase().includes(search) ||
            (report.studentEmail || '').toLowerCase().includes(search) ||
            (report.assessmentName || '').toLowerCase().includes(search) ||
            (report.subject || '').toLowerCase().includes(search) ||
            String(report.score ?? '').includes(search) ||
            String(report.percentage ?? '').includes(search)
          );

      return;
    }

    if (this.reportName === 'certificate-details') {

      this.filteredCertificates = !search
        ? [...this.certificates]
        : this.certificates.filter(certificate =>
            (certificate.name || '').toLowerCase().includes(search) ||
            (certificate.assessmentName || '').toLowerCase().includes(search) ||
            (certificate.certificateNo || '').toLowerCase().includes(search)
          );

      return;
    }

    if (this.reportName === 'feedback-details') {

      this.filteredFeedbacks = !search
        ? [...this.feedbacks]
        : this.feedbacks.filter(feedback =>
            (feedback.name || '').toLowerCase().includes(search) ||
            (feedback.assessmentName || '').toLowerCase().includes(search) ||
            (feedback.comments || '').toLowerCase().includes(search) ||
            String(feedback.rating ?? '').includes(search)
          );

      return;
    }

    this.filteredStudents = !search
      ? [...this.students]
      : this.students.filter(student =>
          (student.name || '').toLowerCase().includes(search) ||
          (student.email || '').toLowerCase().includes(search) ||
          (student.mobile || '').toLowerCase().includes(search)
        );
  }

  goBack(): void {
    this.router.navigate(['/reports-dashboard']);
  }
}
