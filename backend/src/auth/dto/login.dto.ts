import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'alex@example.com',
    description: 'Email користувача',
  })
  @IsEmail({}, { message: 'Некоректний формат email' })
  email: string;

  @ApiProperty({ example: 'supersecretpassword123', description: 'Пароль' })
  @IsString()
  @MinLength(6, { message: 'Пароль має містити мінімум 6 символів' })
  password: string;
}
