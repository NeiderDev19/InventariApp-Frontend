import { Routes } from '@angular/router';
import { App } from './app';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Categorias } from './pages/categorias/categorias';
import { Productos } from './pages/productos/productos';
import { Lotes } from './pages/lotes/lotes';
import { Ventas } from './pages/ventas/ventas';
import { CajaVenta } from './pages/caja-venta/caja-venta';
import { TableroDashboard } from './pages/tablero-dashboard/tablero-dashboard';
import { Proveedores } from './pages/proveedores/proveedores';

export const routes: Routes = [
    { path: '', component: Login },
    {
        path: 'dashboard', component: Dashboard,
        children: [
            // 1. Redirigir el camino vacío del padre hacia el tablero
            { path: '', redirectTo: 'tablero', pathMatch: 'full' },
            // 2. Definir la ruta del tablero
            { path: 'tablero', component: TableroDashboard },
            {path:'proveedores', component: Proveedores},
            { path: 'categorias', component: Categorias },
            { path: 'productos', component: Productos },
            { path: 'lotes', component: Lotes },
            { path: 'ventas', component: Ventas },
            { path: 'caja', component: CajaVenta }
        ]
    }
];


