import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Usuario } from './components/usuario/usuario';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'usuario', component: Usuario },
  { path: '**', redirectTo: '' }
];
