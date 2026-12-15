import { Injectable, signal } from '@angular/core';
import { IMessage } from './interfaces/IMessage';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private readonly messageState = signal<IMessage[]>([]);
  public readonly messages = this.messageState.asReadonly();
  // создание колекции timers для хранения активных таймеров, где каждому таймеру будет соотвествовать id строка
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();

  public deleteAllTimers(): void {
    this.messageState().forEach((item) => {
      this.deleteTimer(item.id);
    });
  }

  public startAllTimers(): void {
    this.messageState().forEach((item) => {
      this.startTimer(item.id);
    });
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
    const { text, type } = message;
    this.startTimer(id);

    // Новое сообщение встанет ПЕРВЫМ, а старые (...messages) останутся за ним
    this.messageState.update((msg) => [{ id, text, type }, ...msg]);
  }

  public closeMessage(id: string) {
    this.messageState.update((message) => message.filter((msg) => msg.id !== id));
    this.deleteTimer(id);
  }

  private startTimer(id: string): void {
    this.deleteTimer(id);
    const timer = setTimeout(() => this.closeMessage(id), 5000);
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
