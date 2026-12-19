
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  adminLogin() {
    this.http.post<any>(
      'https://smart-e-assessment-system.onrender.com/api/auth/login',
      {
        email: this.email,
        password: this.password
      }
    ).subscribe({
      next: (response) => {

        if (response.user.role !== 'admin') {
          alert('Only Admin can login!');
          return;
        }

        localStorage.setItem('token', response.token);

        alert('Admin Login Successful!');

        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        alert(error.error?.message || 'Login Failed!');
      }
    });
  }
}
