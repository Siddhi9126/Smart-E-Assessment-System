import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private router: Router) {}

  totalUsers = localStorage.getItem('user') ? 1 : 0;
  totalAssessments = 0;

  logout() {
    this.router.navigate(['/admin']);
  }
}