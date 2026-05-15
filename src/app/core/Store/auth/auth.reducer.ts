import { createReducer, on } from '@ngrx/store';
import { authAction } from './auth.actions';


export interface AuthSate {
  user: any;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export const initialAuthSate: AuthSate = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

export const authReducer = createReducer(
  initialAuthSate,
  on(authAction.loginRequest, (state, { userName, password }) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(authAction.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    loading: false,
  })),

  on(authAction.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(authAction.logout, () => initialAuthSate),
);

