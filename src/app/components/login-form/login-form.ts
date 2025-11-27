import { Component } from '@angular/core';
import {UserSession} from '../../dtos/user-session.dto';
import {Auth} from '../../services/auth';
import {Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-login-form',
  standalone: false,
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss',
})
export class LoginForm {
  userSession! :UserSession
  constructor(private _authService : Auth,private _router:Router) { }

  ngOnInit(): void {
  }
  form = new FormGroup({
    email : new FormControl("",Validators.required),
    password : new FormControl("",Validators.required)
  })
  invalidLogin!: boolean;
  login(){
    const user = {
      email : this.form.get("email")?.value,
      password : this.form.get("password")?.value
    }
    this._authService.login(user).subscribe(response =>{
      console.log(response)
      const user = new UserSession(
        response.token,
        response.id,
        response.email,
        response.role,
        response.fullName
      )
      localStorage.setItem('token',user.token)
      localStorage.setItem('email',user.email)
      localStorage.setItem(`role`,user.role)
      localStorage.setItem('fullName',user.fullName)
      localStorage.setItem('UserId',user.id)
      this._router.navigate([''])
    },err =>{
      this.invalidLogin = true
    })
  }
}
