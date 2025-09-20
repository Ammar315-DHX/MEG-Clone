import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserProfile {
  name: string;
  email: string;
}

interface AuthStorage {
  user: UserProfile | null;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'auth:v1';
  private user$ = new BehaviorSubject<UserProfile | null>(null);

  constructor() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const data = JSON.parse(raw) as AuthStorage;
        if (data && data.user) this.user$.next(data.user);
      }
    } catch (_) {
      // ignore
    }
  }

  getUser$() { return this.user$.asObservable(); }
  getUser() { return this.user$.getValue(); }

  register(name: string, email: string, password: string): { ok: boolean; message?: string } {
    // Demo-only: accept any non-empty values. In a real app, call backend.
    if (!name.trim() || !this.validEmail(email) || !password.trim()) {
      return { ok: false, message: 'Please provide a valid name, email, and password.' };
    }
    const user: UserProfile = { name: name.trim(), email: email.trim().toLowerCase() };
    this.setUser(user);
    return { ok: true };
  }

  login(email: string, password: string): { ok: boolean; message?: string } {
    if (!this.validEmail(email) || !password.trim()) {
      return { ok: false, message: 'Please provide a valid email and password.' };
    }
    // Demo-only: treat any credentials as valid and "log in" as the same stored user/email
    const existing = this.getUser();
    const user: UserProfile = existing ?? { name: 'Guest', email: email.trim().toLowerCase() };
    this.setUser(user);
    return { ok: true };
  }

  logout() {
    this.setUser(null);
  }

  private setUser(user: UserProfile | null) {
    this.user$.next(user);
    try {
      const payload: AuthStorage = { user };
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    } catch (_) {
      // ignore
    }
  }

  private validEmail(email: string) {
    return /.+@.+\..+/.test(email);
  }
}
