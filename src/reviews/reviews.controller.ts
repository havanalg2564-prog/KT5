import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@ApiTags('Reviews (MongoDB)')
@Controller('reviews')
export class ReviewsController {
  constructor(private reviewsService: ReviewsService) {}

  @ApiOperation({ summary: 'Получить все отзывы' })
  @Get()
  find() {
    return this.reviewsService.find();
  }

  @ApiOperation({ summary: 'Агрегация отзывов (средний рейтинг и т.д.)' })
  @ApiQuery({ name: 'minRating', required: false, type: Number, description: 'Минимальный рейтинг (по умолчанию 1)' })
  @Get('stats')
  aggregateReviews(@Query('minRating') minRating?: string) {
    const ratingThreshold = Number(minRating) || 1;
    return this.reviewsService.aggregateReviews(ratingThreshold);
  }

  @ApiOperation({ summary: 'Получить отзыв по ID' })
  @ApiParam({ name: 'id', description: 'Mongo ObjectId отзыва' })
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.reviewsService.findById(id);
  }

  @ApiOperation({ summary: 'Создать отзыв' })
  @Post()
  create(@Body() dto: CreateReviewDto) {
    return this.reviewsService.create(dto);
  }

  @ApiOperation({ summary: 'Обновить отзыв' })
  @ApiParam({ name: 'id', description: 'Mongo ObjectId отзыва' })
  @Patch(':id')
  findByIdAndUpdate(@Param('id') id: string, @Body() dto: UpdateReviewDto) {
    return this.reviewsService.findByIdAndUpdate(id, dto);
  }

  @ApiOperation({ summary: 'Удалить отзыв' })
  @ApiParam({ name: 'id', description: 'Mongo ObjectId отзыва' })
  @Delete(':id')
  findByIdAndDelete(@Param('id') id: string) {
    return this.reviewsService.findByIdAndDelete(id);
  }
}