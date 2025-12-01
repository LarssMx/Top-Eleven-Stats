import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarouselComponent, CarouselInnerComponent, CarouselItemComponent, ThemeDirective, CarouselControlComponent} from '@coreui/angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule, 
            CommonModule, 
            // NgFor, 
            // ThemeDirective, 
            // CarouselComponent, 
            // CarouselInnerComponent, 
            // CarouselItemComponent,
            // CarouselControlComponent,
            // RouterLink
          ],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})
export class AuthComponent {

  loginForm: FormGroup;
  registerForm: FormGroup;

  /**
   * SE UTILIZA UN OBJETO PARA MANEJAR LA VISIBILIDAD DE LOS FORMULARIOS
   * YA QUE AL PARECER SI USAMOS UNA VARIABLE BOOLEANA, EL CAROUSEL
   * NO SE RENDERIZA CORRECTAMENTE
   * 
   * UTILIZAMOS @isLogin PARA SABER SI MOSTRAR EL FORMULARIO DE LOGIN O REGISTRO
   * PERO FALLA AL RENDERIZAR EL CAROUSEL
  */
  forms = {
    login: true,
    register: false
  };

  slides: any[] = new Array(4).fill({ id: -1, src: '', title: '', subtitle: '' });

  constructor(private fb: FormBuilder, private _authS: AuthService){
    this.loginForm = this.fb.group({
      email: ["", [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.registerForm = this.fb.group({
      full_name: ["", [Validators.required, Validators.minLength(6)]],
      email: ["", [Validators.required, Validators.email, Validators.minLength(6)]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    })
  }

  ngOnInit() {
    this.slides[0] = {
      src: 'assets/imagenes/campo-3.png'
    };
    this.slides[1] = {
      src: 'assets/imagenes/jugador-1.webp'
    };
    this.slides[2] = {
      src: 'assets/imagenes/jugador-3.webp'
    };
    this.slides[3] = {
      src: 'assets/imagenes/jugador-4.webp'
    };
  }

  public isLogin() {
    this.forms.login = true;
    this.forms.register = false;
  }

  public isRegister() {
    this.forms.login = false;
    this.forms.register = true;
  }

  public createUser() {
    this._authS.authUser(this.registerForm.value).subscribe((res: any) => {
      console.log(res);
    })
    
  }

  public loginUser() {
    console.log(this.loginForm.value);
  }

  onItemChange($event: any): void {
    // console.log('Carousel onItemChange', $event);
  }

}
