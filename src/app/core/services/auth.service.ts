import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, tap, of, switchMap, timer, finalize } from 'rxjs';
import { Router } from '@angular/router';
import { LoginDto, RegisterDto, AuthResponse, User } from '../../models/auth.model';
import { environment } from '../../../environments/environment';
import { LoaderService } from '@app/core/services/loader.service';
import { StorageService } from '@app/core/services/storage.service';
import { ToasterService } from '@app/core/services/toaster.service';
declare var google: any//typeof globalThis.google;
@Injectable({
  providedIn: 'root'
})
export class AuthService {

   private apiUrl = environment.apiUrl; //'http://http://localhost:5029/api'; // Replace with your API URL
  // private tokenSubject = new BehaviorSubject<any>(null);
  private tokenSubject = new BehaviorSubject<string | undefined>(this.getToken() != null ? this.getToken():"")
  private userRolesSubject = new BehaviorSubject<string[]>([]);
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.checkTokenValid());
  token$ = this.tokenSubject.asObservable();
  userRoles$ = this.userRolesSubject.asObservable();
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();
  currentUserSubject: any;
  constructor(private http: HttpClient,
    private loaderService: LoaderService,
    private storageService: StorageService,
    private _toaserService: ToasterService,
    private router: Router) {
    this.setupTokenRefresh();
  }
  ngAfterViewInit(): void {
  }

  private setupTokenRefresh() {
    // Check token expiration every minute
    // setInterval(() => {
    //   const token = this.getCurrentToken();
    //   if (token) {
    //     const decodedToken = this.decodeToken(token);
    //     const expirationTime = decodedToken.exp * 1000; // Convert to milliseconds
    //     const currentTime = Date.now();

    //     // If token expires in less than 5 minutes, refresh it
    //     if (expirationTime - currentTime < 5 * 60 * 1000) {
    //       this.refreshUserToken().subscribe();
    //     }
    //   }
    // }, 60 * 1000);
    timer(0, 60 * 1000).pipe(
      switchMap(() => {
        const token = this.getToken();
        if (token && this.willExpireSoon(token)) {
          return this.refreshToken();
        }
        return of(null);
      })
    ).subscribe();
  }
  checkLogin(): Observable<any> {
    // const token = localStorage.getItem('token');
    const token = this.getToken();
    if (!token || this.isTokenExpired(token)) {
      return of({ isLoggedIn: false });
    }
    return this.http.get<any>(`${this.apiUrl}/account/check-login`).pipe(
      catchError(() => of({ isLoggedIn: false }))
    );
  }

  getUserStatus(): Observable<{ isSignedIn: boolean, hasActiveCompany: boolean }> {
    const token = this.getToken();
    return this.http.post<{ isSignedIn: boolean, hasActiveCompany: boolean }>(`${this.apiUrl}/account/getUserStatus`, { token });
  }
  // ====================== AUTH METHODS ======================

  login(loginData: LoginDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, loginData).pipe(
      tap(response => this.handleAuthSuccess(response))
    );
  }

  register(registerData: RegisterDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, registerData).pipe(
      tap(response => this.handleAuthSuccess(response))
    );
  }

  private handleAuthSuccess(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('refreshToken', response.refreshToken);
    this.currentUserSubject.next(response.user);
  }

  // ====================== TOKEN & USER MANAGEMENT ======================



  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }
  // refreshToken(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/refresh-user-token`).pipe(
  //     map((res: any) => {
  //       const token = res.value?.jwt;
  //       if (token) this.setToken(token);
  //       return token;
  //     }),
  //     catchError(err => {
  //       this.logout();
  //       return throwError(() => err);
  //     })
  //   );
  // }
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  private loadUserFromStorage(): void {
    const token = this.getToken();
    if (token) {
      // You can decode JWT here if you want to load user without API call
      const userJson = localStorage.getItem('user');
      if (userJson) {
        this.currentUserSubject.next(JSON.parse(userJson));
      }
    }
  }
  public decodeToken(token: string) {
    return JSON.parse(atob(token.split(".")[1]));
  }
  private handleGoogleLogin(response: any) {
    debugger
    if (response) {
      let idToken = response.credential;
      this.http.post(`${this.apiUrl}/account/google-login`, { idToken }).subscribe(
        (response: any) => {
          debugger
          //const payload = this.decodeToken(response.items.jwt);
          this.setToken(response.items.jwt);
          this._toaserService.showSuccess("ورود شما با موفقیت انجام شد و پسورد برای شما به صورت اییل ارسال شد")
          this.router.navigate(['/home']);
        },
        (error) => {
          console.error('Google login failed', error);
        }
      );
      // this.storageService.setItem('token', JSON.stringify(payload));
      // localStorage.setItem('token', JSON.stringify(payload));
    }
  }
  // logout(): void {
  //   localStorage.removeItem('token');
  //   localStorage.removeItem('refreshToken');
  //   localStorage.removeItem('user');
  //   this.currentUserSubject.next(null);
  //   this.router.navigate(['/auth/login']);
  // }.
  private checkTokenValid(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }
  private willExpireSoon(token: string): boolean {
    const payload = this.decodeJwt(token);
    const currentTime = Date.now();
    return payload?.exp * 1000 - currentTime < 5 * 60 * 1000;
  }
  private isTokenExpired(token: string): boolean {
    debugger
    const payload = this.decodeJwtPayload(token);
    const payload2 = this.decodeToken(token);
    if (!payload || !payload.exp) {
      return true; // Expired if no payload or exp claim
    }
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  }

  private getCurrentToken(): string | null {
    return localStorage.getItem('token');
  }

  hasRole(role: string) {
    debugger
    if (this.isLoggedIn()) {
      //how to check has role
      const token = localStorage.getItem('token');
      if (token) {
        const payload = this.decodeJwtPayload(token);
        debugger
        return payload?.role === role;

      }
      return false
    } else
      return false
  }
  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    return token != null && !this.isTokenExpired(token);
  }

  getRole(): string {
    const token = localStorage.getItem('token');
    if (token) {
      const payload = this.decodeJwtPayload(token);
      return payload?.role || '';
    }
    return '';
  }

  getUserRoles(): string[] {
    const token = this.getCurrentToken();
    if (token) {
      const decodedToken = this.decodeToken(token);
      return decodedToken.roles || [];
    }
    return [];
  }

  isAdmin(): boolean {
    return this.getUserRoles().includes('Admin');
  }

  isStaff(): boolean {
    return this.getUserRoles().includes('Staff');
  }

  registerStaff(registerDto: RegisterDto): Observable<any> {
    this.loaderService.showLoader();
    return this.http.post(`${this.apiUrl}/account/registerStaff`, registerDto).pipe(
      finalize(() => this.loaderService.hideLoader())
    );
  }

  public initgalib(elementId: string = "google-btn"): void {

    const googleButton = document.getElementById(elementId);
    console.log(googleButton, 'googleButton')
    if (googleButton) {
      google.accounts.id.initialize({
        client_id: environment.googleApiKey.toString(),
        callback: (resp: any) => {
          console.log(resp, 'rsss');
          this.handleGoogleLogin(resp);
        }
      });
      google.accounts.id.renderButton(googleButton, {
        type: 'standard',
        shape: "rectangular",
        size: 'large',
        width: 50,
        text: 'signin_with',
        logo_alignment: 'center',
        theme: 'filled_blue'

      });
    } else {
      console.error(`Element with ID "${elementId}" not found.`);
    }
  }
  loginStaff(loginDto: LoginDto): Observable<any> {
    this.loaderService.showLoader();
    return this.http.post(`${this.apiUrl}/account/LoginStaff`, loginDto).pipe(
      finalize(() => this.loaderService.hideLoader())
    );
  }



  setToken(token: any) {
    this.tokenSubject.next(token);
    this.storageService.setItem('token', token);
    localStorage.setItem('token', token);

    // Update user roles
    const roles = token.roles || [];
    this.userRolesSubject.next(roles);
    this.isLoggedInSubject.next(true);
  }
  async loadToken() {
    const token = await this.storageService.getItem('token');
    if (token) {
      this.tokenSubject.next(JSON.parse(token));
      return JSON.parse(token);
    }
  }
  getToken() {
    const token = localStorage.getItem('token')
    if (token) {
      return token;
    }
    return;
  }
  logout() {
    debugger
    // Clear the token from StorageService
    this.tokenSubject.next(undefined);
    this.storageService.setItem('token', null);
    // Clear the token from localStorage
    localStorage.removeItem('token');
    // Disable Google auto-select
    if (google && google.accounts && google.accounts.id) {
      google.accounts.id.disableAutoSelect();
    }
    // Log the logout action
    console.log('User logged out');
    this.isLoggedInSubject.next(false)
    // Navigate to the login page
    this.router.navigate(['/home']);
  }

  // ====================== REFRESH TOKEN (Optional but Recommended) ======================

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    return this.http.post<AuthResponse>(`${this.apiUrl}/refresh-token`, { refreshToken }).pipe(
      tap(response => this.handleAuthSuccess(response))
    );
  }

  // ====================== HELPER ======================

  saveUserToStorage(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  public decodeJwt(token: string) {
    return this.decodeJwtPayload(token);
  }

  private decodeJwtPayload(token: string): JwtPayload {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT token');
      }
      const payloadBase64 = parts[1];
      const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(payloadJson);
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return {} as JwtPayload;
    }
  }
}


interface JwtPayload {
  nameid: string;
  email: string;
  given_name: string;
  family_name: string;
  role: string;
  nbf: number;
  exp: number;
  iat: number;
  iss: string;
}

