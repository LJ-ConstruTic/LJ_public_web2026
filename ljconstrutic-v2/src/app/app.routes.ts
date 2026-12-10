import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent) },
  { path: 'about/about-detail', data: { slug: 'page-history' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'service-detail/:id', data: { slug: 'page-service-details' }, loadComponent: () => import('./features/detail/detail-page.component').then((m) => m.DetailPageComponent) },
  { path: 'product-detail/:id', data: { slug: 'page-product' }, loadComponent: () => import('./features/detail/detail-page.component').then((m) => m.DetailPageComponent) },
  { path: 'news/news-detail', data: { slug: 'page-news' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'privacy', data: { slug: 'page-privated' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'privated', redirectTo: 'privacy', pathMatch: 'full' },
  { path: 'term-condition', data: { slug: 'page-term-condition' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'date-protect', data: { slug: 'page-date-protect' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'cookies', data: { slug: 'page-cookies' }, loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'pagina/:slug', loadComponent: () => import('./features/page/content-page.component').then((m) => m.ContentPageComponent) },
  { path: 'not-found', loadComponent: () => import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent) },
  { path: '**', redirectTo: 'not-found' },
];
