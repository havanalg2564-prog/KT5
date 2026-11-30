import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @ApiProperty({ example: 1, description: 'ID пользователя (PostgreSQL)' })
  @IsInt()
  userId: number;

  @ApiProperty({ example: 'Отличный товар!', description: 'Текст отзыва' })
  @IsString()
  @IsNotEmpty()
  text: string;

  @ApiProperty({ example: 5, minimum: 1, maximum: 5, description: 'Рейтинг от 1 до 5' })
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}
