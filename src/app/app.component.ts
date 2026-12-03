import { Component } from '@angular/core';
import { inject } from '@angular/core';
import './traning';
import './collection';

import { Colors } from '../enums/color';
import { OFFERS } from '../interfaces/IOffer';
import { LOCATIONS } from '../interfaces/ILocation';
import { MEMBERS } from '../interfaces/IMember';
import { ROUTES } from '../interfaces/IRoute';
import { ARTICLES } from '../interfaces/IArticle';

import { TypeMessages } from '../enums/type-message.enum';
import { MessagesService } from '../messages.service';
import { LocalStorageService } from '../local-storage.service';

import { NgModel } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { timer } from 'rxjs';

const today = new Date();
const month = today.getMonth();
const year = today.getFullYear();

@Component({
  selector: 'app-root',
  imports: [
    DatePipe,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    NgTemplateOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [DatePipe],
})
export class AppComponent {
  public readonly messagesService = inject(MessagesService);
  private localStorageService = inject(LocalStorageService);

  protected readonly TypeMessages = TypeMessages;

  readonly minDate = new Date();
  readonly campaignOne = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  companyLabelUrl: string = '/images/label-icon.svg';
  companyName: string = 'румтибет';
  status: string = 'loading';
  selectedOfferId!: number;
  selectedArticleId!: number;
  formLocation: string = '';
  formMember: string = '';
  clicker: number = 0;
  dateDisplay: string = '';
  nameButton: string = 'Показать дату';
  timer: any = null;
  liveInput!: string;
  waitingTime: boolean = true;

  offers = OFFERS;
  locations = LOCATIONS;
  members = MEMBERS;
  routes = ROUTES;
  articles = ARTICLES;

  constructor(private datePipe: DatePipe) {
    this.storagedDateLastVisit();
    this.getCountVisits();
    this.isThousandVisit();
    console.log(this.formLocation);
    setTimeout(() => {
      this.waitingTime = false;
    }, 1000);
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
    this.localStorageService.setLocalStorage(`lastTimeVisit`, lastTimeVisit);
  }

  getCountVisits(): void {
    // Читаем прошлые входы из памяти. Если их нет (первый раз), берем '0'
    const savedCount: string = this.localStorageService.getLocalStorage('countOfEntrances') || '0';
    // Переводим строку в число для математики
    let countEntrances: number = parseInt(savedCount, 10);
    // Прибавляем новый вход
    countEntrances = countEntrances + 1;
    // Сохраняем обратно в localStorage, через метод .toString()
    this.localStorageService.setLocalStorage('countOfEntrances', countEntrances.toString());
  }

  isThousandVisit(): void {
    const countVisit: number = this.localStorageService.getLocalStorage('countOfEntrances') || 0;
    if (countVisit > 1000) this.localStorageService.deleteItemLocalStorage('countOfEntrances');
  }

  selectedOffer(offerId: number): void {
    this.selectedOfferId = offerId;
  }

  selectedArticle(articleId: number): void {
    this.selectedArticleId = articleId;
  }
  changeString(): void {
    if (!this.timer) {
      this.nameButton = 'Показать кликер';
      this.dateDisplay = this.datePipe.transform(new Date(), 'dd.MM.yyyy HH:mm:ss') || '';
      this.timer = setInterval(() => {
        this.dateDisplay = this.datePipe.transform(new Date(), 'dd.MM.yyyy HH:mm:ss') || '';
      }, 1000);
    } else {
      clearInterval(this.timer);
      this.timer = null;
      this.dateDisplay = '';
      this.nameButton = 'Показать дату';
    }
  }
  substractOne(): void {
    if (this.timer) return;
    this.clicker--;
  }

  addOne(): void {
    if (this.timer) return;
    this.clicker++;
  }
}
