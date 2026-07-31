import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({ cors: true })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  // Підключаємо наш новий сервіс для роботи з базою даних
  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    console.log(`Клієнт підключився: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Клієнт відключився: ${client.id}`);
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() data: any,
    @ConnectedSocket() client: Socket,
  ) {
    console.log('Отримано повідомлення:', data);

    // 1. Зберігаємо повідомлення в базу даних
    const savedMessage = await this.chatService.saveMessage(data);

    // 2. Відправляємо збережене повідомлення (вже з ID та часом) всім, окрім відправника
    client.broadcast.emit('newMessage', savedMessage);
  }
}
