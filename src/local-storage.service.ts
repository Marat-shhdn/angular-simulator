import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  public setLocalStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  public getLocalStorage<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  }

  public clearAllLocalStorage(): void {
    localStorage.clear();
  }

  public deleteItemLocalStorage(key: string): void {
    localStorage.removeItem(key);
  }
}
