import {Component, Input} from '@angular/core';
import {User} from '../../dtos/user.dto';
import {AdminService} from '../../services/admin.service';

@Component({
  selector: 'app-user-details',
  standalone: false,
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails {
  @Input() user! : User
  @Input() index! : number

  isIndexPair(){
    if(this.index/2==0)
      return true
    else
      return false
  }

  constructor(private _adminService: AdminService) { }

  ngOnInit(): void {

  }
  deleteUser(userId:Number){
    this._adminService.deleteUser(userId)
  }
  isAdmin() {
    if (localStorage.getItem("role")=="ADMIN"){
      return false
    }
    return true
  }
}
