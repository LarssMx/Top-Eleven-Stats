import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * LocalStorageService
 * 
 * Servicio encargado de gestionar el token de autenticación usando cookies.
 * Las cookies se envían automáticamente al servidor en cada petición HTTP,
 * lo que permite que el servidor SSR pueda verificar la autenticación.
 * 
 * Ventajas sobre localStorage:
 * - ✅ El servidor SSR puede acceder a las cookies
 * - ✅ Se envían automáticamente en peticiones HTTP
 * - ✅ Compatible con Server-Side Rendering
 */
@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  /**
   * setCookie(name, value, days)
   * 
   * Crea una cookie con un nombre, valor y tiempo de expiración.
   * 
   * @param name - Nombre de la cookie (ej: "token")
   * @param value - Valor a guardar (ej: el JWT)
   * @param days - Días de expiración (default: 7 días)
   * 
   * La cookie incluye:
   * - secure: Solo se envía por HTTPS
   * - sameSite: strict: Previene ataques CSRF
   * - path=/: Disponible en toda la aplicación
   */
  private setCookie(name: string, value: string, days: number = 7): void {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    const cookieString = `${name}=${value};expires=${expires.toUTCString()};path=/;secure;samesite=strict`;
    document.cookie = cookieString;
  }

  /**
   * getCookie(name)
   * 
   * Lee el valor de una cookie por su nombre.
   * 
   * @param name - Nombre de la cookie a leer
   * @return - El valor de la cookie o string vacío si no existe
   * 
   * Verificaciones de seguridad:
   * - Solo ejecuta en el navegador (no en SSR)
   * - Si está en SSR, retorna string vacío para evitar errores
   */
  private getCookie(name: string): string {
    // Verificar si estamos en el navegador (no en SSR)
    if (!isPlatformBrowser(this.platformId)) {
      return '';
    }
    
    // Buscar la cookie por nombre
    const nameEQ = name + '=';
    const cookies = document.cookie.split(';');
    
    for (let cookie of cookies) {
      cookie = cookie.trim();
      // Si encuentra la cookie, retorna su valor
      if (cookie.indexOf(nameEQ) === 0) {
        return cookie.substring(nameEQ.length);
      }
    }
    
    // Si no la encuentra, retorna string vacío
    return '';
  }

  /**
   * deleteCookie(name)
   * 
   * Elimina una cookie estableciendo su fecha de expiración al pasado.
   * 
   * @param name - Nombre de la cookie a eliminar
   * 
   * Cómo funciona:
   * - Llama a setCookie con valor vacío y días = -1
   * - Esto hace que la cookie expire inmediatamente
   */
  private deleteCookie(name: string): void {
    this.setCookie(name, '', -1);
  }

  /**
   * isAuthenticated()
   * 
   * Verifica si el usuario está autenticado.
   * 
   * @return - true si existe una cookie "token", false en caso contrario
   * 
   * Uso:
   * - Usado por el authGuard para verificar acceso a rutas protegidas
   * - Solo funciona en el navegador (SSR retorna false)
   */
  public isAuthenticated(): boolean {
    // Solo verificar en el navegador
    if (isPlatformBrowser(this.platformId)) {
      return !!this.getCookie('token');
    }
    return false;
  }

  /**
   * setToken(token)
   * 
   * Guarda el token JWT en una cookie.
   * Se usa después de un login exitoso.
   * 
   * @param token - El JWT recibido del servidor (ej: eyJhbGc...)
   * 
   * Flujo típico:
   * 1. Usuario inicia sesión
   * 2. Backend retorna el token
   * 3. Llamamos: this.localStorageService.setToken(token)
   * 4. La cookie se guarda por 7 días
   */
  public setToken(token: string): void {
    // Solo guardar en el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.setCookie('token', token, 7);
    }
  }

  /**
   * getToken()
   * 
   * Obtiene el valor del token guardado en la cookie.
   * 
   * @return - El token JWT o string vacío si no existe
   * 
   * Uso:
   * - Para obtener el token cuando necesitas enviarlo en headers
   * - Para validaciones adicionales en la aplicación
   */
  public getToken(): string {
    return this.getCookie('token');
  }

  /**
   * removeToken()
   * 
   * Elimina el token de la cookie.
   * Se usa cuando el usuario hace logout.
   * 
   * Flujo típico:
   * 1. Usuario hace click en logout
   * 2. Llamamos: this.localStorageService.removeToken()
   * 3. La cookie se elimina
   * 4. Redirigimos a /login
   */
  public removeToken(): void {
    // Solo eliminar en el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.deleteCookie('token');
    }
  }
}
