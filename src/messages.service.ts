import { Injectable } from '@angular/core';
import { IMessage } from './interfaces/IMessage';
import { BehaviorSubject, map, Observable, take, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private readonly messageSubject: BehaviorSubject<IMessage[]> = new BehaviorSubject<IMessage[]>(
    [],
  );
  messages$: Observable<IMessage[]> = this.messageSubject.asObservable();
  // создание колекции timers для хранения активных таймеров, где каждому таймеру будет соотвествовать id строка
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();

  public deleteAllTimers(): void {
    this.messageSubject
      .pipe(
        take(1),
        tap((messages: IMessage[]) => {
          messages.forEach((msg) => this.deleteTimer(msg.id));
        }),
      )
      .subscribe();
  }

  public startAllTimers(): void {
    this.messageSubject
      .pipe(
        take(1),
        tap((messages: IMessage[]) => {
          messages.forEach((msg) => this.startTimer(msg.id));
        }),
      )
      .subscribe();
  }

  showWarn(message: Omit<IMessage, 'id'>): void {
    this.addMessage(message);
  }

  showSuccess(message: Omit<IMessage, 'id'>): void {
    this.addMessage(message);
  }

  showInfo(message: Omit<IMessage, 'id'>): void {
    this.addMessage(message);
  }

  showError(message: Omit<IMessage, 'id'>): void {
    this.addMessage(message);
  }

  private addMessage(message: Omit<IMessage, 'id'>): void {
    const id = crypto.randomUUID();
    this.messageSubject.next([{ id, ...message }, ...this.messageSubject.getValue()]);
    this.startTimer(id);
  }

  public closeMessage(id: string) {
    this.messageSubject
      .pipe(
        take(1),
        map((messages: IMessage[]) => messages.filter((msg) => msg.id !== id)),
        tap((updatedMessages: IMessage[]) => this.messageSubject.next(updatedMessages)),
      )
      .subscribe();

    this.deleteTimer(id);
  }

  private startTimer(id: string): void {
    this.deleteTimer(id);
    const timer = setTimeout(() => this.closeMessage(id), 10000);
    this.timers.set(id, timer);
  }

  private deleteTimer(id: string): void {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
}
