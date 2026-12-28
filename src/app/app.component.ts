import { Component } from '@angular/core';
import { inject } from '@angular/core';
import './traning';
import './collection';
import { Colors } from '../enums/color';
import { LocalStorageService } from '../local-storage.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from '../message/message.component';
import { LoaderComponent } from '../loader/loader.component';

@Component({
  selector: 'app-root',
  imports: [
    MessageComponent,
    HeaderComponent,
    FooterComponent,
    LoaderComponent,
    FormsModule,
    ReactiveFormsModule,
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private localStorageService = inject(LocalStorageService);

  status: string = 'loading';
  counter!: number;

  constructor() {
    this.storagedDateLastVisit();
    this.getCountVisits();
    this.isThousandVisit();
  }

  isPrimaryColor(color: Colors): boolean {
    return color === Colors.RED || color === Colors.GREEN || color === Colors.BLUE ? true : false;
  }
  // Автоматический вызов при старте через ngOnInit
  ngOnInit(): void {
    const result = this.isPrimaryColor(Colors.BLUE);
    console.log(`Colors.BLUE ${result}`);
  }

  storagedDateLastVisit(): void {
    const lastTimeVisit: string = new Date().toISOString();
    this.localStorageService.setStor(`lastTimeVisit`, lastTimeVisit);
  }

  getCountVisits(): void {
    // Читаем прошлые входы из памяти. Если их нет (первый раз), берем '0'
    const savedCount: number = this.localStorageService.getStor<number>('countOfEntrances') || 0;
    const currentCount: number = isNaN(savedCount) ? 0 : savedCount; // Прибавляем новый вход
    this.localStorageService.setStor('countOfEntrances', currentCount + 1);
  }

  isThousandVisit(): void {
    const countVisit: number = this.localStorageService.getStor('countOfEntrances') || 0;
    if (countVisit > 1000) this.localStorageService.deltemStor('countOfEntrances');
  }
}
