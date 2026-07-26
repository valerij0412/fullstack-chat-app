import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class User {
  @ApiProperty({
    description: 'Унікальний ідентифікатор користувача',
    example: 1,
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: "Ім'я користувача", example: 'Іван Іванов' })
  @Column()
  name: string;

  @ApiProperty({
    description: 'Email адреса користувача',
    example: 'ivan@example.com',
  })
  @Column({ unique: true })
  email: string;

  // Пароль та токени ми додаємо в базу, але без @ApiProperty,
  // щоб вони випадково не світилися у публічній документації Swagger
  @Column()
  password: string;

  @ApiProperty({
    description: 'Чи активований акаунт через email',
    example: false,
  })
  @Column({ default: false })
  isActive: boolean;

  @Column({ nullable: true })
  activationToken: string;

  @Column({ nullable: true })
  resetToken: string;

  @Column({ type: 'timestamp', nullable: true })
  resetTokenExpires: Date;

  @ApiProperty({ description: 'Дата створення запису' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Дата останнього оновлення запису' })
  @UpdateDateColumn()
  updatedAt: Date;
}
