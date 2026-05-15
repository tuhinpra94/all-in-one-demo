import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ButtonsComponent } from './Components/buttons/buttons.component';

export const routes: Routes = [
  
  {path:'btn',component:ButtonsComponent},
  {
    path: 'login',
    loadComponent: () =>
      import('./Components/login/login.component').then(
        (c) => c.LoginComponent,
      ),
  },

  // {path:'login',component:LoginComponent},

  {
    path: 'reg',
    loadComponent: () =>
      import('./Components/registration/registration.component').then(
        (c) => c.RegistrationComponent,
      ),
  },

  {
    path: '',
    component: HomeComponent,
    children: [

      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },

      // {
      //   path: '**',
      //   component: PageNotFoundComponent,
      //   pathMatch: 'full'
      // }
    ],
  },

  // {path:'abc',component:Log}
];
