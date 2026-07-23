import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/pages/login/login.component').then((m) => m.LoginComponent),
  },

  // Все остальные страницы используют Layout
  {
    path: '',
    loadComponent: () =>
      import('./components/layout/layout.component').then((m) => m.LayoutComponent),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./components/home/home.component').then((m) => m.HomeComponent),
      },
    ],
  },

  // Если введен неизвестный путь
  {
    path: '**',
    redirectTo: 'login',
  },
];
