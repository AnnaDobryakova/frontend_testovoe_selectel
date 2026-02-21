import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '',
        pathMatch: 'full'
    },
    {
        path: '',
        loadComponent: () => import('./home-component/home-component').then(m => m.HomeComponent)
    },
    {
        path: 'menu',
        loadComponent: () => import('./menu-component/menu-component').then(m => m.MenuComponent)
    }
];
