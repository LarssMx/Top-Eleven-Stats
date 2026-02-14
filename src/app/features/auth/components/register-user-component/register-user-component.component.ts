import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextComponent } from '../../../../shared/components/inputs/input-text/input-text.component';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register-user-component',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    CommonModule,
    InputTextComponent
  ],
  templateUrl: './register-user-component.component.html',
  styleUrls: ['./register-user-component.component.scss']
})
export class RegisterUserComponentComponent implements OnInit {

  public registerForm: FormGroup;

  constructor(private fb: FormBuilder, private _authS: AuthService) {
    this.registerForm = this.fb.group({
      full_name: ["", [Validators.required, Validators.minLength(6)]],
      email: ["", [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    })
  }

  ngOnInit() { }

  public createUser() {
    this._authS.authUser(this.registerForm.value).then((res: any) => {
      console.log(res);
    }) 
  }
}
