import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthUser } from '../features/auth/interfaces/auth-user';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

export interface AuthApiResponse {
  message?: string;
  token?: string;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Recordar manejar los errores en las peticiones HTTP
   * esto para tener controlados los fallos de conexión, errores del servidor, etc.
   * y también para proporcionar feedback al usuario en caso de que algo salga mal
  */
  // Crear usuarios
  public postAuthUser(user: AuthUser): Observable<AuthApiResponse> {
    return this.http.post<AuthApiResponse>(`${this.apiUrl}/auth`, user).pipe(
      catchError((error: HttpErrorResponse) => this.handleHttpError(error))
    );
  }

  // Login usuarios
  public postLoginUser(user: AuthUser): Observable<AuthApiResponse> {
    return this.http.post<AuthApiResponse>(`${this.apiUrl}/auth/login`, user).pipe(
      catchError((error: HttpErrorResponse) => this.handleHttpError(error))
    );
  }

  private handleHttpError(error: HttpErrorResponse) {
    console.error('Error en petición HTTP:', error);

    const message =
      error.error?.message ||
      (error.status === 0
        ? 'No fue posible conectar con el servidor'
        : `Error ${error.status}: ${error.statusText || 'Error del servidor'}`);

    return throwError(() => new Error(message));
  }
}
