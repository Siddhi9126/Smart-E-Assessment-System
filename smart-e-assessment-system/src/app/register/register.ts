import {
  Component,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  fullName = '';
  email = '';
  password = '';
  mobile = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  registerUser() {

    if (
      !this.fullName ||
      !this.email ||
      !this.password ||
      !this.mobile
    ) {
      alert('Please fill all fields!');
      return;
    }

    const userData = {
      name: this.fullName.trim(),
      email: this.email.trim().toLowerCase(),
      password: this.password,
      mobile: this.mobile.trim()
    };

    this.http.post<any>(
      'https://smart-e-assessment-system.onrender.com/api/auth/register',
      userData
    ).subscribe({

      next: (response) => {

        alert('Registration Successful! Please Login.');

        this.fullName = '';
        this.email = '';
        this.password = '';
        this.mobile = '';

        this.router.navigate(['/login']);

      },

      error: (error) => {

        alert(
          error.error?.message ||
          'Registration failed. Please try again.'
        );

      }

    });
  }
}