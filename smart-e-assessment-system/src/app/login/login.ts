
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}

  loginUser() {

    const users = JSON.parse(
      localStorage.getItem('users') || '[]'
    );

    const user = users.find(
      (u: any) =>
        u.email === this.email &&
        u.password === this.password
    );

    if (user) {

      localStorage.setItem('user', JSON.stringify(user));

      alert('Login Successful!');

      this.router.navigate(['/assessment']);

    } else {

      alert('Invalid Email or Password! Please Register First.');

    }
  }
}
