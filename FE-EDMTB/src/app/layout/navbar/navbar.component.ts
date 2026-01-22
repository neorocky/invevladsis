import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { SidebarService } from '../shared/sidebar.service';
import { ThemeService } from '../shared/theme.service';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [ButtonModule, Menu],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  standalone: true,
})
export class NavbarComponent {
  items: MenuItem[] | undefined;
  constructor(
    public sidebarService: SidebarService,
    private themeService: ThemeService,
    private authService: AuthService
  ) {}
  toggleSidebar() {
    this.sidebarService.toggleSidebar();
  }

  toggleTheme() {
    this.themeService.toggleDarkMode();
  }
  ngOnInit() {
    this.themeService.loadTheme();
    this.items = [
      {
        label: '',
        items: [
          {
            label: 'Cerrar sesión',
            icon: 'pi pi-sign-out',
            command: () => this.logout(),
          },
        ],
      },
    ];
  }
  logout() {
    this.authService.logout();
    console.log('Sesión cerrada');
  }
}
