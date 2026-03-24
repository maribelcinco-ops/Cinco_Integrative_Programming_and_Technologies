import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../../services/users.service';
import { UsersModel } from '../../../models/UsersModel';

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-users.html',
  styleUrls: ['./add-users.css']
})
export class AddUsers {

  registerForm: FormGroup;
  users: UsersModel[] = [];
  filteredUsers: UsersModel[] = [];
  message = "";

  editIndex: number | null = null;
  searchText: string = "";

  constructor(private fb: FormBuilder, private userService: UsersService) {

    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['Student', Validators.required]
    });

    this.loadUsers();
  }

  loadUsers() {
    this.users = this.userService.getUsers();
    this.filteredUsers = this.users;
  }

  register() {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const user: UsersModel = this.registerForm.value;

    if (this.editIndex === null) {
      this.userService.addUser(user);
      this.message = "Registration successful";
    } else {
      this.userService.updateUser(this.editIndex, user);
      this.message = "User updated successfully";
      this.editIndex = null;
    }

    this.loadUsers();
    this.registerForm.reset({ role: 'Student' });
  }

  editUser(index: number) {
    const user = this.users[index];
    this.registerForm.patchValue(user);
    this.editIndex = index;
  }

  deleteUser(index: number) {
    this.userService.deleteUser(index);
    this.loadUsers();
    this.message = "User deleted";
  }

  searchUser() {
    this.filteredUsers = this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}