import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../users.service';
import { Observable } from 'rxjs';
import { IUser } from '../interfaces/IUser';
import { AsyncPipe } from '@angular/common';
import { MessageComponent } from '../message/message.component';

@Component({
  selector: 'app-users-page',
  imports: [FormsModule, AsyncPipe, MessageComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
})
export class UsersPageComponent {
  private readonly usersService = inject(UsersService);
  users$: Observable<IUser[]> = this.usersService.getUsers();

  ngOnInit(): void {
    // Запускаем загрузку с сервера при открытии страницы
    this.usersService.loadUsers().subscribe();
  }
}
