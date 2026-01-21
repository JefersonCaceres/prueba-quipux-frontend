import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthRequest, AuthResponse } from '../models/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(body: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/auth/login', body).pipe(
      tap(r => localStorage.setItem('token', r.token))
    );
  }
}
