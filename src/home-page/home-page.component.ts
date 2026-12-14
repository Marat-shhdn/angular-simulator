import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TypeMessages } from '../enums/type-message.enum';
import { OFFERS } from '../interfaces/IOffer';
import { ROUTES } from '../interfaces/IRoute';
import { ARTICLES } from '../interfaces/IArticle';
import { MessagesService } from '../messages.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [NgTemplateOutlet],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly TypeMessages = TypeMessages;
  public readonly messagesService = inject(MessagesService);

  selectedOfferId!: number;
  selectedArticleId!: number;
  offers = OFFERS;
  routes = ROUTES;
  articles = ARTICLES;

  selectedOffer(offerId: number): void {
    this.selectedOfferId = offerId;
  }

  selectedArticle(articleId: number): void {
    this.selectedArticleId = articleId;
  }
}
