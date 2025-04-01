import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  errorMessage = '';
  constructor(private authService: AuthService, private router: Router) { }
  login( ) {
    const credentials = {
      'username': 'emilys',
      'password': 'emilyspass',
      'expiresInMins': 30, // optional, defaults to 60
    }
    this.authService.login(credentials).subscribe({
      next: () => this.router.navigate(['/home']),
      error: err => this.errorMessage = 'Invalid credentials'
    });
    this.router.navigate(['home']);
  }
  logout() {
    this.authService.logout();
  }
}
