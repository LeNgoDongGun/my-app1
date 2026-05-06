import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  username = '';
  password = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  login() {
    this.userService.getUsers().subscribe(users => {
      const user = users.find(u =>
        u.username.trim() === this.username.trim() &&
        u.password.trim() === this.password.trim()
      );

      if (user) {
        alert('Đăng nhập thành công');
        this.router.navigate(['/']);
      } else {
        alert('Sai username hoặc password');
      }
    });
  }
}