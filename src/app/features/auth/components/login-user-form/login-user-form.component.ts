import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { InputTextComponent } from '../../../../shared/components/inputs/input-text/input-text.component';
import { AuthService } from '../../../../core/services/auth.service';
import { Router } from '@angular/router';
import { LoadingService } from '../../../../core/services/loading.service';
import { InputPasswordComponent } from '../../../../shared/components/inputs/input-password/input-password.component';
import { LocalStorageService } from '../../../../core/services/local-storage.service';

@Component({
  selector: 'app-login-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, InputTextComponent, InputPasswordComponent],
  templateUrl: './login-user-form.component.html',
  styleUrls: ['./login-user-form.component.scss'],
})

export class LoginUserFormComponent implements OnInit {
  public loginForm: FormGroup;
  public isSubmitting = false;
  public errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private _authS: AuthService,
    private router: Router,
    private _loadingS: LoadingService,
    private localStorageService: LocalStorageService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit() {}

  // Con esta funcion iniciamos sesion
  public loginUser() {
    this._loadingS.show();
    this._authS.loginUser(this.loginForm.value).subscribe({
      next: (res) => {
        console.log(res);
        if (res.token) {
          this.localStorageService.setToken(res.token);
          this.router.navigate(['/players/options-players']); 
          // Redirigir a la página protegida
        }
        this.isSubmitting = false;
        this._loadingS.hide();
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
        this._loadingS.hide();
      },
    });
  }
}
