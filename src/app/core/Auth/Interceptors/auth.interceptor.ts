import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { catchError, firstValueFrom, switchMap, take, throwError } from 'rxjs';
import { isToken } from '../../Store/auth/auth.selectors';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  /**Code for with NgRx (Start with ngRx)*/
  const store = inject(Store);

  /** Read token from store (ONE TIME per request)
   *const token=await firstValueFrom(store.select(selectAuthToken)) use for asyn function 
   store.select returns observales*/ 

  return store.select(isToken).pipe(
    take(1),  //get latest value only once
    switchMap((token) => {
      if (!token) {
        return next(req);
      }
      // Clone the request and add the header
      const authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next(authReq);
    })
  )
  /**End for ngRx */

  /**Start With out ngRx */
  // const router = inject(Router);
  // const token = sessionStorage.getItem('token');

  // let authReq = req;
  // if (token) {
  //   authReq = req.clone({
  //     setHeaders: {
  //       Authorization:`Bearer${token}`
  //     }
  //   });
  // }
  // return next(authReq).pipe(
  //   catchError((error: HttpErrorResponse) => {
  //     if (error.status == 401) {
  //       sessionStorage.clear();
  //       router.navigate(['/login']);
  //     }
  //     return throwError(() => error);
  //   })
  // )
};
