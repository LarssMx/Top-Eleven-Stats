import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../core/services/local-storage.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  public OPTIONS = [
    { name: 'Perfil', url: '/profile', active: false, fn: () => this.changeActiveComponent('Perfil') },
    { name: 'Club', url: '/club', active: false, fn: () => this.changeActiveComponent('Club') },
    { name: 'Jugadores', url: '/players/options-players', active: true, fn: () => this.changeActiveComponent('Jugadores') },
  ]

  constructor(
    private router: Router,
    private localStorageService: LocalStorageService
  ) { }

  ngOnInit() { }

  /**
   * Cambia el componente activo en el header y navega a la ruta correspondiente.
   * @param name El nombre del componente a activar.
   */ 
  private changeActiveComponent(name: string) {
    this.OPTIONS.forEach(option => {
      option.active = option.name === name;
      if (option.active) {
        this.router.navigate([option.url]);
      }
    });
  }

  logout() {
    this.localStorageService.removeToken();
    this.router.navigate(['/login']);
  }
}
