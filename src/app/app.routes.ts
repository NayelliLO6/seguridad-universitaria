import { Routes } from '@angular/router';
import { Monitoreo } from './monitoreo/monitoreo';
import { Alertas } from './alertas/alertas';
import { Historial } from './historial/historial';
import { Administracion } from './administracion/administracion';
import { Camaras } from './administracion/camaras/camaras';
import { Usuarios } from './administracion/usuarios/usuarios';
import { Configuracion } from './administracion/configuracion/configuracion';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'monitoreo',
    pathMatch: 'full'
  },
  {
    path: 'monitoreo',
    component: Monitoreo
  },
  {
    path: 'alertas',
    component: Alertas
  },
  {
    path: 'historial',
    component: Historial
  },
  {
    path: 'administracion',
    component: Administracion
  },
  {
    path: 'administracion/camaras',
    component: Camaras
  },
  {
  path: 'administracion/usuarios',
  component: Usuarios
  },
  {
  path: 'administracion/configuracion',
  component: Configuracion
  }
];