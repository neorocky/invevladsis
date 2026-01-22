import { Routes } from '@angular/router';

export const ALMACEN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'material',
    pathMatch: 'full',
  },
  {
    path: 'material',
    loadComponent: () => import('./material/material.component').then(m => m.MaterialComponent)
  },
  {
    path: 'proveedor',
    loadComponent: () => import('./proveedor/proveedor.component').then(m => m.ProveedorComponent)
  },
  {
    path: 'medida_marca',
    loadComponent: () => import('./medida-marca/medida-marca.component').then(m => m.MedidaMarcaComponent)
  },
  {
    path: 'identificador',
    loadComponent: () => import('./identificadores/identificadores.component').then(m => m.IdentificadoresComponent)
  },
  {
    path: 'ingresos',
    loadComponent: () => import('./ingresos/ingresos.component').then(m => m.IngresosComponent)
  },
  {
    path: 'salida',
    loadComponent: () => import('./salidas/salidas.component').then(m => m.SalidasComponent)
  },
{
  path: 'dashboard',
  loadComponent: () =>
    import('./dashboard-almacen/dashboard-almacen.component').then(m => m.DashboardAlmacenComponent)
}
];
