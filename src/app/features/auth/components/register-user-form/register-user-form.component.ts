import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextComponent } from '../../../../shared/components/inputs/input-text/input-text.component';
import { AuthService } from '../../../../core/services/auth.service';
import { AuthUser } from '../../interfaces/auth-user';
import { LoadingService } from '../../../../core/services/loading.service';
import { InputPasswordComponent } from '../../../../shared/components/inputs/input-password/input-password.component';

@Component({
  selector: 'app-register-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    CommonModule,
    InputTextComponent,
    InputPasswordComponent
  ],
  templateUrl: './register-user-form.component.html',
  styleUrls: ['./register-user-form.component.scss']
})

export class RegisterUserFormComponent implements OnInit {

  public registerForm: FormGroup;
  public isSubmitting = false;
  public errorMessage = '';

  constructor(private fb: FormBuilder, private _authS: AuthService, private _loadingS: LoadingService) {
    this.registerForm = this.fb.group({
      full_name: ["", [Validators.required, Validators.minLength(6)]],
      email: ["", [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    })
  }

  ngOnInit() { }

  public createUser() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;
    this._loadingS.show();
    this._authS.authUser(this.registerForm.value as AuthUser).subscribe({
      next: (res) => {
        console.log(res);
        this.isSubmitting = false;
        this._loadingS.hide();
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
        this._loadingS.hide();
      }
    });
  }
}
