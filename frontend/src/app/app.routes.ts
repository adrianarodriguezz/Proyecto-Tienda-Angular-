import { Routes } from '@angular/router';
import { LoginComponente } from './pages/login/login-componente/login-componente';
import { LayoutComponente } from './pages/layout/layout-componente/layout-componente';
import { authGuard } from './core/guards/auth.guard';
import { ProductosComponente } from './pages/layout/productos-componente/productos-componente';
import { CategoriasComponente } from './pages/layout/categorias-componente/categorias-componente';

export const routes: Routes = [
    { path: 'login', component: LoginComponente },
    { path: 'dashboard', component: LayoutComponente, canActivate:[authGuard],
        children:[
            { path: 'productos', component: ProductosComponente },
            { path: 'categorias', component: CategoriasComponente },
            { path: '', redirectTo: 'productos', pathMatch: 'full' }
        ]
    },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];
