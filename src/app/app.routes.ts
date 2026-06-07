import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
      { path: 'menu', loadComponent: () => import('./pages/menu/menu').then(m => m.MenuPageComponent) },
      { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryPageComponent) },
      { path: 'about', loadComponent: () => import('./pages/about/about').then(m => m.AboutPageComponent) },
      { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.ContactPageComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
