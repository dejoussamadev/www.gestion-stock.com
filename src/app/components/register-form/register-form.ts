import { Component } from '@angular/core';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {User} from '../../dtos/user.dto';

@Component({
  selector: 'app-register-form',
  standalone: false,
  templateUrl: './register-form.html',
  styleUrl: './register-form.scss',
})
export class RegisterForm {
  constructor(private _authService : AuthService, private _router : Router) { }

  form = new FormGroup({
    cin : new FormControl("",Validators.required),
    fullName : new FormControl("",Validators.required),
    email : new FormControl("",Validators.required),
    age : new FormControl("",Validators.required),
    password : new FormControl("",Validators.required)
  })
  invalidRegistration!: boolean;

  register(){
    const user: User = {
      cin : parseInt(this.form.get("cin")?.value ?? "0") ,
      fullName:this.form.get("fullName")?.value ?? "",
      email : this.form.get("email")?.value ?? "",
      age : parseInt(this.form.get("age")?.value ?? "18") ?? 18,
      password : this.form.get("password")?.value ?? ""
    }
    this._authService.registration(user).subscribe(response =>{
      this._router.navigate(['/login'])
    },err =>{
      this.invalidRegistration = true
    })
  }
}
