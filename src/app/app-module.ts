import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './views/login/login';
import { Register } from './views/register/register';
import { RegisterForm } from './components/register-form/register-form';
import { LoginForm } from './components/login-form/login-form';
import {ReactiveFormsModule} from '@angular/forms';
import { UsersList } from './views/users-list/users-list';
import { UserDetails } from './components/user-details/user-details';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    RegisterForm,
    LoginForm,
    UsersList,
    UserDetails
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
