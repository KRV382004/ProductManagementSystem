import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import {
  RegisterRequest,
  LoginRequest
} from '../../models/user.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient
  ) {}

  register(
    user: RegisterRequest
  ): Observable<string> {

    return this.http.post(
      `${this.apiUrl}/auth/register`,
      user,
      {
        responseType: 'text'
      }
    );
  }

  login(
    user: LoginRequest
  ): Observable<string> {

    return this.http.post(
      `${this.apiUrl}/auth/login`,
      user,
      {
        responseType: 'text'
      }
    );
  }

  logout(): Observable<string> {
    localStorage.removeItem('token');
    return this.http.post(
      `${this.apiUrl}/auth/logout`,
      {},
      {
        responseType: 'text'
      }
    );
  }
}