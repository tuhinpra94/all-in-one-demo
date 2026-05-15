import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { isLoggedIn } from '../../Store/auth/auth.selectors';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const store = inject(Store);

  return store.select(isLoggedIn).pipe(
    map((loggedIn) => {
      if (loggedIn) return true;
      router.navigate(['/login']);
      return false;
    })
  )
};
