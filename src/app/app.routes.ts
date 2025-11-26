import { Routes } from '@angular/router';
import { LandingInfoComponent } from './ComponentesPrincipales/landing-info/landing-info.component';
import { HomeComponent } from './ComponentesPrincipales/home/home.component';
import { ServicioWebInfoComponent } from './ComponentesPrincipales/servicio-web-info/servicio-web-info.component';
import { ECommerceInfoComponent } from './ComponentesPrincipales/e-commerce-info/e-commerce-info.component';

export const routes: Routes = [
  {
    path: 'landing',
    component: LandingInfoComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'sitio',
    component: ServicioWebInfoComponent,
  },
  {
    path: 'ecommerce',
    component: ECommerceInfoComponent,
  },
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
