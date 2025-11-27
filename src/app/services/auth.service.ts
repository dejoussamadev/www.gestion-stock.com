import { Injectable } from '@angular/core';
import {UserSession} from '../dtos/user-session.dto';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {environment} from '../../environments/environment';
import {User} from '../dtos/user.dto';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user!: UserSession;
  constructor(private http: HttpClient, private _router: Router) {
  }

  login(user : User){
    return this.http.post<UserSession>(`${environment.apiUrl}/auth/signin`,user)

  }

  public registration(user : User){
    return this.http.post( `${environment.apiUrl}/auth/register`,user)
  }

  getToken(){
    return localStorage.getItem('token')
  }

  logOut(){
    localStorage.clear()
    window.location.reload()
  }

  loggedIn(){
    return !!localStorage.getItem('token')
  }
  getUserFromToken(token:String): UserSession{
    return JSON.parse(atob(token.split(".")[1])) as UserSession
  }
}
