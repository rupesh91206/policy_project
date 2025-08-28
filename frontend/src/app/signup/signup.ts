import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  username = '';
  password = '';
  confirmPassword = '';
  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    this.authService.signup(this.username, this.password).subscribe({
      next: (res) => {
        alert('Signup successful');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert('Signup failed');
      }
    });
  }
}
