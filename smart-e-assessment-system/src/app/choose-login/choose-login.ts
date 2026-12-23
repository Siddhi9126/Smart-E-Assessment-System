
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-choose-login',
  standalone: true,
  imports: [],
  templateUrl: './choose-login.html',
  styleUrl: './choose-login.css'
})
export class ChooseLogin {

  constructor(private router: Router) {}

  goToUserLogin() {
    this.router.navigate(['/login']);
  }

  goToAdminLogin() {
    this.router.navigate(['/admin']);
  }

}
