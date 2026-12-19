
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  registerUser() {

    if (!this.fullName || !this.email ||
        !this.password || !this.mobile) {
      alert('Please fill all fields!');
      return;
    }

    const users = JSON.parse(
      localStorage.getItem('users') || '[]'
    );

    const existingUser = users.find(
      (u: any) => u.email === this.email
    );

    if (existingUser) {
      alert('User already registered!');
      return;
    }

    const user = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      mobile: this.mobile
    };

    users.push(user);

    localStorage.setItem('users', JSON.stringify(users));

    localStorage.setItem('user', JSON.stringify(user));

    alert('Registration Successful!');

    this.fullName = '';
    this.email = '';
    this.password = '';
    this.mobile = '';
  }
}
