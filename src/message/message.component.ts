import { Component } from '@angular/core';
import { MessagesService } from '../messages.service';
import { inject } from '@angular/core';
import { IMessage } from '../interfaces/IMessage';
import { FormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-message',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  public readonly messagesService = inject(MessagesService);

  messages$: Observable<IMessage[]> = this.messagesService.messages$;
}
