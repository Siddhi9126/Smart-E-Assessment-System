import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reports-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './reports-dashboard.html',
  styleUrl: './reports-dashboard.css'
})
export class ReportsDashboard {

  constructor(private router: Router) {}

  openReport(reportName: string) {
    this.router.navigate(['/reports', reportName]);
  }
}