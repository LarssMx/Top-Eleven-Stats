import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
// import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, 
    HeaderComponent, 
    // FooterComponent
  ],
  template: `
    <div class="d-flex flex-row">
      <app-header></app-header>
      <main class="te-bg-dark-gray" style="padding: 30px 30px 30px 0px">
        <router-outlet></router-outlet>
      </main>
      <!-- <app-footer></app-footer> -->
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    
    main {
      flex: 1;
    }
  `]
})
export class LayoutComponent {}
