import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthUser } from '../models/auth-user';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  public postAuthUser(user: AuthUser) {
    return this.http.post<any>(this.apiUrl + '/auth', user).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  public postLoginUser(user: AuthUser) {
    return this.http.post<any>(this.apiUrl + '/auth/login', user).pipe(
      map((response: any) => {
        return response;
      })
    )
  }
}
