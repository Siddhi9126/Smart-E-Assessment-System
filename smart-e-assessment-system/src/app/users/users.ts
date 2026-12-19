
import {
  Component,
  OnInit,
  Inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {

  users: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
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

          this.users = response.students;

          console.log('Users loaded:', this.users);

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Users fetch error:', error);
          alert('Unable to fetch students!');
        }

      });
    }
  }
}
