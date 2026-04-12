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

@Component({
  selector: 'app-login-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, InputTextComponent],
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
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit() {}

  // Con esta funcion iniciamos sesion
  public loginUser() {
    this._authS.authUser(this.loginForm.value).subscribe({
      next: (res) => {
        console.log(res);
        if (res.token) {
          localStorage.setItem('token', res.token);
          this.router.navigate(['/test-ep']); 
          // Redirigir a la página protegida
        }
        this.isSubmitting = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
      },
    });
  }
}
