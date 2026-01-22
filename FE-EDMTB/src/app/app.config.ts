import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { routes } from './app.routes';
import { provideRouter } from '@angular/router';
import { definePreset } from '@primeng/themes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './auth/interceptors/jwt.interceptor';

const customAuraPreset = definePreset(Aura, {
  semantic: {
    colorScheme: {
      light: {
        primary: {
          50: '#e0f2f1',
          100: '#b2dfdb',
          200: '#80cbc4',
          300: '#4db6ac',
          400: '#26a69a',
          500: '#4e2971ff', // verde claro (primary)
          600: '#410746ff',
          700: '#003d34',
          800: '#002a25',
          900: '#001813',
          950: '#000a0a',
        },
        secondary: {
          50: '#e6e6f7',
          100: '#c0c0e8',
          200: '#9999d9',
          300: '#7373ca',
          400: '#4d4dbb',
          500: '#2b2472', // azul oscuro (secundario)
          600: '#241e5c',
          700: '#1d1847',
          800: '#171331',
          900: '#0f0d1f',
          950: '#08080f',
        },
        contrast: '#dc377e', // rosa fuerte
      },
      dark: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#67acec',
          500: '#3b82f6', // azul primario oscuro
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        secondary: {},
        contrast: '#dc377e',
      },
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: customAuraPreset,
        options: {
          prefix: 'p',
          darkModeSelector: '.my-app-dark', // clase para activar modo oscuro
        },
      },
    }),
    provideHttpClient(withInterceptors([jwtInterceptor])),
    provideRouter(routes),
  ],
};
