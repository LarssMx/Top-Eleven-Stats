import { Injectable } from '@angular/core';
import { AuthUser } from '../../models/auth-user';
import { AuthApiService } from '../../services/auth-api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _authApiS: AuthApiService) {}

  public authUser(user: AuthUser) {
    return new Promise<any>((resolve, reject) => {
      this._authApiS.postAuthUser(user).subscribe({
        next: data => resolve(data),
        error: error => reject(error)
      })
    }) 
  }

  public loginUser(user: AuthUser) {
    return new Promise<any>((resolve, reject) => {
      this._authApiS.postLoginUser(user).subscribe({
        next: data => resolve(data),
        error: error => reject(error)
      })
    }) 
  }
}
