import { Controller, Get, Query } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // Цей ендпоінт буде доступний за адресою GET /chat/history
  @Get('history')
  async getHistory(
    @Query('userId') userId: string,
    @Query('contactId') contactId: string,
  ) {
    return await this.chatService.getChatHistory(
      Number(userId),
      Number(contactId),
    );
  }
}
