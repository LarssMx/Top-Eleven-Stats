import { Component, OnInit } from '@angular/core';
import { LoginUserFormComponent } from '../login-user-form/login-user-form.component';
import { RegisterUserFormComponent } from '../register-user-form/register-user-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth-container',
  standalone: true,
  imports: [
    CommonModule, 
    LoginUserFormComponent,
    RegisterUserFormComponent
  ],
  templateUrl: './auth-container.component.html',
  styleUrls: ['./auth-container.component.scss']
})
export class AuthContainerComponent implements OnInit {

  public isLoginForm: boolean = true;

  constructor() { }

  ngOnInit() {
  }

  public toggleForm(): void {
    this.isLoginForm = !this.isLoginForm;
  }
}
