import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CarouselComponent, CarouselInnerComponent, CarouselItemComponent, ThemeDirective, CarouselControlComponent} from '@coreui/angular';
import { LoginUserFormComponent } from './components/login-user-form/login-user-form.component';
import { RegisterUserFormComponent } from './components/register-user-form/register-user-form.component';
import { AuthContainerComponent } from './components/auth-container/auth-container.component';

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
            // RouterLink,
            AuthContainerComponent
          ],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})
export class AuthComponent {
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

  constructor(private fb: FormBuilder){ }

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

  onItemChange($event: any): void {
    // console.log('Carousel onItemChange', $event);
  }

}
