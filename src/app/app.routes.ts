import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/inicio/inicio').then(m => m.Inicio),
    },

    {
        path: 'eventos',
        loadComponent: () => import('./features/eventos/eventos').then(m => m.Eventos),
    },

    {
        path: 'eventos/:id',
        loadComponent: () => import('./features/eventos/detalle-evento/detalle-evento').then(m => m.DetalleEvento),
    },

    {
        path: 'galeria',
        loadComponent: () => import('./features/galeria/galeria').then(m => m.Galeria),
    },

    {
        path: 'nosotros',
        loadComponent: () => import('./features/nosotros/nosotros').then(m => m.Nosotros),
    },

    {
        path: 'contacto',
        loadComponent: () => import('./features/contacto/contacto').then(m => m.Contacto),
    },

    {
        path: '**',
        redirectTo: '',
    }
];
