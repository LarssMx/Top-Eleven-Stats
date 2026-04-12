import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextComponent } from '../../../../shared/components/inputs/input-text/input-text.component';
import { AuthService } from '../../../../core/services/auth.service';
import { AuthUser } from '../../../../models/auth-user';

@Component({
  selector: 'app-register-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    CommonModule,
    InputTextComponent
  ],
  templateUrl: './register-user-form.component.html',
  styleUrls: ['./register-user-form.component.scss']
})

export class RegisterUserFormComponent implements OnInit {

  public registerForm: FormGroup;
  public isSubmitting = false;
  public errorMessage = '';

  constructor(private fb: FormBuilder, private _authS: AuthService) {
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

    this._authS.authUser(this.registerForm.value as AuthUser).subscribe({
      next: (res) => {
        console.log(res);
        this.isSubmitting = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
      }
    });
  }
}
