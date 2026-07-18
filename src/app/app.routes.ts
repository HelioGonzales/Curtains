import { Routes } from '@angular/router';
import { LandingComponent } from './features/landing/landing/landing';
import { CatalogComponent } from './features/catalog/catalog/catalog';

export const APP_ROUTES: Routes = [
  { path: '', component: LandingComponent, pathMatch: 'full' },
  { path: 'productos', component: CatalogComponent },
  { path: '**', redirectTo: '' },
];
