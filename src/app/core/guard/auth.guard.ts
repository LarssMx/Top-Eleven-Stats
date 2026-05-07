import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const localStorageService = inject(LocalStorageService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // En SSR, permitir que continúe (el cliente verificará después)
  if (!isPlatformBrowser(platformId)) {
    console.log('SSR: Permitiendo acceso, verificación ocurrirá en cliente');
    return true;
  }

  // En el navegador, verificar la cookie
  if (localStorageService.isAuthenticated()) {
    console.log('YA ESTAS AUTENTICADO', router.url);
    return true;
  } else {
    router.navigate(['/login']);
    console.log('REDIRECCION A LOGIN');
    return false;
  }
};
