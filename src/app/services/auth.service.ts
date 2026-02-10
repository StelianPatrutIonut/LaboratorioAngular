import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false;
  private currentUser: string = '';

  login(username: string, password: string): boolean {
    // Simulación de credenciales según el enunciado
    if (username === 'master@lemoncode.net' && password === '12345678') {
      this.loggedIn = true;
      this.currentUser = username;
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn = false;
    this.currentUser = '';
  }

  isLogged(): boolean {
    return this.loggedIn;
  }

  getUsername(): string {
    return this.currentUser;
  }
}
