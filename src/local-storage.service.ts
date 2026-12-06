import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public setStor<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  public getStor<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  }

  public clearStor(): void {
    localStorage.clear();
  }

  public deltemStor(key: string): void {
    localStorage.removeItem(key);
  }
}
