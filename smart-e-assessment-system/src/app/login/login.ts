import {
  Component,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  constructor(
    private router: Router,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  loginUser() {

    if (!this.email || !this.password) {
      alert('Please enter email and password!');
      return;
    }

    this.http.post<any>(
      'https://smart-e-assessment-system.onrender.com/api/auth/login',
      {
        email: this.email.trim().toLowerCase(),
        password: this.password
      }
    ).subscribe({

      next: (response) => {

        if (response.user.role !== 'student') {
          alert('Please use Student Login!');
          return;
        }

        if (isPlatformBrowser(this.platformId)) {

          localStorage.setItem('token', response.token);

          localStorage.setItem(
            'user',
            JSON.stringify({
              ...response.user,
              fullName: response.user.name
            })
          );

        }

        alert('Login Successful!');

        this.email = '';
        this.password = '';

        this.router.navigate(['/assessment']);

      },

      error: (error) => {

        alert(
          error.error?.message ||
          'Invalid Email or Password!'
        );

      }

    });
  }
}