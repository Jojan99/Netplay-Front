import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {
  const raw       = localStorage.getItem('auth_user');
  const profileId = raw ? JSON.parse(raw)?.profile_id ?? 0 : 0;
  const allowed   = (route.data['roles'] as number[]) ?? [];

  if (allowed.length === 0 || allowed.includes(profileId)) return true;

  return inject(Router).createUrlTree(['/dashboard/home']);
};
