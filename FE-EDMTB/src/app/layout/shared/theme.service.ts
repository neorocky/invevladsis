// theme.service.ts (servicio para manejar tema)
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkClass = 'my-app-dark';

  isDarkMode(): boolean {
    return document.documentElement.classList.contains(this.darkClass);
  }

  toggleDarkMode(): void {
    document.documentElement.classList.toggle(this.darkClass);
    // Opcional: guardar preferencia en localStorage
    if (this.isDarkMode()) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  }

  loadTheme(): void {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add(this.darkClass);
    } else {
      document.documentElement.classList.remove(this.darkClass);
    }
  }
}
