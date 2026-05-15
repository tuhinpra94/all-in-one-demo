import { createActionGroup, emptyProps, props } from "@ngrx/store";


export const authAction = createActionGroup({
    source: 'Auth',
    events: {
        'Login Request': props<{ userName: string, password: string }>(),
        'Login Success': props<{ user: any, token: string }>(),
        'Login Failure': props<{ error: string }>(),
        'Logout': emptyProps(),
    },
});