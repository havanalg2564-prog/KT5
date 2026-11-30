import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Ivan Petrov', description: 'Имя пользователя' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'ivan@example.com', description: 'Email (уникальный)' })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: true, description: 'Активен ли пользователь' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
