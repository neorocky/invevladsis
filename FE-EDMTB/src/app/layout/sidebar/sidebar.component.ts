import { CommonModule } from '@angular/common';
import { Component, computed } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { RippleModule } from 'primeng/ripple';
import { SidebarService } from '../shared/sidebar.service';
import { Router, RouterModule } from '@angular/router';
import { Tooltip } from 'primeng/tooltip';
@Component({
  selector: 'app-sidebar',
  imports: [
    ButtonModule,
    MenuModule,
    RouterModule,
    BadgeModule,
    CommonModule,
    RippleModule,
    AvatarModule,
    Tooltip,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  isVisible = computed(() => this.ui.sidebarVisible());
  constructor(private ui: SidebarService, private router: Router) {}
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Principal',
        items: [
          {
            label: 'Inicio',
            icon: 'pi pi-home',
            route: 'home',
          },
        ],
      },
      {
        separator: true,
      },
      // {
      //   label: 'Plataforma',
      //   items: [
      //     {
      //       label: 'Personas',
      //       icon: 'pi pi-users',
      //       route: '/plataforma/personas',
      //     },
      //     {
      //       label: 'Empresas',
      //       icon: 'pi pi-building',
      //       route: '/plataforma/empresas',
      //     },
      //     {
      //       label: 'Espacios Comerciales',
      //       icon: 'pi pi-objects-column',
      //       route: '/plataforma/espacios-comerciales',
      //     },
      //   ],
      // },
      {
        label: 'Almacén',
        items: [
          {
            label: 'Materiales',
            icon: 'pi pi-box',
            route: '/almacen/material',
          },
          {
            label: 'Proveedores',
            icon: 'pi pi-truck',
            route: '/almacen/proveedor',
          },
          {
            label: 'Unidades de medida',
            icon: 'pi pi-tags',
            route: '/almacen/medida_marca',
          },
          {
            label: 'Identificadores',
            icon: 'pi pi-barcode',
            route: '/almacen/identificador',
          },
          {
            label: 'Ingresos',
            icon: 'pi pi-sign-in',
            route: '/almacen/ingresos',
          },
          {
            label: 'Salidas',
            icon: 'pi pi-sign-out',
            route: '/almacen/salida',
          },
          {
            label: 'Reportes/Cortes',
            icon: 'pi pi-chart-line',
            route: '/almacen/dashboard',
          }
        ],
      }
      

      /* {
        separator: true,
      }, */
    ];
  }
}
