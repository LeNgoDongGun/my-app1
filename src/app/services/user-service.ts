import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private url = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get<any[]>(this.url);
  }

  register(user: any) {
    return this.http.post(this.url, user);
  }

  login(username: string, password: string) {
    return this.http.get<any[]>(
      `${this.url}?username=${username}&password=${password}`
    );
  }
}