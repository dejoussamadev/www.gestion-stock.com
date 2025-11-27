import { Component } from '@angular/core';
import {User} from '../../dtos/user.dto';
import {UserService} from '../../services/user.service';

@Component({
  selector: 'app-users-list',
  standalone: false,
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList {
  usersList! : User[]
  constructor(private _userService : UserService) {
    this.getUsers();
  }

  ngOnInit(): void {

  }

  getUsers(){
    return this._userService.getUsers()
      .subscribe(data => this.usersList = data);
  }
}
