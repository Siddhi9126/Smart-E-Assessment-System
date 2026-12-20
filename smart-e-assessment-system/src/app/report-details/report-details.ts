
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
import { forkJoin } from 'rxjs';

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

  loading = false;
  errorMessage = '';
  searchTerm = '';

  private studentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/admin/students';

  private demoStudentApiUrl =
    'https://smart-e-assessment-system.onrender.com/api/demo-students';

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

      if (this.reportName === 'registered-users') {
        this.loadRegisteredUsers();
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

    forkJoin({
      actual: this.http.get<any>(this.studentApiUrl, { headers }),
      demo: this.http.get<any>(this.demoStudentApiUrl, { headers })
    }).subscribe({

      next: (response) => {

        const actualStudents = Array.isArray(response.actual)
          ? response.actual
          : response.actual?.students || [];

        const demoStudents = Array.isArray(response.demo)
          ? response.demo
          : response.demo?.students || [];

        const actualRecords = actualStudents.map((student: any) => ({
          ...student,
          recordType: 'actual'
        }));

        const demoRecords = demoStudents.map((student: any) => ({
          ...student,
          recordType: 'demo'
        }));

        this.students = [...actualRecords, ...demoRecords];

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

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
    this.applySearch();
  }

  applySearch(): void {

    const search = this.searchTerm.toLowerCase().trim();

    if (!search) {
      this.filteredStudents = [...this.students];
      return;
    }

    this.filteredStudents = this.students.filter(student =>
      (student.name || '').toLowerCase().includes(search) ||
      (student.email || '').toLowerCase().includes(search) ||
      (student.mobile || '').toLowerCase().includes(search) ||
      (student.recordType || '').toLowerCase().includes(search)
    );
  }

  goBack(): void {
    this.router.navigate(['/reports-dashboard']);
  }
}
