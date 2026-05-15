import { createFeatureSelector, createSelector, State } from "@ngrx/store";
import { AuthSate } from "./auth.reducer";

// 1) Select the whole auth state
export const selectAuthSate = createFeatureSelector<AuthSate>('auth');

// 2) select/Get logged-in user
export const selectAuthUser = createSelector(
    selectAuthSate,
    (state) => state.user,
);

// 3) select/Get token
export const isToken = createSelector(
    selectAuthSate,
    (state) => state.token
);

// 4) get loading status
export const isLoading = createSelector(
    selectAuthSate,
    (state) => state.loading
);

// 5) Select if authenticated (boolean)
export const isLoggedIn = createSelector(
    isToken,
    (token) => !!token
)