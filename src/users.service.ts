import { inject, Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap, pipe, catchError, of, finalize } from 'rxjs';
import { IUser } from './interfaces/IUser';
import { LoaderService } from './loader.service';
import { UsersApiService } from './users-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MessagesService } from './messages.service';
import { TypeMessages } from './enums/type-message.enum';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private usersApi: UsersApiService = inject(UsersApiService);
  private readonly usersSubject: BehaviorSubject<IUser[]> = new BehaviorSubject<IUser[]>([]);
  private readonly loaderService = inject(LoaderService);
  private readonly messagesService = inject(MessagesService);

  // устанавливает значение в поток
  setUsers() {}

  // позволяет доставать значения из потока
  getUsers(): Observable<IUser[]> {
    return this.usersSubject.asObservable();
  }

  // возвращает observable, который при подписке делает запрос и возвращает нам массив юзеров.
  loadUsers(): Observable<IUser[]> {
    // 1. Включаем лоадер перед отправкой запроса
    this.loaderService.showLoader();

    return this.usersApi.getUsers().pipe(
      tap((users: IUser[]) => {
        this.usersSubject.next(users);
      }),
      // 2. Перехватываем любую ошибку сети или сервера
      catchError((error: HttpErrorResponse) => {
        console.error('Детали ошибки HTTP:', error);
        this.messagesService.showError({
          text: 'Не удалось загрузить список пользователей',
          type: TypeMessages.ERROR,
        });

        // Возвращаем пустой массив, чтобы поток корректно завершился
        return of([]);
      }),

      // 3. Выключаем лоадер в ЛЮБОМ случае (и при успехе, и при ошибке)
      finalize(() => {
        // Здесь при необходимости задерживаем скрытие лоадера на 5 секунды,
        // чтобы успеть его рассмотреть чепез setTimeout
        //  setTimeout(() => {
        this.loaderService.hideLoader();
        //  }, 2000);
      }),
    );
  }
}
