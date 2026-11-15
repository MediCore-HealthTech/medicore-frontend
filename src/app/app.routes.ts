import { Routes } from '@angular/router'; import { authGuard, roleGuard } from './core/auth/guards';

export const routes: Routes = [
 {path:'login',loadComponent:()=>import('./features/auth/login.component').then(m=>m.LoginComponent)},
 {path:'inicio',canActivate:[authGuard],loadComponent:()=>import('./features/inicio/inicio.component').then(m=>m.InicioComponent)},
 {path:'usuarios',canActivate:[authGuard,roleGuard],data:{roles:['ADMIN']},loadComponent:()=>import('./features/usuarios/usuarios.component').then(m=>m.UsuariosComponent)},
 {path:'sin-permisos',loadComponent:()=>import('./features/inicio/inicio.component').then(m=>m.InicioComponent)}, {path:'',pathMatch:'full',redirectTo:'inicio'},{path:'**',redirectTo:'inicio'}];
