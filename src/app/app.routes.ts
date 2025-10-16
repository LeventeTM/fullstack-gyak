import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { NotFoundComponent } from './not-found/not-found';
import { PageRoutes } from './_constants/page-routes';
import { LobbyComponent } from './lobby/lobby';
import { privateGuard } from './_guards/private-guard';
import { publicGuards } from './_guards/public-guard';

export const routes: Routes = [
  {
    path: PageRoutes.login,
    pathMatch: 'full',
    component: LoginComponent,
    canActivate: [publicGuard],
  },
  {
    path: PageRoutes.lobby,
    pathMatch: 'full',
    component: LobbyComponent,
    canActivate: [privateGuard],
  },
  // {
  //   path: 'lobby',
  //   children: [
  //     {
  //       path: 'product/:id'
  //     }
  //   ]
  // },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
