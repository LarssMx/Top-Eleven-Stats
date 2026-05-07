import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthUser } from '../../features/auth/interfaces/auth-user';
import { AuthApiResponse, AuthApiService } from '../../services/auth-api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _authApiS: AuthApiService) {}

  public authUser(user: AuthUser): Observable<AuthApiResponse> {
    return this._authApiS.postAuthUser(user);
  }

  public loginUser(user: AuthUser): Observable<AuthApiResponse> {
    return this._authApiS.postLoginUser(user);
  }
}
