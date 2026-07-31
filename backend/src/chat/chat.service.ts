import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from '../entities/message.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}

  async saveMessage(data: any) {
    const newMessage = this.messageRepository.create({
      text: data.text,
      receiverId: data.receiverId,
      senderId: data.senderId || 1,
    });

    return await this.messageRepository.save(newMessage);
  }

  async getChatHistory(userId: number, contactId: number) {
    return await this.messageRepository.find({
      where: [
        { senderId: userId, receiverId: contactId },
        { senderId: contactId, receiverId: userId },
      ],
      order: { createdAt: 'ASC' },
    });
  }
}
