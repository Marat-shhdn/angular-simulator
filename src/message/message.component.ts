import { Component } from '@angular/core';
import { MessagesService } from '../messages.service';
import { inject } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';

@Component({
  selector: 'app-message',
  imports: [],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  public readonly messagesService = inject(MessagesService);

  msg!: IMessage[];
}
