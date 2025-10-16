import { Injectable } from '@angular/core';

@Injectable({
  provideIn: 'root',
})
export class UserService {
  isLoggedIn: boolean;
  sessionKey = 'session';

  constructor() {
    this.isLoggedIn = !!localStorage.getItem(this.sessionKey);
  }

  removeSession(token: string): void {
    localStorage.removeItem(this.sessionKey);
    this.isLoggedIn = false;
  }

  storeSession(token: string): void {
    localStorage.setItem(this.sessionKey, token);
    this.isLoggedIn = true;
  }
}
