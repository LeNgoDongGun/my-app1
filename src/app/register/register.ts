import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class Register {

  username = '';
  password = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  register() {
    this.userService.register({
      username: this.username,
      password: this.password
    }).subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}