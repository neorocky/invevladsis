import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LoginGuard implements CanActivate {
  private readonly TOKEN_KEY = 'accessToken';
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (token) {
      this.router.navigate(['/home']); // Si está logueado, redirige al layout principal
      return false;
    }
    return true; // No está logueado, puede acceder a login
  }
}
