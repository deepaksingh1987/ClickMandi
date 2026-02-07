import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import {
  User,
  LoginRequest,
  SignupRequest,
  AuthResponse,
} from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}${environment.authEndpoint}`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromToken();
  }

  /**
   * Load user from stored JWT token
   */
  private loadUserFromToken(): void {
    const token = this.getToken();
    const savedUser = localStorage.getItem('currentUser');
    if (token && savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
    }
  }

  /**
   * Login with email/mobile and password
   */
  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<any>(`${this.apiUrl}/login`, {
        username: loginRequest.emailOrMobile,
        password: loginRequest.password,
      })
      .pipe(
        tap((response) => {
          if (response && response.token) {
            // Store JWT token
            localStorage.setItem('jwt_token', response.token);
            // Store user info (without password)
            const user: User = {
              id: response.userId || response.user?.id || '',
              username: response.user?.username || loginRequest.emailOrMobile,
              email: response.user?.email || '',
              mobileNumber: response.user?.mobileNumber || '',
              dateOfBirth: response.user?.dateOfBirth || '',
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            this.isAuthenticatedSubject.next(true);
          }
        }),
        map((response) => ({
          success: response && response.token ? true : false,
          message: response?.message || 'Login successful',
          user: {
            id: response.userId || response.user?.id || '',
            username: response.user?.username || loginRequest.emailOrMobile,
            email: response.user?.email || '',
            mobileNumber: response.user?.mobileNumber || '',
            dateOfBirth: response.user?.dateOfBirth || '',
          },
          token: response.token,
        })),
        catchError((error) => {
          console.error('Login error:', error);
          return throwError(() => ({
            success: false,
            message: error.error?.error || 'Invalid credentials',
          }));
        }),
      );
  }

  /**
   * Sign up new user
   */
  signup(signupRequest: SignupRequest): Observable<AuthResponse> {
    return this.http
      .post<any>(`${this.apiUrl}/signup`, {
        username: signupRequest.username,
        email: signupRequest.email,
        mobileNumber: signupRequest.mobileNumber,
        password: signupRequest.password,
        dateOfBirth: signupRequest.dateOfBirth,
      })
      .pipe(
        tap((response) => {
          if (response && response.token) {
            // Store JWT token
            localStorage.setItem('jwt_token', response.token);
            // Store user info
            const user: User = {
              id: response.userId || response.user?.id || '',
              username: signupRequest.username,
              email: signupRequest.email,
              mobileNumber: signupRequest.mobileNumber,
              dateOfBirth: signupRequest.dateOfBirth,
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            this.isAuthenticatedSubject.next(true);
          }
        }),
        map((response) => ({
          success: response && response.token ? true : false,
          message: response?.message || 'Registration successful',
          user: {
            id: response.userId || response.user?.id || '',
            username: signupRequest.username,
            email: signupRequest.email,
            mobileNumber: signupRequest.mobileNumber,
            dateOfBirth: signupRequest.dateOfBirth,
          },
          token: response.token,
        })),
        catchError((error) => {
          console.error('Signup error:', error);
          return throwError(() => ({
            success: false,
            message: error.error?.message || 'Registration failed',
          }));
        }),
      );
  }

  /**
   * Google OAuth login
   */
  loginWithGoogle(): Observable<AuthResponse> {
    // This initiates OAuth2 flow - redirect to backend OAuth endpoint
    window.location.href = `${environment.apiUrl}${environment.oauth2Endpoint}/google`;
    return new Observable((observer) => {
      observer.next({
        success: false,
        message: 'Redirecting to Google login...',
      });
      observer.complete();
    });
  }

  /**
   * Facebook OAuth login (placeholder - similar to Google)
   */
  loginWithFacebook(): Observable<AuthResponse> {
    window.location.href = `${environment.apiUrl}${environment.oauth2Endpoint}/facebook`;
    return new Observable((observer) => {
      observer.next({
        success: false,
        message: 'Redirecting to Facebook login...',
      });
      observer.complete();
    });
  }

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('jwt_token');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value && !!this.getToken();
  }

  /**
   * Get JWT token from localStorage
   */
  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  /**
   * Set JWT token in localStorage
   */
  setToken(token: string): void {
    localStorage.setItem('jwt_token', token);
  }

  /**
   * Validate email format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate mobile number (10 digits)
   */
  private isValidMobile(mobile: string): boolean {
    const mobileRegex = /^\d{10}$/;
    return mobileRegex.test(mobile);
  }
}
