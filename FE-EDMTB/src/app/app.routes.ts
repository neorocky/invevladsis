import { HomeComponent } from './layout/home/home.component';
import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { LoginGuard } from './auth/guards/login.guard';
import { AuthGuard } from './auth/guards/auth.guard';
import { ALMACEN_ROUTES } from './features/plataforma/almacen/almacen.routes';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [LoginGuard],
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./layout/home/home.component').then((m) => m.HomeComponent),
    canActivate: [AuthGuard],
  },
  {
    path: 'plataforma/personas',
    loadComponent: () =>
      import('./features/plataforma/personas/personas.component').then(
        (m) => m.PersonasComponent
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'plataforma/empresas',
    loadComponent: () =>
      import('./features/plataforma/empresas/empresas.component').then(
        (m) => m.EmpresasComponent
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'plataforma/espacios-comerciales',
    loadComponent: () =>
      import(
        './features/plataforma/espacios-comerciales/espacios-comerciales.component'
      ).then((m) => m.EspaciosComercialesComponent),
    canActivate: [AuthGuard],
  },
    {
    path: 'almacen',
    loadComponent: () => import('./features/plataforma/almacen/almacen.component').then(m => m.AlmacenComponent),
    canActivate: [AuthGuard],
    children: [
      ...ALMACEN_ROUTES
    ]
  },
  {
    path: '',
    redirectTo: 'plataforma/personas',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
