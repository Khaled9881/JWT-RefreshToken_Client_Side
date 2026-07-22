import { Routes } from '@angular/router';
import { Register } from '../register/register';
import { LoginComponent } from '../login-component/login-component';
import { SuccessLgin } from '../success-lgin/success-lgin';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'register', component: Register },
  { path: 'login', component: LoginComponent },
  { path: 'success', component: SuccessLgin },
];
