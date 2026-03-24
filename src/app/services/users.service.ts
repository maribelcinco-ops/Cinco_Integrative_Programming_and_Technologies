import { Injectable } from '@angular/core';
import { UsersModel } from '../models/UsersModel';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private users: UsersModel[] = [];

  addUser(user: UsersModel) {
    this.users.push(user);
  }

  getUsers() {
    return this.users;
  }

  updateUser(index: number, updatedUser: UsersModel) {
    this.users[index] = updatedUser;
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }
}