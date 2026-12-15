import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TypeMessages } from '../enums/type-message.enum';
import { OFFERS } from '../interfaces/IOffer';
import { ROUTES } from '../interfaces/IRoute';
import { ARTICLES } from '../interfaces/IArticle';
import { MessagesService } from '../messages.service';
import { inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { LOCATIONS } from '../interfaces/ILocation';
import { MEMBERS } from '../interfaces/IMember';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

const today = new Date();
const month = today.getMonth();
const year = today.getFullYear();

@Component({
  selector: 'app-home-page',
  imports: [
    NgTemplateOutlet,
    DatePipe,
    FormsModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  providers: [DatePipe],
})
export class HomePageComponent {
  protected readonly TypeMessages = TypeMessages;
  public readonly messagesService = inject(MessagesService);
  readonly minDate = new Date();
  readonly campaignOne = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  selectedOfferId!: number;
  selectedArticleId!: number;
  offers = OFFERS;
  routes = ROUTES;
  articles = ARTICLES;
  timer: any = null;
  clicker: number = 0;
  dateDisplay: string = '';
  nameButton: string = 'Показать дату';
  formLocation: string = '';
  formMember: string = '';
  liveInput!: string;
  locations = LOCATIONS;
  members = MEMBERS;

  constructor(private datePipe: DatePipe) {}
  selectedOffer(offerId: number): void {
    this.selectedOfferId = offerId;
  }

  selectedArticle(articleId: number): void {
    this.selectedArticleId = articleId;
  }
}
