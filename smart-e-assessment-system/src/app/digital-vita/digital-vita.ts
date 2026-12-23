
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-digital-vita',
  standalone: true,
  imports: [],
  templateUrl: './digital-vita.html',
  styleUrl: './digital-vita.css'
})
export class DigitalVita {

  constructor(private router: Router) {}

  goNext() {
    this.router.navigate(['/choose-login']);
  }

}
