import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { NotFound } from './features/not-found/not-found';

const notFound = { component: NotFound, title: 'Page not found | Fekry Saharudin' };

export const routes: Routes = [
  { path: '', component: Home },
  // Built as 404/index.html, which CloudFront sends for any address that doesn't exist
  { path: '404', ...notFound },
  { path: '**', ...notFound },
];
