import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../core/services/auth.service';
import { LoginRequest } from '../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginData: LoginRequest = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {

    this.authService.login(this.loginData)
      .subscribe({

        next: (token) => {

          localStorage.setItem(
            'token',
            token
          );

          alert('Login Successful');

          this.router.navigate(
            ['/dashboard']
          );
        },

        error: () => {

          alert(
            'Invalid Email or Password'
          );
        }
      });
  }
}