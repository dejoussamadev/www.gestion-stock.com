import { Component } from '@angular/core';
import {Auth} from '../../services/auth';
import {Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-register-form',
  standalone: false,
  templateUrl: './register-form.html',
  styleUrl: './register-form.scss',
})
export class RegisterForm {
  constructor(private _authService : Auth,private _router : Router) { }

  form = new FormGroup({
    cin : new FormControl("",Validators.required),
    fullName : new FormControl("",Validators.required),
    email : new FormControl("",Validators.required),
    age : new FormControl("",Validators.required),
    password : new FormControl("",Validators.required)
  })
  invalidRegistration!: boolean;

  register(){
    const user = {
      cin : this.form.get("cin")?.value,
      fullName:this.form.get("fullName")?.value,
      email : this.form.get("email")?.value,
      age : this.form.get("age")?.value,
      password : this.form.get("password")?.value
    }
    this._authService.registration(user).subscribe(response =>{
      this._router.navigate(['/login'])
    },err =>{
      this.invalidRegistration = true
    })
  }
}
