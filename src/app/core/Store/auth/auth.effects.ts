import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../Auth/Services/auth.service';
import { authAction } from './auth.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

/**By using Class Name */
// @Injectable()
// export class authEffects {
//   constructor(
//     private actions$: Actions,
//     private authService: AuthService,
//   ) {}

//   login$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(authAction.loginRequest),
//       mergeMap(({ userName, password }) =>
//         this.authService.login({userName, password}).pipe(
//           map((res) =>
//             authAction.loginSuccess({
//               user: res.user,
//               token: res.token,
//             }),
//           ),
//           catchError((err) =>
//             of(authAction.loginFailure({ error: err.message })),
//           ),
//         ),
//       ),
//     ),
//   );
// }

/** by Exporting funtion*/
export const authEffects = createEffect(
  (actions$ = inject(Actions), authService = inject(AuthService)) => {
    return actions$.pipe(
      ofType(authAction.loginRequest),
      mergeMap(({ userName, password }) =>
        authService.login({ userName, password }).pipe(
          map(res =>
            authAction.loginSuccess({
              user: res.user,
              token: res.token
            })
          ),
          catchError(err =>
            of(authAction.loginFailure({error:err.message})),
          )
        )
      )
    );
  },
  {functional:true}
);