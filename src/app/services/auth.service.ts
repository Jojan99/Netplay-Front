import { Injectable } from '@angular/core';

export interface AuthUser {
  userId: number;
  company_id: number;
  profile_id: number;
  username: string;
  email: string;
  company_name: string;
  company_logo: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY  = 'token';
  private readonly USER_KEY   = 'auth_user';

  /** Guarda toda la info de sesión tras el login */
  login(data: any): void {
    localStorage.setItem(this.TOKEN_KEY, data.access_token);
    const user: AuthUser = {
      userId:       data.userId       ?? 0,
      company_id:   data.company_id   ?? 0,
      profile_id:   data.profile_id   ?? 0,
      username:     data.user?.user   ?? '',
      email:        data.user?.email  ?? '',
      company_name: data.company_name ?? '',
      company_logo: data.company_logo ?? '',
    };
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

getUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;

  const raw = localStorage.getItem(this.USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

  getProfileId(): number   { return this.getUser()?.profile_id   ?? 0; }
  getCompanyId(): number   { return this.getUser()?.company_id   ?? 0; }
  getCompanyName(): string { return this.getUser()?.company_name ?? 'NetPlay'; }
  getCompanyLogo(): string { return this.getUser()?.company_logo ?? ''; }
  getUsername(): string    { return this.getUser()?.username     ?? ''; }

  isAdmin():    boolean { return this.getProfileId() === 2; }
  isTecnico():  boolean { return this.getProfileId() === 3; }
  isContador(): boolean { return this.getProfileId() === 4; }

  getRoleName(): string {
    const map: Record<number, string> = {
      1: 'Usuario',
      2: 'Administrador',
      3: 'Técnico',
      4: 'Contador',
      5: 'Facturación',
    };
    return map[this.getProfileId()] ?? 'Sin rol';
  }
}
