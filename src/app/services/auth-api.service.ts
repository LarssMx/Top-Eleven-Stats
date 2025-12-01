import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthUser } from '../models/auth-user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  postAuthUser(user: AuthUser) {
    return this.http.post<any>(this.apiUrl + '/auth', user);
  }
}
