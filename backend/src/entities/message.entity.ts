import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('messages') // Це буде назва таблиці у твоєму Supabase
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  @Column()
  senderId: number;

  @Column()
  receiverId: number;

  @CreateDateColumn()
  createdAt: Date;
}
