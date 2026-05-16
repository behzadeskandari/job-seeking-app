import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Retrieve the JWT token from localStorage (or another storage/service)
    const token = localStorage.getItem('token');

    // Check if token exists and is valid
    if (token) {
      // Clone the request and add the Authorization header
      const authRequest = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log('JWT Interceptor: Added Bearer token to request', token.substring(0, 20) + '...');
      return next.handle(authRequest);
    } else {
      console.warn('JWT Interceptor: No token found in localStorage');
      // Proceed without modifying the request if no token is found
      return next.handle(request);
    }
  }
}
