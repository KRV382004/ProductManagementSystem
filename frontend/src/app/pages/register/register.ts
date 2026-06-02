import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    this.registerForm = this.fb.group({

      name: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        Validators.required
      ],

      confirmPassword: [
        '',
        Validators.required
      ]
    });
  }

  onRegister() {

    if (this.registerForm.invalid) {

      alert('Please fill all fields');

      return;
    }

    const password =
      this.registerForm.value.password;

    const confirmPassword =
      this.registerForm.value.confirmPassword;

    if (password !== confirmPassword) {

      alert('Passwords do not match');

      return;
    }

    const request = {

      name:
        this.registerForm.value.name,

      email:
        this.registerForm.value.email,

      password:
        this.registerForm.value.password
    };

    this.authService
      .register(request)
      .subscribe({

        next: (response) => {

          alert(response);

          this.router.navigate(['/login']);
        },

        error: (error) => {

          console.error(error);

          alert(
            'Registration failed'
          );
        }
      });
  }
}