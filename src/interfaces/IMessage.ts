import { TypeMessages } from '../enums/type-message.enum';

export interface IMessage {
  id: string;
  text: string;
  type: TypeMessages;
}
