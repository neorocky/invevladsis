import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  private readonly TOKEN_KEY = 'accessToken';
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (token) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
