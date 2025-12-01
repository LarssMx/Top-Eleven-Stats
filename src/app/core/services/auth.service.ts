import { Injectable } from '@angular/core';
import { AuthUser } from '../../models/auth-user';
import { AuthApiService } from '../../services/auth-api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _authApiS: AuthApiService) {}

  authUser(user: AuthUser) {
    return this._authApiS.postAuthUser(user);
  }
}
