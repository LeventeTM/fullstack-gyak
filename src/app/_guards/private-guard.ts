import { CanActivateFn } from '@angular/router';
import { UserService } from '../_service/user';
import { inject } from '@angular/core';
import { RoutingService } from '../_service/routing';

export const privateGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);

  if (!userService.isLoggedIn) {
    inject(RoutingService).routeToLogin();
  }

  return userService.isLoggedIn;
};
